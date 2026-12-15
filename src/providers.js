const PROVIDERS = {
  "cloudflare-gateway": { secret: "CF_AI_GATEWAY_TOKEN", kind: "cloudflare-gateway", defaultModel: "groq/openai/gpt-oss-20b" },
  groq: { secret: "GROQ_API_KEY", kind: "openai", url: "https://api.groq.com/openai/v1/chat/completions", defaultModel: "llama-3.3-70b-versatile" },
  openai: { secret: "OPENAI_API_KEY", kind: "openai", url: "https://api.openai.com/v1/chat/completions", defaultModel: "gpt-4.1-mini" },
  anthropic: { secret: "ANTHROPIC_API_KEY", kind: "anthropic", url: "https://api.anthropic.com/v1/messages", defaultModel: "claude-3-5-haiku-latest" },
  gemini: { secret: "GEMINI_API_KEY", kind: "gemini", url: "https://generativelanguage.googleapis.com/v1beta/models/", defaultModel: "gemini-3.5-flash-lite" },
  mistral: { secret: "MISTRAL_API_KEY", kind: "openai", url: "https://api.mistral.ai/v1/chat/completions", defaultModel: "mistral-small-latest" },
  deepseek: { secret: "DEEPSEEK_API_KEY", kind: "openai", url: "https://api.deepseek.com/chat/completions", defaultModel: "deepseek-chat" },
  openrouter: { secret: "OPENROUTER_API_KEY", kind: "openai", url: "https://openrouter.ai/api/v1/chat/completions", defaultModel: "openai/gpt-4.1-mini" },
  huggingface: { secret: "HF_TOKEN", kind: "openai", url: "https://router.huggingface.co/v1/chat/completions", defaultModel: "Qwen/Qwen3-30B-A3B-Instruct-2507" }
};

const safeMessage = value => String(value || "Provider request failed").replace(/[\r\n\t]+/g, " ").slice(0, 320);

export function providerStatus(env) {
  return Object.entries(PROVIDERS).map(([name, config]) => ({
    provider: name, configured: !!env[config.secret], secret_name: config.secret, default_model: config.defaultModel
  }));
}

export async function callProvider(env, selection, prompt, options = {}) {
  const provider = String(selection?.provider || "").toLowerCase();
  const config = PROVIDERS[provider];
  if (!config) return { ok: false, provider, error: "Unsupported provider." };
  const apiKey = env[config.secret];
  if (!apiKey) return { ok: false, provider, error: "Provider secret is not configured: " + config.secret };
  const model = String(selection?.model || config.defaultModel).slice(0, 160);
  const maxTokens = Math.min(4000, Math.max(64, Number(options.max_tokens) || 1200));
  const temperature = Math.min(1.5, Math.max(0, Number(options.temperature ?? 0.2)));
  const started = Date.now();

  try {
    let response;
    if (config.kind === "anthropic") {
      response = await fetch(config.url, {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model, max_tokens: maxTokens, temperature, messages: [{ role: "user", content: prompt }] }),
        signal: AbortSignal.timeout(60000)
      });
    } else if (config.kind === "cloudflare-gateway") {
      const accountId = String(env.CF_AI_GATEWAY_ACCOUNT_ID || "").trim();
      const gatewayId = String(env.CF_AI_GATEWAY_ID || "").trim();
      if (!accountId || !gatewayId) return { ok: false, provider, model, error: "Set CF_AI_GATEWAY_ACCOUNT_ID and CF_AI_GATEWAY_ID on luci-core." };
      const endpoint = "https://gateway.ai.cloudflare.com/v1/" + encodeURIComponent(accountId) + "/" + encodeURIComponent(gatewayId) + "/compat/chat/completions";
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json", "cf-aig-authorization": "Bearer " + apiKey },
        body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], max_tokens: maxTokens, temperature }),
        signal: AbortSignal.timeout(60000)
      });
    } else if (config.kind === "gemini") {
      response = await fetch(config.url + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: maxTokens, temperature } }),
        signal: AbortSignal.timeout(60000)
      });
    } else {
      response = await fetch(config.url, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + apiKey },
        body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], max_tokens: maxTokens, temperature }),
        signal: AbortSignal.timeout(60000)
      });
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data?.error?.message || data?.message || ("HTTP " + response.status);
      return { ok: false, provider, model, error: safeMessage(message), latency_ms: Date.now() - started };
    }

    let text = "";
    if (config.kind === "anthropic") {
      text = (data.content || []).filter(part => part.type === "text").map(part => part.text || "").join("\n");
    } else if (config.kind === "gemini") {
      text = (data.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("\n");
    } else {
      const content = data.choices?.[0]?.message?.content;
      text = typeof content === "string" ? content : Array.isArray(content) ? content.map(part => part.text || "").join("\n") : "";
    }
    if (!text) return { ok: false, provider, model, error: "Provider returned no text.", latency_ms: Date.now() - started };
    return { ok: true, provider, model, text: text.slice(0, 30000), usage: data.usage || null, latency_ms: Date.now() - started };
  } catch (error) {
    return {
      ok: false, provider, model,
      error: safeMessage(error?.name === "TimeoutError" ? "Provider request timed out." : error?.message),
      latency_ms: Date.now() - started
    };
  }
}

export async function runPanel(env, selections, prompt, options = {}) {
  if (!Array.isArray(selections) || selections.length < 2 || selections.length > 3) {
    throw new Error("Select two or three AI providers for a panel run.");
  }
  const distinct = new Set(selections.map(item => String(item?.provider || "").toLowerCase() + ":" + String(item?.model || "")));
  if (distinct.size !== selections.length) throw new Error("Each panel entry must use a distinct provider/model selection.");
  const results = await Promise.all(selections.map(selection => callProvider(env, selection, prompt, options)));
  return { ok: results.some(result => result.ok), mode: "parallel-panel", results, completed: results.filter(result => result.ok).length, requested: results.length };
}

export async function runConsensus(env, reviewers, synthesizer, prompt, options = {}) {
  if (!Array.isArray(reviewers) || reviewers.length !== 2) throw new Error("Consensus mode requires exactly two reviewers.");
  const firstRound = await Promise.all(reviewers.map(selection => callProvider(env, selection, prompt, options)));
  const usable = firstRound.filter(result => result.ok);
  if (!usable.length) return { ok: false, mode: "two-reviewers-plus-synthesis", reviewers: firstRound, synthesis: null };
  const synthesisPrompt = [
    "You are the independent synthesis model. Compare the two specialist responses below.",
    "Identify agreement, disagreement, unsupported claims, and the most reliable combined answer.",
    "Do not invent missing facts. Clearly mark unresolved uncertainty.",
    "USER REQUEST:\n" + prompt,
    "REVIEWER RESPONSES:\n" + usable.map((r, i) => "REVIEWER " + (i + 1) + " (" + r.provider + "/" + r.model + "):\n" + r.text).join("\n\n")
  ].join("\n\n");
  const synthesis = await callProvider(env, synthesizer, synthesisPrompt, options);
  return { ok: synthesis.ok, mode: "two-reviewers-plus-synthesis", reviewers: firstRound, synthesis };
}

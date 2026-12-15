function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function hasCoreAccess(request, env) {
  const expected = String(env.LUCI_CORE_TOKEN || "");
  if (!expected) return false;
  const match = (request.headers.get("authorization") || "").match(/^Bearer\s+(.+)$/i);
  return !!match && constantTimeEqual(match[1], expected);
}

export function coreAuthConfigured(env) {
  return typeof env.LUCI_CORE_TOKEN === "string" && env.LUCI_CORE_TOKEN.length >= 32;
}

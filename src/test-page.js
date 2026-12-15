export const TEST_PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>LUCI Core Test Bench</title>
<style>
:root{color-scheme:dark;font-family:Inter,system-ui,Segoe UI,sans-serif;background:#0b1020;color:#edf2ff}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 15% 0%,#1d3150 0,transparent 36%),#0b1020;min-height:100vh}
main{width:min(980px,calc(100% - 32px));margin:36px auto 64px}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:24px}
h1{font-size:clamp(26px,5vw,42px);margin:0;letter-spacing:-1.5px}p{color:#aab8d1;line-height:1.55}
.eyebrow{color:#84b8ff;font-size:12px;text-transform:uppercase;letter-spacing:2px;font-weight:700}
.panel{background:#111a2d;border:1px solid #263752;border-radius:16px;padding:20px;margin:14px 0;box-shadow:0 12px 35px #0003}
.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end}.field{flex:1;min-width:180px}
label{display:block;font-size:12px;color:#9fb0cc;margin:0 0 7px}
input,select,textarea{width:100%;background:#0a1222;border:1px solid #334967;border-radius:9px;padding:11px;color:#edf2ff;font:inherit}
textarea{min-height:110px;resize:vertical}
button{background:#75aaff;color:#071426;border:0;border-radius:9px;padding:11px 16px;font-weight:750;cursor:pointer}
button.secondary{background:#243752;color:#e8f0ff}button:disabled{opacity:.5;cursor:wait}
.status{font-size:12px;border:1px solid #334967;padding:7px 10px;border-radius:99px;color:#b6c8e6}
.status.good{color:#8df0bc;border-color:#286747}.status.bad{color:#ffb2b2;border-color:#753c46}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#08101d;border:1px solid #263752;border-radius:10px;padding:14px;color:#c9dcf7;max-height:420px;overflow:auto}
#skills{display:grid;gap:8px;margin-top:12px}.skill{padding:12px;border:1px solid #30435f;border-radius:10px;background:#0d1728;cursor:pointer}.skill.active{border-color:#75aaff;background:#14243b}.skill strong{display:block}.muted{color:#9aabc5;font-size:13px}
footer{color:#8292ad;font-size:12px;margin-top:22px}
@media(max-width:600px){main{margin-top:20px}.panel{padding:15px}header{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><main>
<header><div><div class="eyebrow">Standalone diagnostics</div><h1>LUCI Core Test Bench</h1><p>Check the Core API, inspect installed knowledge, and run a small skill task.</p></div><span id="health" class="status">Checking Core…</span></header>
<section class="panel">
<div class="row"><div class="field"><label for="token">LUCI_CORE_TOKEN (session only; never saved)</label><input id="token" type="password" autocomplete="off" spellcheck="false" placeholder="Paste the Core token here"></div><button id="connect">Connect &amp; load skills</button></div>
<p class="muted">The public health check does not need a token. Protected knowledge and AI tests do. The token stays in this page's memory and is not written to localStorage.</p>
<div id="connection" class="muted">Not connected to protected endpoints.</div>
</section>
<section class="panel">
<div class="eyebrow">01 / Knowledge retrieval</div><h2>Installed skills</h2><p class="muted">Select a skill to retrieve its full stored instructions from Core.</p>
<div id="skills"><div class="muted">Connect to load the catalog.</div></div>
<h3 id="skillTitle">No skill selected</h3><p id="skillDescription" class="muted"></p><pre id="skillContent">Skill instructions will appear here.</pre>
</section>
<section class="panel">
<div class="eyebrow">02 / Individual provider test</div><h2>Test one AI provider</h2>
<p class="muted">Run one provider by itself. This does not require a second provider and does not run the skill panel.</p>
<div class="row"><div class="field"><label for="singleProvider">Provider</label><select id="singleProvider">
<option value="gemini">Gemini</option><option value="groq">Groq</option><option value="cloudflare-gateway">Cloudflare AI Gateway</option><option value="openai">OpenAI</option><option value="anthropic">Anthropic</option><option value="mistral">Mistral</option><option value="deepseek">DeepSeek</option><option value="openrouter">OpenRouter</option><option value="huggingface">Hugging Face</option>
</select></div><button id="testSingle">Test selected provider</button></div>
<pre id="singleOutput">Individual provider result will appear here.</pre>
</section>
<section class="panel">
<div class="eyebrow">03 / AI execution</div><h2>Run a coding task</h2><p class="muted">This sends the selected skill and your task to two configured providers through Core's protected skill runner.</p>
<div class="row">
<div class="field"><label for="providerA">AI provider 1</label><select id="providerA"><option value="cloudflare-gateway">Cloudflare AI Gateway</option><option value="groq">Groq</option><option value="openai">OpenAI</option><option value="gemini">Gemini</option><option value="anthropic">Anthropic</option><option value="mistral">Mistral</option><option value="deepseek">DeepSeek</option><option value="openrouter">OpenRouter</option><option value="huggingface">Hugging Face</option></select></div>
<div class="field"><label for="providerB">AI provider 2</label><select id="providerB"><option value="groq">Groq</option><option value="cloudflare-gateway">Cloudflare AI Gateway</option><option value="openai">OpenAI</option><option value="gemini">Gemini</option><option value="anthropic">Anthropic</option><option value="mistral">Mistral</option><option value="deepseek">DeepSeek</option><option value="openrouter">OpenRouter</option><option value="huggingface">Hugging Face</option></select></div>
</div>
<label for="task" style="margin-top:14px">Test task</label><textarea id="task">Using the Vercel React Best Practices skill, create a small responsive landing page outline for a fictional local coffee shop. Explain which performance rules apply and why. Do not claim to create or deploy files.</textarea>
<div style="margin-top:12px"><button id="run">Run skill with two AIs</button></div>
<pre id="output">AI responses will appear here after a successful run.</pre>
</section>
<footer>LUCI Core · Test page · No provider credentials are exposed to this browser. Requests go to this same Core Worker.</footer>
</main>
<script>
(function(){
const $=id=>document.getElementById(id);
let selectedSkill="";
let connected=false;
function setStatus(text,kind){$("health").textContent=text;$("health").className="status "+(kind||"")}
function headers(){return {"authorization":"Bearer "+$("token").value.trim(),"content-type":"application/json"}}
async function request(path,options){const response=await fetch(path,Object.assign({headers:headers()},options||{}));const data=await response.json().catch(()=>({error:"Invalid JSON response"}));if(!response.ok)throw new Error(data.error||("HTTP "+response.status));return data}
function showError(target,error){$(target).textContent=error.message||String(error)}
async function health(){try{const r=await fetch("/healthz",{cache:"no-store"});const d=await r.json();if(d.ok)setStatus("Core online","good");else setStatus("Core unhealthy","bad")}catch(e){setStatus("Core unreachable","bad")}}
async function loadSkills(){
const button=$("connect");button.disabled=true;
try{
const [status,data]=await Promise.all([request("/v1/status"),request("/v1/skills")]);
connected=true;
$("connection").textContent="Authenticated. "+(status.knowledge.active_items||0)+" active knowledge records; "+(status.providers||[]).filter(x=>x.configured).length+" configured providers.";
$("skills").textContent="";
(data.items||[]).filter(x=>x.kind==="skill").forEach(item=>{
const card=document.createElement("div");card.className="skill"+(item.slug===selectedSkill?" active":"");
const name=document.createElement("strong");name.textContent=item.title;
const desc=document.createElement("span");desc.className="muted";desc.textContent=item.description||item.slug;
card.append(name,desc);card.addEventListener("click",()=>selectSkill(item.slug));$("skills").append(card);
});
if(!selectedSkill&&data.items&&data.items.length){const first=data.items.find(x=>x.slug==="vercel-react-best-practices")||data.items.find(x=>x.kind==="skill");if(first)await selectSkill(first.slug)}
setStatus("Core authenticated","good");
}catch(e){connected=false;$("connection").textContent="Connection failed: "+e.message;showError("skills",e);setStatus("Auth/API error","bad")}
finally{button.disabled=false}
}
async function selectSkill(slug){
selectedSkill=slug;
try{
const data=await request("/v1/skills/"+encodeURIComponent(slug));
const s=data.skill;$("skillTitle").textContent=s.title;$("skillDescription").textContent=s.description||s.slug;$("skillContent").textContent=s.content||"(No content)";
Array.from($("skills").children).forEach(card=>card.classList.toggle("active",card.querySelector("strong")&&card.querySelector("strong").textContent===s.title));
}catch(e){showError("skillContent",e)}
}
async function testSingle(){
const provider=$("singleProvider").value;
const button=$("testSingle");button.disabled=true;$("singleOutput").textContent="Testing "+provider+"…";
try{
const result=await request("/v1/ai/test",{method:"POST",body:JSON.stringify({provider:{provider},prompt:"Reply exactly: "+provider.toUpperCase()+" OK",max_tokens:100,temperature:0})});
$("singleOutput").textContent=JSON.stringify(result,null,2);
}catch(e){$("singleOutput").textContent="Provider test failed: "+e.message}
finally{button.disabled=false}
}
async function run(){
const a=$("providerA").value,b=$("providerB").value;
if(a===b){$("output").textContent="Choose two different providers.";return}
if(!selectedSkill){$("output").textContent="Select a skill first.";return}
const button=$("run");button.disabled=true;$("output").textContent="Running…";
try{
const result=await request("/v1/skills/run",{method:"POST",body:JSON.stringify({skill:selectedSkill,task:$("task").value,providers:[{provider:a},{provider:b}],max_tokens:1200,temperature:0.2})});
$("output").textContent=JSON.stringify(result,null,2);
}catch(e){$("output").textContent="Skill run failed: "+e.message}
finally{button.disabled=false}
}
$("connect").addEventListener("click",loadSkills);$("testSingle").addEventListener("click",testSingle);$("run").addEventListener("click",run);$("token").addEventListener("keydown",e=>{if(e.key==="Enter")loadSkills()});
health();
})();
</script></body></html>`;

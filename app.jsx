<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Research Paper Analyzer · by Behnaz</title>
<meta name="description" content="Turn any research paper into a clear, plain-English breakdown and a ready-to-present slide deck in under a minute. Free, in your browser, with your own Claude API key."/>
<meta name="author" content="Behnaz"/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js"></script>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f0f4f8;min-height:100vh;padding:2rem 1rem;color:#222}
  .wrap{max-width:800px;margin:0 auto}
  .header{display:flex;align-items:center;gap:14px;margin-bottom:24px}
  .logo{width:48px;height:48px;background:linear-gradient(135deg,#378ADD,#7F77DD);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px}
  h1{font-size:22px;font-weight:700;color:#1a1a2e}
  .sub{font-size:13px;color:#888;margin-top:2px}
  .card{background:#fff;border-radius:14px;padding:1.4rem;margin-bottom:16px;border:1px solid #e5e5e5;box-shadow:0 2px 8px rgba(0,0,0,.04)}
  label{font-size:12px;color:#888;display:block;margin-bottom:5px;margin-top:12px;font-weight:500}
  label:first-child{margin-top:0}
  input[type=text],input[type=password]{width:100%;padding:9px 12px;font-size:14px;border:1.5px solid #e0e0e0;border-radius:8px;outline:none;background:#fafafa;transition:border .15s}
  input[type=text]:focus,input[type=password]:focus{border-color:#378ADD;background:#fff}
  .apirow{display:flex;gap:8px;align-items:center}
  .apirow input{flex:1}
  .dropzone{border:2px dashed #ccc;border-radius:10px;padding:28px;text-align:center;cursor:pointer;background:#fafafa;margin-top:12px;transition:all .15s}
  .dropzone:hover,.dropzone.over{border-color:#378ADD;background:#f0f7ff}
  .filetags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  .filetag{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;background:#f0f4ff;border:1px solid #d0d8ff;border-radius:20px;font-size:12px;color:#333}
  .filetag .rm{cursor:pointer;color:#aaa;margin-left:2px;font-size:13px}
  .filetag .rm:hover{color:#e44}
  .btns{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:18px}
  .btn{padding:11px 28px;font-size:14px;font-weight:600;border:none;border-radius:10px;cursor:pointer;color:#fff;transition:all .15s}
  .btn:disabled{opacity:.5;cursor:not-allowed}
  .btn:hover:not(:disabled){filter:brightness(1.1)}
  .btn-blue{background:linear-gradient(135deg,#378ADD,#2a6cb5)}
  .btn-green{background:linear-gradient(135deg,#1D9E75,#157a5a)}
  .btn-purple{background:linear-gradient(135deg,#7F77DD,#5a52b5)}
  .log{background:#0d1117;border-radius:10px;padding:14px;font-family:'Courier New',monospace;font-size:12px;line-height:2;min-height:60px;margin-bottom:16px;max-height:240px;overflow-y:auto;border:1px solid #222}
  .ok{color:#4CAF50}.err{color:#F44336}.info{color:#888}.wait{color:#378ADD}.warn{color:#F0A030}
  .section{border:1px solid #e8e8e8;border-radius:12px;margin-bottom:10px;overflow:hidden;background:#fff}
  .sec-head{display:flex;align-items:center;padding:14px 18px;cursor:pointer;user-select:none;border-left:5px solid #ccc}
  .sec-head:hover{background:#f9f9f9}
  .sec-head .title{font-weight:600;font-size:15px;flex:1}
  .sec-body{border-top:1px solid #f0f0f0;padding:14px 18px}
  .summary{font-size:13px;color:#666;line-height:1.7;margin-bottom:8px;font-style:italic}
  .detail{font-size:14px;color:#333;line-height:1.8}
  .success{color:#1D9E75;font-size:13px;font-weight:600}
  .intro{background:#fff;border-radius:14px;padding:1.2rem 1.4rem;margin-bottom:16px;border:1px solid #e5e5e5;font-size:14px;line-height:1.7;color:#444}
  .intro .lead{font-size:17px;font-weight:600;color:#1a1a2e;margin-bottom:6px}
  .intro ol{margin:8px 0 0 20px}
  .foot{text-align:center;font-size:12px;color:#999;margin-top:28px;line-height:1.9}
  .foot a{color:#378ADD;text-decoration:none}
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <div class="logo">🔬</div>
    <div>
      <h1>Research Paper Analyzer</h1>
      <div class="sub">by Behnaz · PDF · Word · TXT · Multi-file · Auto PPTX Export</div>
    </div>
  </div>

  <div class="intro">
    <p class="lead">Understand any research paper in minutes, not hours.</p>
    <p>Drop in a paper and get a plain-English breakdown of the <b>problem</b>, the <b>theory</b>, the <b>solution</b> and the <b>next steps</b>, plus a 6-slide PowerPoint ready for your journal club or lab meeting.</p>
    <ol>
      <li>Paste your Anthropic API key and click <b>Save</b>.</li>
      <li>Drop your PDF, Word or text file below.</li>
      <li>Click <b>Analyze</b>. Your slides download automatically.</li>
    </ol>
  </div>

  <div class="card">
    <label>Your Anthropic API Key</label>
    <div class="apirow">
      <input type="password" id="apikey" placeholder="sk-ant-api03-..." autocomplete="off" spellcheck="false" />
      <button class="btn btn-green" style="padding:10px 16px;font-size:13px" onclick="saveKey()">Save</button>
      <button class="btn btn-blue" style="padding:10px 16px;font-size:13px" onclick="testKey()">Test ✓</button>
    </div>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:normal;margin-top:8px;cursor:pointer">
      <input type="checkbox" id="rememberkey" style="width:auto" /> Remember key on this device
    </label>
    <div style="font-size:11px;color:#b07a00;margin-top:4px">By default the key is kept only for this browser tab and cleared when you close it. "Remember" stores it unencrypted in this browser; avoid it on shared computers.</div>
    <div style="font-size:11px;color:#aaa;margin-top:6px">Get key at <a href="https://console.anthropic.com/keys" target="_blank" rel="noopener" style="color:#378ADD">console.anthropic.com/keys</a> · Your key is sent only to api.anthropic.com.</div>
  </div>

  <div class="card">
    <label>Paper title (optional)</label>
    <input type="text" id="title" placeholder="e.g. Internal rotation in propylene oxide" />

    <label>DOI or URL (optional)</label>
    <input type="text" id="doi" placeholder="https://arxiv.org/abs/... or 10.xxxx/..." />

    <div class="dropzone" id="dropzone" onclick="document.getElementById('fileinput').click()"
      ondragover="event.preventDefault();this.classList.add('over')"
      ondragleave="this.classList.remove('over')"
      ondrop="event.preventDefault();this.classList.remove('over');addFiles(event.dataTransfer.files)">
      <div style="font-size:32px;margin-bottom:8px">📂</div>
      <div style="font-size:15px;font-weight:600;color:#333">Click or drag & drop files here</div>
      <div style="font-size:12px;color:#999;margin-top:6px">PDF · Word (.docx) · TXT — multiple files OK</div>
    </div>
    <input type="file" id="fileinput" multiple accept=".pdf,.doc,.docx,.txt,.md" style="display:none" onchange="addFiles(this.files)"/>
    <div class="filetags" id="filetags"></div>

    <div class="btns">
      <button class="btn btn-blue" id="runbtn" onclick="run()">🔬 Analyze + Export PPTX</button>
      <button class="btn btn-purple" id="repptxbtn" style="display:none" onclick="redownload()">⬇ Re-download PPTX</button>
      <span class="success" id="donesign" style="display:none">✅ PPTX downloaded!</span>
    </div>
  </div>

  <div class="log" id="log" style="display:none"></div>
  <div id="results"></div>
  <footer class="foot">
    Made with ❤️ by <b>Behnaz</b> · © 2026 Behnaz. All rights reserved.<br/>
    <a href="https://github.com/Behnaz6485/Paper-analyzer-ai-agent" target="_blank" rel="noopener">View the project on GitHub</a>
  </footer>
</div>

<script>
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
let FILES = [], LAST_ANALYSIS = null, LAST_TITLE = '';
// About 120k characters (~30k tokens) of paper text in total, shared across all files.
const MAX_TOTAL_CHARS = 120000;
const MAX_PDF_PAGES = 60;

window.onload = () => {
  const remembered = localStorage.getItem('anthropic_key');
  const k = sessionStorage.getItem('anthropic_key') || remembered;
  if (k) document.getElementById('apikey').value = k;
  document.getElementById('rememberkey').checked = !!remembered;
};

function saveKey() {
  const k = document.getElementById('apikey').value.trim();
  if (!k) return alert('Enter your API key first.');
  sessionStorage.setItem('anthropic_key', k);
  if (document.getElementById('rememberkey').checked) {
    localStorage.setItem('anthropic_key', k);
    alert('API key saved on this device.');
  } else {
    localStorage.removeItem('anthropic_key');
    alert('API key saved for this tab only.');
  }
}

async function testKey() {
  const k = document.getElementById('apikey').value.trim();
  if (!k) { alert('Enter your API key first.'); return; }
  clearLog();
  log('Testing API key...', 'wait');
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type':'application/json', 'x-api-key':k, 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true' },
      body: JSON.stringify({ model:'claude-haiku-4-5-20251001', max_tokens:10, messages:[{role:'user',content:'Say OK'}] })
    });
    const d = await r.json();
    if (r.ok) log('API key is valid! Model: ' + d.model, 'ok');
    else log('Error: ' + (d?.error?.message || 'Unknown'), 'err');
  } catch(e) {
    log('Connection failed: ' + e.message, 'err');
  }
}

function fileIcon(n) {
  const e = n.split('.').pop().toLowerCase();
  if (e==='pdf') return '📄';
  if (['doc','docx'].includes(e)) return '📝';
  return '📃';
}

function addFiles(list) {
  const names = new Set(FILES.map(f=>f.name));
  Array.from(list).forEach(f => { if (!names.has(f.name)) FILES.push(f); });
  renderTags();
}

// Escape text before putting it into innerHTML, so file names and model output
// are shown as plain text and can never run as HTML/JS (XSS).
function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}

function removeFile(name) {
  FILES = FILES.filter(f => f.name !== name);
  renderTags();
}

function renderTags() {
  document.getElementById('filetags').innerHTML = FILES.map((f, i) =>
    `<span class="filetag">${fileIcon(f.name)} ${escapeHtml(f.name.length>30?f.name.slice(0,28)+'...':f.name)}
     <span class="rm" onclick="removeFile(FILES[${i}].name)">✕</span></span>`
  ).join('');
}

function log(msg, type='info') {
  const el = document.getElementById('log');
  el.style.display = 'block';
  const d = document.createElement('div');
  d.className = type;
  d.textContent = new Date().toLocaleTimeString() + '  ' + msg;
  el.appendChild(d);
  el.scrollTop = el.scrollHeight;
}

function clearLog() {
  const el = document.getElementById('log');
  el.innerHTML = '';
  el.style.display = 'none';
}

async function extractText(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'pdf') {
    const ab = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(ab) }).promise;
    let text = '';
    if (pdf.numPages > MAX_PDF_PAGES) log(file.name + ' has ' + pdf.numPages + ' pages; only the first ' + MAX_PDF_PAGES + ' are read.', 'warn');
    for (let i = 1; i <= Math.min(pdf.numPages, MAX_PDF_PAGES); i++) {
      const pg = await pdf.getPage(i);
      const ct = await pg.getTextContent();
      text += ct.items.map(x => x.str).join(' ') + '\n';
    }
    return text.trim();
  }
  if (['txt','md'].includes(ext)) return await file.text();
  if (ext === 'docx') {
    const ab = await file.arrayBuffer();
    const r = await mammoth.extractRawText({ arrayBuffer: ab });
    return r.value;
  }
  return '[File: ' + file.name + ']';
}

function parseSections(raw) {
  const map = { PROBLEM:'problem', PHYSICS:'physics', SOLUTION:'solution', NEXTSTEPS:'nextsteps' };
  const keys = Object.keys(map);
  const result = { problem:{summary:'',detail:''}, physics:{summary:'',detail:''}, solution:{summary:'',detail:''}, nextsteps:{summary:'',detail:''} };

  keys.forEach((key, i) => {
    const next = keys[i+1];
    const re = new RegExp('##' + key + '##([\\s\\S]*?)' + (next ? '##'+next+'##' : '$'), 'i');
    const m = raw.match(re);
    if (m) {
      const lines = m[1].trim().split('\n').map(l => l.trim()).filter(Boolean);
      result[map[key]] = {
        summary: lines.slice(0,2).join(' ').slice(0,300),
        detail: lines.join(' ').slice(0,1200)
      };
    }
  });

  if (!result.problem.summary) {
    const chunk = Math.floor(raw.length / 4);
    ['problem','physics','solution','nextsteps'].forEach((k,i) => {
      const block = raw.slice(i*chunk, (i+1)*chunk).trim();
      result[k] = { summary: block.slice(0,200), detail: block.slice(0,800) };
    });
  }
  return result;
}

async function callClaude(apiKey, content) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type':'application/json', 'x-api-key':apiKey, 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true' },
    body: JSON.stringify({ model:'claude-haiku-4-5-20251001', max_tokens:1500, messages:[{role:'user',content}] })
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d?.error?.message || 'HTTP ' + r.status);
  return d.content?.[0]?.text || '';
}

async function buildPPTX(analysis, title) {
  const prs = new PptxGenJS();
  prs.layout = 'LAYOUT_WIDE';
  const colors = { problem:'D85A30', physics:'378ADD', solution:'1D9E75', nextsteps:'7F77DD' };
  const names = { problem:'Problem', physics:'Physics / Theory', solution:'Solution', nextsteps:'Next Steps' };

  const s0 = prs.addSlide();
  s0.background = { color:'0F1B2D' };
  s0.addShape(prs.ShapeType.rect, { x:0, y:0, w:13.33, h:0.5, fill:{color:'378ADD'} });
  s0.addShape(prs.ShapeType.rect, { x:0, y:6.8, w:13.33, h:0.45, fill:{color:'378ADD'} });
  s0.addText(title||'Paper Analysis', { x:0.8, y:1.8, w:11.7, h:2, fontSize:28, bold:true, color:'FFFFFF', align:'center', wrap:true, valign:'middle' });
  s0.addText('Scientific Paper Analysis', { x:0.8, y:4, w:11.7, h:0.5, fontSize:16, color:'7FB3E0', align:'center' });

  ['problem','physics','solution','nextsteps'].forEach((sec, i) => {
    const d = analysis[sec];
    if (!d) return;
    const col = colors[sec];
    const sl = prs.addSlide();
    sl.background = { color:'FFFFFF' };
    sl.addShape(prs.ShapeType.rect, { x:0, y:0, w:13.33, h:1.1, fill:{color:col} });
    sl.addText('0' + (i+1) + '  ' + names[sec], { x:0.5, y:0.2, w:12, h:0.72, fontSize:22, bold:true, color:'FFFFFF' });
    sl.addShape(prs.ShapeType.rect, { x:0.4, y:1.2, w:12.5, h:1, fill:{color:'F3F7FB'}, line:{color:col,width:1.5} });
    sl.addText(d.summary||'', { x:0.6, y:1.25, w:12.1, h:0.9, fontSize:13, italic:true, color:'1A1A2E', wrap:true });
    sl.addText(d.detail||'', { x:0.5, y:2.4, w:12.4, h:4.1, fontSize:11, color:'333333', wrap:true, valign:'top' });
    sl.addShape(prs.ShapeType.rect, { x:0, y:6.9, w:13.33, h:0.35, fill:{color:col} });
  });

  const sf = prs.addSlide();
  sf.background = { color:'0F1B2D' };
  sf.addShape(prs.ShapeType.rect, { x:0, y:0, w:13.33, h:0.5, fill:{color:'378ADD'} });
  sf.addText('Thank You', { x:0.5, y:2.5, w:12, h:1.2, fontSize:36, bold:true, color:'FFFFFF', align:'center' });
  sf.addShape(prs.ShapeType.rect, { x:0, y:6.8, w:13.33, h:0.45, fill:{color:'378ADD'} });

  await prs.writeFile({ fileName: (title||'analysis').replace(/[^a-z0-9]/gi,'_').slice(0,40) + '.pptx' });
}

const COLORS = { problem:'#D85A30', physics:'#378ADD', solution:'#1D9E75', nextsteps:'#7F77DD' };
const LABELS = { problem:'🔴 Problem', physics:'🔵 Physics / Theory', solution:'🟢 Solution', nextsteps:'🟣 Next Steps' };

function renderResults(analysis) {
  document.getElementById('results').innerHTML = ['problem','physics','solution','nextsteps'].map(sec => {
    const d = analysis[sec];
    if (!d) return '';
    return `<div class="section">
      <div class="sec-head" style="border-left-color:${COLORS[sec]}">
        <span class="title">${LABELS[sec]}</span>
      </div>
      <div class="sec-body">
        <div class="summary">${escapeHtml(d.summary)}</div>
        <div class="detail">${escapeHtml(d.detail)}</div>
      </div>
    </div>`;
  }).join('');
}

// Turn "10.xxxx/...", "doi:10.xxxx/...", "https://doi.org/10.xxxx/..." or an arXiv
// link/id into a DOI. Returns null if nothing usable is found.
function toDoi(input) {
  const s = (input || '').trim();
  const arxiv = s.match(/arxiv\.org\/(?:abs|pdf)\/([0-9]{4}\.[0-9]{4,5})/i) ||
                s.match(/^(?:arxiv:)?([0-9]{4}\.[0-9]{4,5})(?:v\d+)?$/i);
  if (arxiv) return '10.48550/arXiv.' + arxiv[1];
  const doi = s.match(/(10\.\d{4,9}\/[^\s?#]+)/);
  return doi ? decodeURIComponent(doi[1]).replace(/[.,;]+$/, '') : null;
}

function stripTags(html) {
  return (html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

// Look up title and abstract for a DOI. Crossref covers most journals,
// DataCite covers arXiv and many repositories. Both allow browser (CORS) calls.
async function fetchDoiMetadata(doi) {
  const enc = encodeURIComponent(doi);
  try {
    const r = await fetch('https://api.crossref.org/works/' + enc);
    if (r.ok) {
      const m = (await r.json()).message || {};
      return {
        source: 'Crossref',
        title: (m.title || [])[0] || '',
        authors: (m.author || []).map(a => [a.given, a.family].filter(Boolean).join(' ')).join(', '),
        abstract: stripTags(m.abstract),
      };
    }
  } catch (e) { /* fall through to DataCite */ }
  const r = await fetch('https://api.datacite.org/dois/' + enc);
  if (!r.ok) throw new Error('DOI not found (HTTP ' + r.status + ')');
  const a = ((await r.json()).data || {}).attributes || {};
  const desc = (a.descriptions || []).find(d => d.descriptionType === 'Abstract') || (a.descriptions || [])[0];
  return {
    source: 'DataCite',
    title: ((a.titles || [])[0] || {}).title || '',
    authors: (a.creators || []).map(c => c.name).join(', '),
    abstract: stripTags(desc && desc.description),
  };
}

async function run() {
  const apiKey = document.getElementById('apikey').value.trim();
  if (!apiKey) { alert('Please enter your Anthropic API key first.'); return; }
  if (!FILES.length && !document.getElementById('doi').value.trim()) {
    alert('Please upload at least one file or enter a DOI/URL.'); return;
  }

  const btn = document.getElementById('runbtn');
  btn.disabled = true;
  btn.textContent = '⏳ Working...';
  document.getElementById('repptxbtn').style.display = 'none';
  document.getElementById('donesign').style.display = 'none';
  document.getElementById('results').innerHTML = '';
  clearLog();

  try {
    let title = document.getElementById('title').value.trim() ||
                  FILES[0]?.name?.replace(/\.[^.]+$/,'') || 'Research Paper';
    LAST_TITLE = title;
    let combined = 'Title: "' + title + '"\n\n';

    const perFile = Math.floor(MAX_TOTAL_CHARS / Math.max(FILES.length, 1));
    for (const f of FILES) {
      log('Reading ' + f.name + '...');
      try {
        const text = await extractText(f);
        combined += '---' + f.name + '---\n' + text.slice(0, perFile) + '\n\n';
        log('Extracted from ' + f.name + ' (' + text.length + ' chars)', 'ok');
        if (text.length > perFile) {
          log('Note: ' + f.name + ' is long, so only the first ' + perFile + ' of ' + text.length + ' characters (' + Math.round(100*perFile/text.length) + '%) were sent to Claude.', 'warn');
        }
      } catch(e) {
        log('Could not read ' + f.name + ': ' + e.message, 'err');
      }
    }

    const doiInput = document.getElementById('doi').value.trim();
    if (doiInput) {
      combined += 'DOI/URL: ' + doiInput + '\n';
      const doi = toDoi(doiInput);
      if (!doi) {
        log('No DOI or arXiv id found in "' + doiInput + '", sending it as a plain link.', 'err');
      } else {
        log('Looking up ' + doi + '...', 'wait');
        try {
          const meta = await fetchDoiMetadata(doi);
          if (meta.title) combined += 'Paper title: ' + meta.title + '\n';
          if (meta.authors) combined += 'Authors: ' + meta.authors + '\n';
          if (meta.abstract) combined += 'Abstract: ' + meta.abstract + '\n';
          if (!document.getElementById('title').value.trim() && !FILES.length && meta.title) {
            title = LAST_TITLE = meta.title;
          }
          log(meta.abstract ? 'Found title and abstract via ' + meta.source
                            : 'Found title via ' + meta.source + ' (no abstract available)', 'ok');
        } catch (e) {
          log('Could not look up ' + doi + ': ' + e.message, 'err');
        }
      }
    }

    log('Calling Claude API...', 'wait');
    const prompt = combined + `

Analyze this research paper. You MUST reply using ONLY these exact 4 markers below. DO NOT use JSON. DO NOT use curly braces. Write everything in plain English only.

##PROBLEM##
Write 3-4 plain English sentences about what problem this paper addresses.

##PHYSICS##
Write 3-4 plain English sentences about the physics and theory. Describe math in plain words.

##SOLUTION##
Write 3-4 plain English sentences about the methods and key results.

##NEXTSTEPS##
Write 3-4 plain English sentences about future research directions.`;

    const raw = await callClaude(apiKey, prompt);
    log('Response received!', 'ok');
    const analysis = parseSections(raw);
    LAST_ANALYSIS = analysis;
    log('Analysis complete!', 'ok');
    renderResults(analysis);

    log('Building PPTX...', 'wait');
    try {
      await buildPPTX(analysis, title);
      log('PPTX downloaded!', 'ok');
      document.getElementById('donesign').style.display = 'inline';
      document.getElementById('repptxbtn').style.display = 'inline-block';
    } catch(pe) {
      log('PPTX error: ' + pe.message, 'err');
      document.getElementById('repptxbtn').style.display = 'inline-block';
    }
  } catch(e) {
    log('Error: ' + e.message, 'err');
  }

  btn.disabled = false;
  btn.textContent = '🔬 Analyze + Export PPTX';
}

async function redownload() {
  if (!LAST_ANALYSIS) return;
  try {
    await buildPPTX(LAST_ANALYSIS, LAST_TITLE);
    log('PPTX re-downloaded!', 'ok');
  } catch(e) {
    log('Error: ' + e.message, 'err');
  }
}
</script>
</body>
</html>

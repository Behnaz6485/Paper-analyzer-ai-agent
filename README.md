# 🔬 Paper Analyzer AI Agent

*Created by **Behnaz** ([@Behnaz6485](https://github.com/Behnaz6485))*

**Drop in a research paper, get a plain-English breakdown and a ready-to-present slide deck in under a minute.**

Paper Analyzer reads your PDF, Word or text file, asks Claude to explain it, and gives you back four clear sections plus a downloadable PowerPoint (`.pptx`). No server, no install, no sign-up: it is a single web page that runs in your browser with your own Anthropic API key.

### 👉 Try it now: **[behnaz6485.github.io/Paper-analyzer-ai-agent](https://behnaz6485.github.io/Paper-analyzer-ai-agent/)**

Nothing to install. Open the link, paste your own Anthropic API key, and drop in a paper.

---

## ✨ What it does

| You give it | You get back |
| --- | --- |
| One or more papers (PDF, `.docx`, `.txt`, `.md`) | 🔴 **Problem**: what question the paper tackles |
| An optional title and DOI / arXiv link | 🔵 **Physics / Theory**: the key ideas and math, in plain words |
| Your Anthropic API key | 🟢 **Solution**: methods and main results |
| | 🟣 **Next Steps**: open questions and future work |
| | 📊 A 6-slide **PowerPoint deck** (title, 4 sections, closing slide) |

Good for journal clubs, literature reviews, quick lab-meeting slides, or just understanding a paper outside your field.

## 🚀 Quick start

1. **Get an API key** at [console.anthropic.com](https://console.anthropic.com/settings/keys). Each person uses their own key and pays only for their own use.
2. **Open the app** at [behnaz6485.github.io/Paper-analyzer-ai-agent](https://behnaz6485.github.io/Paper-analyzer-ai-agent/).
   *Prefer to run it offline?* Save [`app.jsx`](app.jsx) to your computer, rename it to `paper-analyzer.html` and double-click it.
3. Paste your key, click **Save**, then **Test ✓** to check it works.
4. Drag your paper onto the drop zone and click **🔬 Analyze + Export PPTX**.

The analysis appears on the page and the `.pptx` downloads automatically. Use **⬇ Re-download PPTX** if you need it again.

> 🔒 Your key stays in your own browser and is sent only to `api.anthropic.com`. By default it is kept for the current tab only; tick **Remember key on this device** to keep it longer (stored unencrypted, so avoid this on shared computers). Your paper's text goes only to Anthropic. If you enter a DOI or arXiv link, that identifier is also sent to Crossref or DataCite to look up the paper's details.

## 🧪 Example

**Input**

- File: `attention_is_all_you_need.pdf`
- Title: `Attention Is All You Need`
- DOI / URL: `https://arxiv.org/abs/1706.03762`

**What the app sends to Claude** (simplified):

```text
Title: "Attention Is All You Need"

---attention_is_all_you_need.pdf---
<paper text, up to ~120,000 characters in total>

DOI/URL: https://arxiv.org/abs/1706.03762
Paper title, authors and abstract: <looked up from the DOI>

Analyze this research paper. You MUST reply using ONLY these exact 4 markers ...
##PROBLEM##  ##PHYSICS##  ##SOLUTION##  ##NEXTSTEPS##
```

**What Claude sends back** (illustrative and shortened), which the app turns into the four cards and the slides:

```text
##PROBLEM##
Sequence models for translation relied on recurrent or convolutional networks ...
##PHYSICS##
The core idea is "attention": each word looks at every other word and decides ...
##SOLUTION##
The authors build the Transformer, a model made only of attention layers ...
##NEXTSTEPS##
The authors suggest applying attention to images, audio and video ...
```

## 📄 Showcase: a real paper

> ⚠️ **Sample output.** The result below is an *illustrative sample* written to show the format. It was **not** produced by running the app (no API key was available when this README was written). Run the app on the paper yourself to see the real output, and feel free to replace this section with it.

**Paper:** Vaswani et al., *Attention Is All You Need*, NeurIPS 2017. Open access: [arXiv:1706.03762](https://arxiv.org/abs/1706.03762)

<details open>
<summary><b>🔴 Problem</b></summary>

Machine translation models of the time read sentences one word after another using recurrent networks. That step-by-step reading is slow to train and makes it hard for the model to connect words that are far apart. The paper asks whether a model can drop recurrence completely and still translate well.
</details>

<details>
<summary><b>🔵 Physics / Theory</b></summary>

The key idea is attention: for every word, the model scores how relevant every other word is, then takes a weighted average of their information. Several of these attention "heads" run in parallel so the model can track different kinds of relationships at once. Because there is no built-in word order, the model adds a wave-like position signal to each word.
</details>

<details>
<summary><b>🟢 Solution</b></summary>

The authors build the Transformer, an encoder-decoder made only of attention and simple feed-forward layers. On English-to-German and English-to-French translation it beats the previous best results while training much faster, because all words can be processed in parallel.
</details>

<details>
<summary><b>🟣 Next Steps</b></summary>

The authors plan to apply attention-based models to other kinds of input such as images, audio and video, and to study restricted attention for very long inputs. They also want to make text generation less sequential.
</details>

## 🛠️ How it works

```
 your files ──► text extraction ──► prompt ──► Claude API ──► 4 sections ──► page + .pptx
              (pdf.js / mammoth)            (claude-haiku-4-5)            (PptxGenJS)
```

Everything happens in one HTML file using three browser libraries loaded from a CDN:

- [pdf.js](https://mozilla.github.io/pdf.js/) reads PDFs (first 60 pages)
- [mammoth.js](https://github.com/mwilliamson/mammoth.js) reads Word `.docx` files
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/) builds the slide deck

## 📌 Current limits

- Up to about 120,000 characters are analyzed in total, shared evenly across your files, and up to 60 pages per PDF. The app tells you when a paper is cut.
- For a DOI or arXiv link, the app looks up the title, authors and abstract, not the full paper. Other links are passed to Claude as text only. Upload the file for a full analysis.
- Old Word `.doc` files are not read; save them as `.docx` first.

## 🤝 Contributing

Ideas, bug reports and pull requests are welcome. Open an [issue](../../issues) to suggest a feature or report a paper that gave a bad result.

## ⭐ Like it?

If this saved you time, give the repo a star so others can find it.

## 👩‍🔬 Author

Paper Analyzer AI Agent is created and maintained by **Behnaz** ([@Behnaz6485](https://github.com/Behnaz6485)).

© 2026 Behnaz. All rights reserved.

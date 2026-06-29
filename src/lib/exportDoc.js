// Builds a self-contained HTML file from the rendered policy-document node and
// triggers a download. Styles are inlined so the file opens correctly anywhere.

const DOC_STYLES = `
  body { font-family: Georgia, 'Times New Roman', serif; color: #222; margin: 0; padding: 40px; background:#fff; }
  .document { max-width: 820px; margin: 0 auto; }
  .doc-cover { text-align:center; padding: 30px 0 40px; border-bottom: 3px double #888; margin-bottom: 36px; }
  .doc-classification { text-transform: uppercase; letter-spacing: .2em; font-size: 12px; font-weight: 700; color:#d6453d; font-family: Arial, sans-serif; }
  .doc-cover h1 { font-size: 30px; margin: 22px 0 10px; }
  .doc-cover .doc-org { font-size: 20px; color:#444; }
  .doc-meta-grid { display:flex; justify-content:center; gap:36px; margin-top:24px; font-family: Arial, sans-serif; font-size:13px; flex-wrap:wrap; }
  .doc-meta-grid .k { color:#8a93a8; text-transform:uppercase; font-size:10px; letter-spacing:.08em; }
  .doc-meta-grid .v { font-weight:600; }
  h2.doc-h { font-family: Arial, sans-serif; font-size:18px; color:#2942a8; margin:34px 0 12px; padding-bottom:6px; border-bottom:2px solid #eef1f7; }
  h3.doc-sub { font-family: Arial, sans-serif; font-size:15px; margin:18px 0 6px; }
  p { font-size:15px; line-height:1.7; }
  .doc-table { width:100%; border-collapse:collapse; font-family: Arial, sans-serif; font-size:12.5px; margin:12px 0 20px; }
  .doc-table th, .doc-table td { border:1px solid #c4cce0; padding:8px 10px; text-align:left; vertical-align:top; }
  .doc-table th { background:#f5f7fb; font-weight:700; }
  .doc-table td.center, .doc-table th.center { text-align:center; }
  .raci-A { background:#d6453d; color:#fff; font-weight:700; }
  .raci-R { background:#2b9d6e; color:#fff; font-weight:700; }
  .raci-C { background:#d9a513; color:#fff; }
  .raci-I { background:#eef1f7; color:#555; }
  .module-card { border:1px solid #dde3ee; border-left-width:4px; border-radius:8px; padding:14px 16px; margin-bottom:12px; }
  .module-head { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:6px; }
  .module-title { font-size:15px; font-weight:700; font-family: Arial, sans-serif; }
  .module-summary { font-size:13px; color:#5a6580; margin:4px 0 10px; font-family: Arial, sans-serif; }
  .module-controls { padding-left:18px; font-size:13px; font-family: Arial, sans-serif; }
  .priority-tag, .pill-inline { font-family: Arial, sans-serif; font-size:11px; font-weight:700; color:#fff; padding:3px 10px; border-radius:999px; }
  .doc-ol { font-size:15px; line-height:1.7; padding-left:22px; }
  .doc-footer { margin-top:44px; padding-top:16px; border-top:1px solid #dde3ee; font-family: Arial, sans-serif; font-size:11px; color:#8a93a8; text-align:center; }
  .chart, .section-title { display:none; }
`

export function downloadDocumentHtml(node, filename = 'ai-governance-policy.html') {
  if (!node) return
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>AI Governance &amp; Legal Policy Framework</title>
<style>${DOC_STYLES}</style>
</head>
<body>
${node.outerHTML}
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// Copy arbitrary text to the clipboard, returning a success boolean.
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for non-secure contexts.
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      return true
    } catch {
      return false
    }
  }
}

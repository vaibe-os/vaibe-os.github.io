import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const base = 'https://os.vaibe.studio'
const org = 'https://github.com/vaibe-os'
const cli = org + '/cli'
const links = [cli, cli+'/blob/main/docs/network.md', cli+'/issues', cli+'/blob/main/CONTRIBUTING.md', cli+'/blob/main/LICENSE']
const anchors = ['how','personal','team','install']
const read = file => readFileSync('src/' + file, 'utf8')
const locales = Object.fromEntries(readdirSync('src').sort()
  .filter(file => file.endsWith('.json')).map(file => [file.slice(0,-5),JSON.parse(read(file))]))
const route = lang => lang === 'en' ? '/' : '/' + lang + '/'
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list = (items, render) => items.map(render).join('\n')
const sh = 'curl -fsSL https://raw.githubusercontent.com/vaibe-os/cli/main/scripts/install.sh | bash'
const ps = '& ([scriptblock]::Create((irm https://raw.githubusercontent.com/vaibe-os/cli/main/scripts/install.ps1)))'
const commands = [[sh,sh+' -s -- --revision v0.2.0',sh+' -s -- --revision main'],
                  [ps,ps+' -Revision v0.2.0',ps+' -Revision main']]
const create = 'vaibe instance new --harness codex --core github.com/vaibe-os/core@v0.2.0 --package github.com/vaibe-os/project-management@v0.2.0 personal'
const languages = Object.keys(locales)
for (const [lang,t] of Object.entries(locales)) {
  assert.match(lang,/^[a-z]{2}(-[A-Z]{2})?$/)
  assert.deepEqual(Object.keys(t).sort(),Object.keys(locales.en).sort())
  const path = route(lang)
  const url = base + path
  const txt = s => escape(s).replace(/(vaibe harness (?:list|available)|results\/v1\/agenda\.md|\b(?:device|message|main|codex|enabled)\b)/g,'<code>$1</code>')
  const label = i => `<div class="label">0${i+1} &nbsp; / &nbsp; ${t.nav[i]}</div>`
  const command = s => `<div class="command"><code>${escape(s)}</code><button class="copy" type="button" aria-live="polite">${t.copy}</button></div>`
  const brand = `<a class="brand" href="#top"><img src="/icon.png" width="36" height="36" alt="">vAIbe-OS</a>`
  const nav = list(anchors,(id,i)=>`<a href="#${id}">${t.nav[i]}</a>`)
  const cta = (href,s) => `<a class="more" href="${href}">${s} <span aria-hidden="true">↗</span></a>`
  const page = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(t.title)}</title>
<meta name="description" content="${escape(t.desc)}">
<link rel="canonical" href="${url}">
${list(languages,l=>`<link rel="alternate" hreflang="${l}" href="${base+route(l)}">`)}
<link rel="alternate" hreflang="x-default" href="${base}/">
<link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(t.title)}">
<meta property="og:description" content="${escape(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}/icon.png">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'vAIbe-OS',description:t.desc,applicationCategory:'ProductivityApplication',operatingSystem:'Linux, macOS, Windows',url,inLanguage:lang,codeRepository:cli,license:links[4]})}</script>
<script>try{document.documentElement.dataset.theme=localStorage.getItem('theme')||''}catch{};document.documentElement.classList.add('js')</script>
<style>
${read('style.css')}
</style>
<!-- Analytics placeholder. No tracking enabled. -->
</head>
<body id="top">
<a class="skip" href="#content">${t.skip}</a>
<header>${brand}<nav id="nav">${nav}${cta(org,'GitHub')}</nav>
<div class="tools"><div class="languages" role="group" aria-label="${t.language}">${list(languages,l=>`<a hreflang="${l}" lang="${l}" href="${route(l)}" title="${locales[l].lang}" ${l===lang?'aria-current="page"':''}>${l.toUpperCase()}</a>`)}</div>
<button class="theme" type="button" aria-label="${t.theme}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path class="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></g></svg></button>
<button class="menu" aria-label="${t.menu}" aria-controls="nav" aria-expanded="false"><svg width="21" height="21" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 6H20M1 14H20"/></svg></button></div></header>
<main id="content">
<section class="hero">
<div><div class="label">${t.tag}</div>
<h1>${t.hero[0]} <em>${t.hero[1]}</em></h1>
<p>${t.lead}</p>
<div class="actions"><a class="primary" href="#install">${t.cta} &nbsp; ↓</a><a href="#how">${t.more} &nbsp; →</a></div></div>
<div class="scene"><div class="paper" role="group" aria-label="${t.book}">
<div class="meta"><svg width="20" height="17" viewBox="0 0 20 17" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 15V2H7L10 5H19V15Z"/></svg> vAIbe-OS <span>/</span> ${t.folder}</div>
<div class="tabs">${list(t.tabs,(name,i)=>`<button aria-controls="note-${i}" aria-pressed="${i===0}">${name}</button>`)}</div>
${list(t.notes,(items,i)=>`<article id="note-${i}" class="note"><h3>${items[0]}</h3>
${list(items.slice(1,-1),line=>line.includes('|')?`<div class="line">${line.split('|')[0]}<b>${line.split('|')[1]}</b></div>`:`<p>${line}</p>`)}
<div class="file"><code>${t.files[i]}</code><strong>${items.at(-1)}</strong></div></article>`)}
</div></div>
</section>
<section class="split" id="how">
<div>${label(0)}<h2>${t.how}</h2></div>
<div><p>${t.howText}</p><h3>${t.memory}</h3><p>${t.answer}</p></div>
</section>
<section class="split" id="personal">
<div>${label(1)}<h2>${t.personal}</h2><p>${t.pintro}</p>${cta(cli+'#try-a-personal-task',t.plink)}</div>
<ol>${list(t.steps,(s,i)=>`<li>${txt(s)}${i===0?command(create):''}</li>`)}</ol>
</section>
<section class="split" id="team">
<div>${label(2)}<h2>${t.team}</h2><p>${t.tintro}</p>${cta(cli+'#try-a-team-handoff',t.tlink)}</div>
<div>${list(t.dialog,([name,s])=>`<div class="entry"><b>${name}</b><p>${s}</p></div>`)}<p class="aside">${t.access}</p></div>
</section>
<section class="split" id="install">
<div>${label(3)}<h2>${t.install}</h2><p>${txt(t.intro)}</p>${cta(cli+'#build-from-source',t.source)}</div>
<div class="installers">${list(commands,(os,i)=>`<div class="platform"><h3>${t.systems[i]}</h3><small>${t.platforms[i]}</small>
${list(os,(cmd,j)=> j===0?`<b>${t.versions[j]}</b>${command(cmd)}`:`<details><summary>${t.versions[j]}</summary>${command(cmd)}</details>`)}</div>`)}
<h3>${t.check}</h3><p>${t.after}</p>${command('vaibe --version')}${command('vaibe --help')}
<details id="agent-setup"><summary>${t.setup}</summary>
<p>${t.setupText}</p>
${list(['codex','claude','codex claude'],(args,i)=>`<b>${t.profiles[i]}</b>${command('vaibe agent install '+args)}`)}
<p>${t.restart}</p>
<p>${cta(cli+'#optional-user-setup',t.setupGuide)}</p></details>
<div class="actions"><a class="more" href="#personal">${t.nav[1]} ↑</a><a class="more" href="#team">${t.nav[2]} ↑</a></div></div>
</section>
<section class="split" id="help"><h2>${t.help}</h2><div>${list(t.faq,([q,a])=>`<details><summary>${q}</summary><p>${txt(a)}</p></details>`)}</div></section>
</main>
<footer>${brand}<div>${list(links,(href,i)=>`<a href="${href}">${t.links[i]}</a>`)}</div></footer>
<script>
const root=document.documentElement
const one=s=>document.querySelector(s)
const all=s=>document.querySelectorAll(s)
const theme=one('.theme')
const dark=()=>getComputedStyle(root).colorScheme==='dark'
const updateTheme=()=>theme.setAttribute('aria-pressed',String(dark()))
updateTheme()
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',updateTheme)
theme.onclick=()=>{
  root.dataset.theme=dark()?'light':'dark'
  try{localStorage.setItem('theme',root.dataset.theme)}catch{}
  updateTheme()
}
const menu=one('.menu')
const showMenu=open=>{
  menu.setAttribute('aria-expanded',String(open))
  one('nav').classList.toggle('open',open)
}
menu.onclick=()=>showMenu(menu.getAttribute('aria-expanded')!=='true')
one('nav').onclick=()=>showMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&one('nav').classList.contains('open')){showMenu(false);menu.focus()}})
const updateLinks=()=>all('.languages a').forEach(a=>a.hash=location.hash)
updateLinks()
addEventListener('hashchange',updateLinks)
all('.tabs button').forEach(btn=>btn.onclick=()=>{
  all('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  all('.note').forEach(n=>n.hidden=n.id!==btn.getAttribute('aria-controls'))
})
one('.tabs [aria-pressed=true]').click()
all('.copy').forEach(btn=>{
  btn.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(btn.previousElementSibling.textContent)
      btn.textContent='${t.done}'
      clearTimeout(btn.timer)
      btn.timer=setTimeout(()=>btn.textContent='${t.copy}',1800)
    } catch { btn.parentNode.setAttribute('data-error','${t.error}') }
  }
})
</script>
</body></html>
`
  mkdirSync('docs'+path,{recursive:true})
  writeFileSync('docs'+path+'index.html',page)
}

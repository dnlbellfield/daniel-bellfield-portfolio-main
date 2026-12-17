// Run with node review/narratives.mjs from the repository root.
import {readFileSync, mkdtempSync, symlinkSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {tmpdir} from 'node:os'

const source = readFileSync('index.html','utf8')
const out = mkdtempSync(tmpdir() + '/portfolio-')
for (const dir of ['assets','images']) symlinkSync(resolve(dir), out+'/'+dir)
const versions = ['1 · Blended draft', '2 · Curiosity & craft']
let alternate = source
function replace(pattern,copy) {
  if (!pattern.test(alternate)) throw Error('Missing section '+pattern)
  alternate = alternate.replace(pattern,copy)
}
replace(/(<p class="hero-lede">).*?<\/p>/,'$1I build websites and emails at a fundraising agency. Away from work, a question like “How would that sound in Portuguese?” can turn into an app.</p>')
replace(/Agency &amp; independent work.*?<\/h2><p>.*?<\/p>/,'At work &amp; on my own</p><h2>What I do.</h2><p>I like figuring out how things work, especially when I can make them easier for someone else to use. Sometimes that means a clearer donation page. Sometimes it means building a tool from scratch.</p>')
const topics = [
  ['Agency work','Since 2022, I’ve worked with designers and campaign managers to turn fundraising ideas into emails and web pages, from the first layout through launch.'],
  ['Web development','I build pages that adapt to different screens and maintain existing sites. On my freelance site, I designed the path from browsing examples to sending a project brief.'],
  ['Email development','I build HTML templates for repeat campaigns, personalize content in Salesforce Marketing Cloud and test what lands in Outlook and Gmail.'],
  ['App development','My own projects give me room to learn. Building a language app meant figuring out how to turn a handful of words into a sentence you can hear.'],
  ['Internal tools','I pay attention to the little tasks that come up on every project. One of those tasks, creating QR codes, led to a tool that replaced a paid service for my team.']
]
let i=0
replace(/(<article class="workflow-step reveal"><span>..<\/span><div>).*?(?=<\/div>)/gs,(_,start)=>{
  const [title,body]=topics[i++]
  return start+'<h3>'+title+'</h3><p>'+body+'</p>'
})
if(i!==topics.length) throw Error('Check topic count')
replace(/(<div class="work-heading reveal">[\s\S]*?<p>).*?<\/p>/,'$1A way to practice Portuguese, a simpler way to start a project and a shortcut for my team.</p>')
replace(/(<div class="projects">\s*)(<article[\s\S]*?<\/article>\s*<article[\s\S]*?<\/article>)(\s*)(<article[\s\S]*?<\/article>)/,'$1$4$3$2')
replace(/<h2>A little <span>about me\.<\/span><\/h2>/,'<h2>Let me <span>try something.</span></h2>')
replace(/(<div class="about-stories reveal">)\s*(?:<p>.*?<\/p>\s*){3}/,`$1
          <p>I can spend a whole evening figuring out one small part of an idea.</p>
          <p>I started learning Brazilian Portuguese to talk with someone I love. I’d write down sentences I wanted to say, then wonder how they’d sound out loud. That was the part I wanted to build first.</p>
          <p>I like bringing that same energy to a team. Give me a rough idea and a little time to try it out. Once we have something we can both use, the conversation gets a lot more interesting.</p>
          `)
replace(/<h2>What are you building.*?\n *<p>.*?<\/p>/,`<h2>What would you like to try?</h2>
        <p>I’m open to developer roles, freelance projects and collaborations. A few lines about your idea are enough to get us started.</p>`)
writeFileSync(out+'/0.html',source)
writeFileSync(out+'/1.html',alternate)
writeFileSync(out+'/index.html',`<!doctype html>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Daniel Bellfield · Compare portfolio drafts</title>
<style>
body{margin:0;background:#10213f;display:flex;flex-direction:column;height:100dvh}
nav{display:flex;flex-wrap:wrap;gap:6px;padding:10px;justify-content:center}
button,select{font:600 14px system-ui;border:0;background:#23395f;color:white;border-radius:7px;padding:9px;cursor:pointer}
button[aria-pressed=true]{background:#bdf6df;color:#10213f}
iframe{border:none;flex:1;width:100%;background:white}
@media(max-width:650px){button{font-size:12px;flex:1;padding:5px}}
</style>
<nav>${versions.map(v=>'<button>'+v+'</button>').join('')}
<select aria-label="Compare section"><option value="home">Intro</option><option value="services">What I do</option><option value="work">Projects</option><option value="about">About</option><option value="contact">Contact</option></select></nav>
<iframe title="Portfolio draft"></iframe>
<script>
const frame=document.querySelector('iframe'), sections=document.querySelector('select'), buttons=[...document.querySelectorAll('button')]
function show(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 frame.src=i+'.html#'+sections.value
}
buttons.forEach((b,i)=>b.onclick=()=>show(i))
sections.onchange=()=>frame.contentWindow.location.hash=sections.value
frame.onload=()=>{
 const w=frame.contentWindow
 w.addEventListener('scroll',()=>{
 const current=[...sections.options].filter(o=>w.document.getElementById(o.value).getBoundingClientRect().top<=w.innerHeight*.35).pop()
 sections.value=w.scrollY+w.innerHeight>=w.document.documentElement.scrollHeight-2?'contact':current?.value||'home'
 })
}
show(0)
</script>`)
console.log(out)

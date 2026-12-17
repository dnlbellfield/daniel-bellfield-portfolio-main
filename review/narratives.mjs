// Run with node review/narratives.mjs from the repository root.
import {readFileSync, mkdtempSync, symlinkSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {tmpdir} from 'node:os'

const versions = [
{
  name: 'A · Agency specialist',
  hero: 'I build the emails and landing pages behind fundraising campaigns. Since 2022, I’ve worked alongside designers and campaign managers to get them ready for launch.',
  intro: 'A donor opens an email on their phone and taps “Donate.” Here’s what I work on to make that trip from inbox to donation form go smoothly.',
  steps: [
    ['Build the email', 'I turn a designer’s layout into an HTML email that’s easy to read on a phone and holds up in Outlook and Gmail.'],
    ['Personalize the message', 'I write the rules that decide which content a reader sees, including how to greet someone when we don’t have a first name.'],
    ['Build the landing page', 'I carry the design through to the donation page and adapt the layout so the form is easy to use on a small screen.'],
    ['Test the whole trip', 'I check the different versions of the email, follow the links and test the landing page across browsers.'],
    ['Prepare for the next campaign', 'I build reusable templates so the team can change the message and keep the layout we’ve already tested.']
  ],
  projects: 'Campaigns are my day job. These projects show what I build for clients, for my team and for myself.',
  cards: [
    'I built Email Clarity so a small business owner could show me where customers get stuck, even if they don’t know which service to ask for.',
    'Our production team relied on a paid service that capped QR codes. I built a replacement we could use as often as we needed.',
    'I built Fala! to practice Brazilian Portuguese. I can put a sentence together, hear it spoken and review the words I missed.'
  ],
  about: ['I studied digital media arts before I became a developer.', 'I still enjoy the part of a project where a designer and I sit down with a layout and work out what someone should see first on a phone.', 'That interest in how people use a design follows me home. I started learning Portuguese for someone I love, and the question that led to Fala! was simple. How could I hear the sentences I was writing?'],
  contact: 'Tell me about your next campaign.',
  invitation: 'I’m open to development roles and freelance work. Send me a design, a brief or a few lines about what you need.'
},
{
  name: 'B · Developer across projects',
  hero: 'I build fundraising emails and websites at an agency. I also take projects from an idea to a working app, like the one I made to practice Portuguese.',
  intro: 'Since 2022, I’ve worked with designers and campaign managers on fundraising campaigns. My part is turning a design into something people can read, click and use.',
  steps: [
    ['Web development', 'I build responsive landing pages and donation forms. On existing sites, I update templates and fix layout issues across browsers.'],
    ['Email development', 'I code reusable HTML templates that let the team change the message without rebuilding the email for every campaign.'],
    ['Personalization', 'I support campaigns in Salesforce Marketing Cloud. I write template logic that uses subscriber details to change what appears in an email.'],
    ['Testing and debugging', 'I compare emails in Outlook and Gmail, check links and test what readers see when a detail like their first name is missing.'],
    ['Internal tools', 'When a task keeps coming up, I look for a way to simplify it. That’s how I ended up building a QR code generator for our team.']
  ],
  projects: 'On these projects I also decided what to build, how it should work and what to leave out.',
  cards: [
    'I designed and built my freelance site around the first conversation with a client. Visitors can explore examples and send me a project brief.',
    'My team needed one feature from a paid service. I built a tool that turns a link into a QR code, so we could drop the subscription and its usage limits.',
    'I wanted to hear my own sentences in Brazilian Portuguese. I connected a sentence builder to speech playback and added flashcards for vocabulary practice.'
  ],
  about: ['I like to start with a question I can test.', 'Can someone fill out this form on their phone? Does the email still make sense if the greeting changes? I like working through details like these with the people who designed the page or wrote the copy.', 'Fala! started with a question of my own. I was learning Portuguese to speak with someone I love. I could write down what I wanted to say, but how would it sound out loud?'],
  contact: 'What are you building?',
  invitation: 'I’m open to developer roles, freelance projects and collaborations. Tell me who it’s for and what you’d like them to be able to do.'
},
{
  name: 'C · Tools and teamwork',
  hero: 'I help fundraising teams launch campaigns. I build the pages and emails people see, and the templates and tools my teammates use behind the scenes.',
  intro: 'At the agency where I’ve worked since 2022, the message changes from campaign to campaign. A lot of the work repeats. That’s where I can save the team time.',
  steps: [
    ['Find what repeats', 'I ask teammates to walk me through a familiar task. Seeing how they do it helps me spot what a template or a small tool could handle.'],
    ['Make layouts reusable', 'I turn designs into HTML email templates and maintain landing pages so we can update copy and images without starting over.'],
    ['Handle the variations', 'I use subscriber data to personalize a message and build in a fallback for readers whose details are missing.'],
    ['Check the changes', 'A longer headline can push a button down the page. I check the new copy on smaller screens and test emails in Outlook and Gmail.'],
    ['Improve the next version', 'I use engagement data to help decide which parts of a template to revisit, from the order of the content to the way we personalize it.']
  ],
  projects: 'Three tasks I wanted to make easier, starting with a tool my team needed.',
  cards: [
    'Describing a website problem is often easier than naming the fix. I built my freelance site so visitors can start with a task and find examples that fit.',
    'We needed to turn campaign links into QR codes without counting how many we had left. My generator replaced the paid service and removed the cap.',
    'Looking up words one at a time wasn’t telling me how a sentence sounded. I built a practice app that lets me assemble a phrase, listen and try again.'
  ],
  about: ['I like watching someone use what I’ve built.', 'A pause over a form field or a teammate explaining the same step twice gives me a specific place to start improving the design.', 'Sometimes I’m the one getting stuck. I started learning Brazilian Portuguese to speak with someone I love. Building Fala! gave me a way to practice the conversations I actually wanted to have.'],
  contact: 'What keeps slowing you down?',
  invitation: 'I’m open to developer roles and freelance projects. Tell me about a task your team keeps repeating or a campaign you’re getting ready to launch.'
}
]

const source = readFileSync('index.html','utf8')
const out = mkdtempSync(tmpdir() + '/portfolio-')
for (const dir of ['assets','images']) symlinkSync(resolve(dir), out+'/'+dir)
const groups = [
  ['Front end','HTML','CSS','JavaScript','Tailwind CSS'],
  ['Agency email work','HTML email','Salesforce Marketing Cloud','Personalization','Email testing'],
  ['Broader development skills','PHP','Laravel','Node.js','SQL','REST APIs','Git'],
  ['Measurement','Google Analytics']
]

function render(v,index) {
  let step = 0, card = 0, paragraph = 0
  let html = source
    .replace(/(<p class="hero-lede">).*?<\/p>/, '$1'+v.hero+'</p>')
    .replace('Agency work','My agency role')
    .replace(/(<h2>What I do\.<\/h2><p>).*?<\/p>/,'$1'+v.intro+'</p>')
    .replaceAll('Skills &amp; tools','Across my work')
    .replace(/( *<div class="skill-group">.*\n)+/,groups.map(([title,...skills])=>
      '            <div class="skill-group"><h4>'+title+'</h4><ul class="skill-tags">'+skills.map(s=>'<li>'+s+'</li>').join('')+'</ul></div>\n').join(''))
    .replace(/(<article class="workflow-step reveal"><span>..<\/span><div>).*?(?=<\/div>)/g,(_,start)=>{
      const [title,body] = v.steps[step++]
      return start+'<h3>'+title+'</h3><p>'+body+'</p>'
    })
    .replace(/(<div class="work-heading reveal">.*?<p>).*?<\/p>/,'$1'+v.projects+'</p>')
    .replace(/(<div class="project-copy">[\s\S]*?<\/h3>\s*<p>).*?<\/p>/g,(_,start)=>start+v.cards[card++]+'</p>')
    .replaceAll('EmailClarity','Email Clarity')
    .replace('Google Cloud voices · Interactive lessons','Speech playback · Interactive lessons')
    .replace('with Google Cloud voices','with audio playback')
    .replace(/<div class="about-stories reveal">\s*(?:<p>.*?<\/p>\s*){3}/, block=>block.replace(/<p>.*?<\/p>/g,()=>'<p>'+v.about[paragraph++]+'</p>'))
    .replace('class="contact section"', 'class="contact section" id="contact"')
    .replace(/<h2>Let’s build.*?\n *<p>.*?<\/p>/,'<h2>'+v.contact+'</h2>\n        <p>'+v.invitation+'</p>')
  if (index===2) html=html.replace(/(<div class="projects">\s*)(<article[\s\S]*?<\/article>)(\s*)(<article[\s\S]*?<\/article>)/,'$1$4$3$2')
  if(step!==5 || card!==3 || paragraph!==3 || ![v.hero,v.intro,v.projects,v.contact].every(t=>html.includes(t))) throw Error('Check portfolio markup')
  return html
}
versions.forEach((v,i)=>writeFileSync(out+'/'+i+'.html',render(v,i)))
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
<nav>${versions.map(v=>'<button>'+v.name+'</button>').join('')}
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

import React,{useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/manrope'
import {ArrowUpRight,ArrowDown,MessageCircle,Workflow,PanelsTopLeft,Server,Database,ShoppingBag,Cloud,Bot,Mail,X,Menu,Globe,ArrowUp,Copy,Check,Plus} from 'lucide-react'
import portrait from './portrait.png'
import './portfolio.css'

const email='khanzar996@gmail.com'
const linkedin='https://www.linkedin.com/in/zaryab-khan-64ba20251/'
const projects=[
 ['Communify','Shopify · AI · MCP','I built Communify’s Model Context Protocol (MCP) server so AI assistants can work directly with the Shopify app. Merchants can use AI to create offers for their stores, including product bundles and subscriptions.','https://apps.shopify.com/getcommunify'],
 ['KiOhana','Funeral planning · Online arrangements','Families can arrange immediate care or plan ahead. KiOhana guides them through sharing their preferences, choosing burial or cremation services and personalizing a memorial.','https://kiohana.com/'],
 ['Real Estate Lead & Webinar Automation','Next.js · Laravel · Meta API','I built a platform that connects real estate advertising to webinar registration and follow-up. Leads from Meta ads flow into GoHighLevel, where teams can manage campaigns and nurture prospects.','I integrated Zoom for scheduling and participant management, then used Green-API to automate WhatsApp reminders, follow-ups and property promotions.'],
 ['Move Music','Vue.js · Laravel · Redis','I built a private workspace where administrators manage artists, singers, music catalogs and invoices.','I connected a private music API to keep the catalog in sync and added Redis caching to speed up repeated requests.'],
 ['Keys Online Portal','React · Laravel · Shopify','I built a storefront and reading portal for Keys to Your Relationships. Readers can buy a physical or digital copy through Shopify and manage their subscription online.','Shopify order and customer webhooks automate registration and access to the digital book. I integrated New Relic to monitor performance and track errors.']
]

const socials={
 LinkedIn:linkedin,
 Facebook:'https://www.facebook.com/profile.php?id=100006717945792',
 Instagram:'https://www.instagram.com/zaryab_khan_mussazai/'
}
const skills=[
 [Workflow,'AI & integrations','MCP server development, AI assistant integrations, APIs and webhooks'],
 [PanelsTopLeft,'Frontend','React, Next.js, Vue, Nuxt, JavaScript, CSS, Tailwind, Bootstrap, Polaris, jQuery'],
 [Server,'Backend','PHP, Laravel, NestJS, workflow automation and third-party integrations'],
 [Database,'Data & caching','MySQL, PostgreSQL, SQL Server, MongoDB, Redis'],
 [ShoppingBag,'Commerce & CMS','Shopify apps and themes, WordPress, Joomla, Klaviyo, Zoho'],
 [Cloud,'Infrastructure & tools','AWS, Docker, New Relic, Git, GitLab, GitBucket, Figma, Framer']
]
function Skills(){
 return <section className="wrap" id="skills"><h2>Skills<span>.</span></h2>
 <div className="expertise">{skills.map(([Icon,title,description])=>
 <div key={title}><Icon size={28} strokeWidth={1.5}/><h4>{title}</h4><p>{description}</p></div>
 )}</div></section>
}
function Connection(){
 return <div className="connection">
 <div><Bot/>AI assistant</div><i/><div><Workflow/>MCP server</div><i/><div><ShoppingBag/>Communify</div>
 </div>
}
function Socials(){
 return <div className="links">{Object.entries(socials).map(([name,url])=>url&&<a key={name} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={15}/></a>)}</div>
}
function Clock(){
 const [now,set]=useState(new Date())
 React.useEffect(()=>{const id=setInterval(()=>set(new Date()),10000);return ()=>clearInterval(id)},[])
 return <small><Globe size={16}/> Karachi, PK &nbsp; / &nbsp; {now.toLocaleTimeString('en-US',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'})}</small>
}
function Cover({i:index}){
 if(index===0)return <Connection/>
 if(index===1)return <div aria-hidden="true" className="cover care"><div className="bloom">{Array.from({length:8},(_,j)=><i key={j} style={{transform:'rotate('+j*45+'deg)'}}/>)}</div><strong>KiOhana</strong></div>
 const i=index-2
 return <div aria-hidden="true" className={'cover c'+i}>
 {i===0?<div className="tower"><i/><i/><i/></div>:i===1?<div className="vinyl"><b>move.</b></div>:<div className="book">Keys<em>to Your<br/>Relationships</em></div>}
 </div>
}
function Project({p,i}){
 return <article><Cover i={i}/><div><small>0{i+1} &nbsp; / &nbsp; {['Featured project','Family services','Real estate','Music management','Digital publishing'][i]}</small><h3>{p[0]}</h3><p>{p[2]}</p><b>{p[1]}</b>
 {p[3].startsWith('https://')?<a className="visit" href={p[3]} target="_blank" rel="noreferrer">{i===0?'View on Shopify':'Visit KiOhana'} <ArrowUpRight size={19}/></a>:<details><summary>Technical details <Plus size={18}/></summary><p>{p[3]}</p></details>}</div></article>
}
function Contact(){
 const [state,set]=useState('Copy email')
 async function copy(){
  try{await navigator.clipboard.writeText(email);set('Copied')}catch{set('Select the address to copy')}
  setTimeout(()=>set('Copy email'),2400)
 }
 return <footer id="contact"><div className="wrap"><small>Get in touch</small><h2>Let’s talk<span>.</span></h2><div className="email"><a href={'mailto:'+email}>{email}</a><button onClick={copy} aria-label={state}>{state==='Copied'?<Check/>:<Copy/>}</button><small aria-live="polite">{state!=='Copy email'&&state}</small></div><a className="phone" href="https://wa.me/923032563283" target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/>WhatsApp · 0303 2563283</a><div className="bar"><Socials/><a href="#home" aria-label="Back to top"><ArrowUp/></a></div></div></footer>
}
function App(){
 const [open,set]=useState(false)
 return <main id="home" onKeyDown={e=>{if(e.key==='Escape')set(false)}}>
 <div className="intro"><header className="wrap bar"><a href="#home" aria-label="Zaryab Khan home"><svg width="60" viewBox="0 0 70 38"><path fill="white" d="M5 3h32L15 28h15l-6 7H0L22 10H3ZM39 3h8l-3 13L59 3h11L50 20l11 15H51L43 23l-3 12h-8Z"/><circle cx="66" cy="32" r="3.5" fill="#5184ff"/></svg></a>
 <nav className={open?'open':''} onClick={()=>set(false)}>{['Work','Skills','Experience','About'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>
 <a className="btn" href="#contact" onClick={()=>set(false)}>Let’s talk <ArrowUpRight/></a><button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button></header>
 <div className="wrap hero"><div className="copy"><small className="role">Full-Stack Developer</small>
 <h1>Zaryab Khan<span>.</span></h1>
 <p>I build web applications from the database to the interface, using Laravel, React, and Vue. I also develop Shopify apps, automate workflows, and connect AI assistants to business tools through MCP.</p>
 <div className="actions"><a className="btn primary" href="#work">View work <ArrowDown/></a><a href={'mailto:'+email}><Mail size={19}/> Email me</a></div></div>
 <div className="portrait" style={{width:"90%",maxWidth:400,minWidth:0,aspectRatio:"1 / 1.07",overflow:"hidden"}}>
 <img src={portrait} alt="Zaryab Khan" fetchPriority="high" style={{display:"block",width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 6%"}}/>
 </div></div>
 <div className="wrap bar meta"><Socials/><Clock/></div></div>
 <section className="wrap" id="work"><h2>Selected work<span>.</span></h2><div className="showcase">{projects.map((p,i)=><Project key={i} p={p} i={i}/>)}</div></section>
 <Skills/>
 <section className="wrap split" id="experience"><h2>Experience<span>.</span></h2><div>
 {['QF Networks','Anomoz Softwares'].map((name,i)=><div className="group" key={name}><small>{i?'Aug 2023 – Oct 2026':'Feb 2025 – Present'}</small><h3><a href={i?'https://www.anomoz.com/':'https://qfnetwork.org/'}>{name}<ArrowUpRight/></a></h3><p>Full-Stack Developer · {i?'Remote':'On-site'}</p></div>)}</div></section>
 <section className="wrap split" id="about"><h2>About me<span>.</span></h2><div><p>I’m Zaryab, a developer based in Karachi, Pakistan. Over the past three years I’ve worked across React, Vue and Laravel. I especially enjoy the parts of a project where separate systems need to agree, like making sure a reader can open a book as soon as their Shopify order goes through.</p><p>I earned a three-year software engineering diploma at Aptech in 2025. I’m currently studying information technology at Virtual University.</p></div></section>
 <Contact/></main>
}
createRoot(document.getElementById('root')).render(<App/>)






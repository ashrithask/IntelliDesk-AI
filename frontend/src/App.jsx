import {useEffect,useMemo,useState} from 'react'
import {Activity,Bot,CheckCircle2,Clock3,Headphones,LayoutDashboard,ListTodo,Plus,RefreshCw,Search,Send,Sparkles,Ticket,Trash2,X,AlertCircle} from 'lucide-react'
import {getTickets,getStats,createTicket,updateTicket,deleteTicket,analyzeIssue,askAssistant} from './api'
const blank={title:'',description:'',requesterName:'',requesterEmail:'',category:'OTHER',priority:'MEDIUM',status:'OPEN',aiSuggestion:''}
function App(){
 const [tickets,setTickets]=useState([]),[stats,setStats]=useState({total:0,open:0,inProgress:0,resolved:0,highPriority:0}),[loading,setLoading]=useState(true),[error,setError]=useState('')
 const [search,setSearch]=useState(''),[filter,setFilter]=useState('ALL'),[modal,setModal]=useState(false),[editing,setEditing]=useState(null),[form,setForm]=useState(blank)
 const [busy,setBusy]=useState(false),[analyzing,setAnalyzing]=useState(false),[source,setSource]=useState(''),[toast,setToast]=useState('')
 const [chatOpen,setChatOpen]=useState(false),[question,setQuestion]=useState(''),[answer,setAnswer]=useState(''),[asking,setAsking]=useState(false)
 async function refresh(){try{setError('');const [t,s]=await Promise.all([getTickets(),getStats()]);setTickets(t);setStats(s)}catch{setError('Backend connection failed. Start Spring Boot and verify MySQL settings.')}finally{setLoading(false)}}
 useEffect(()=>{refresh()},[])
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),3000);return()=>clearTimeout(id)},[toast])
 const rows=useMemo(()=>tickets.filter(t=>(filter==='ALL'||t.status===filter)&&`${t.title} ${t.requesterName} ${t.category}`.toLowerCase().includes(search.toLowerCase())),[tickets,filter,search])
 function create(){setEditing(null);setForm(blank);setSource('');setModal(true)}
 function edit(t){setEditing(t.id);setForm({...t});setSource('');setModal(true)}
 async function analyze(){if(!form.title.trim()||!form.description.trim()){setToast('Enter an issue title and description first.');return}setAnalyzing(true);try{const r=await analyzeIssue({title:form.title,description:form.description});setForm(f=>({...f,category:r.category,priority:r.priority,aiSuggestion:r.suggestion}));setSource(r.source)}catch{setToast('AI analysis failed.')}finally{setAnalyzing(false)}}
 async function save(e){e.preventDefault();setBusy(true);try{if(editing)await updateTicket(editing,form);else await createTicket(form);setModal(false);setToast(editing?'Ticket updated':'Ticket created');await refresh()}catch(e){setToast(e.response?.data?.message||'Could not save ticket')}finally{setBusy(false)}}
 async function status(t,value){try{await updateTicket(t.id,{...t,status:value});await refresh()}catch{setToast('Status update failed')}}
 async function remove(t){if(!confirm(`Delete ticket #${t.id}?`))return;try{await deleteTicket(t.id);await refresh();setToast('Ticket deleted')}catch{setToast('Delete failed')}}
 async function ask(e){e.preventDefault();if(!question.trim())return;setAsking(true);setAnswer('');try{setAnswer((await askAssistant(question)).answer)}catch{setAnswer('Assistant unavailable. Check backend connection.')}finally{setAsking(false)}}
 const date=v=>v?new Date(v).toLocaleDateString():'—'
 return <div className="layout">
  <aside className="sidebar"><div className="brand"><span className="brandIcon"><Headphones/></span><span><b>IntelliDesk</b><small>AI SUPPORT CENTER</small></span></div><p className="navLabel">WORKSPACE</p><div className="nav active"><LayoutDashboard/>Overview</div><div className="nav" onClick={()=>document.getElementById('tickets').scrollIntoView({behavior:'smooth'})}><Ticket/>Support tickets</div><div className="nav" onClick={()=>setChatOpen(true)}><Bot/>AI assistant <em>AI</em></div><div className="sideBottom"><div className="help"><Sparkles/><b>Need a hand?</b><p>Ask the AI assistant for troubleshooting guidance.</p><button onClick={()=>setChatOpen(true)}>Ask assistant ↗</button></div><div className="profile"><span>IT</span><b>IT Workspace<small>Support team</small></b></div></div></aside>
  <main><header><span>Workspace　/　<b>Overview</b></span><div className="headerRight"><i/> System operational <button className="icon" onClick={refresh}><RefreshCw/></button><span className="userBadge">IT</span></div></header>
   <section className="welcome"><div><small className="kicker"><Sparkles/> YOUR IT COMMAND CENTER</small><h1>Good day, team <span>✦</span></h1><p>Here’s what’s happening across your support desk today.</p></div><button className="primary" onClick={create}><Plus/> Create ticket</button></section>
   {error&&<div className="error"><AlertCircle/>{error}</div>}
   <section className="stats">
    <Stat title="Total tickets" value={stats.total} note="All support requests" icon={<ListTodo/>} tone="blue"/>
    <Stat title="Open tickets" value={stats.open} note="Awaiting attention" icon={<Clock3/>} tone="amber"/>
    <Stat title="In progress" value={stats.inProgress} note="Currently being handled" icon={<Activity/>} tone="purple"/>
    <Stat title="Resolved" value={stats.resolved} note="Successfully completed" icon={<CheckCircle2/>} tone="green"/>
   </section>
   <section className="columns"><div className="panel tickets" id="tickets"><div className="panelHead"><div><h2>Support tickets</h2><p>Manage and track incoming IT requests.</p></div><span className="chip">{tickets.length} total</span></div>
    <div className="tools"><label className="search"><Search/><input placeholder="Search tickets..." value={search} onChange={e=>setSearch(e.target.value)}/></label><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">All status</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="RESOLVED">Resolved</option></select></div>
    <div className="tableWrap"><table><thead><tr><th>Ticket</th><th>Requester</th><th>Category</th><th>Priority</th><th>Status</th><th>Created</th><th/></tr></thead><tbody>
     {loading?<tr><td colSpan="7" className="empty">Loading…</td></tr>:rows.length===0?<tr><td colSpan="7" className="empty"><Ticket/><b>No tickets found</b><span>Create a ticket to get started.</span></td></tr>:rows.map(t=><tr key={t.id}><td><button className="ticketLink" onClick={()=>edit(t)}>#{t.id} {t.title}</button><small>{t.description.slice(0,48)}{t.description.length>48?'…':''}</small></td><td><b>{t.requesterName}</b><small>{t.requesterEmail}</small></td><td><span className="category">{t.category}</span></td><td><span className={`priority ${t.priority.toLowerCase()}`}>● {t.priority}</span></td><td><select className={`status ${t.status.toLowerCase()}`} value={t.status} onChange={e=>status(t,e.target.value)}><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="RESOLVED">Resolved</option></select></td><td>{date(t.createdAt)}</td><td><button className="delete" onClick={()=>remove(t)} title="Delete"><Trash2/></button></td></tr>)}
    </tbody></table></div><div className="tableFoot">Showing {rows.length} of {tickets.length} tickets <span>Refresh to sync latest data</span></div>
   </div>
   <aside className="right"><div className="aiCard"><div className="aiTop"><span><Bot/></span><small>INTELLIGENT SUPPORT</small></div><h2>Your AI support<br/>companion.</h2><p>Get instant troubleshooting guidance and smart issue analysis, powered by AI.</p><button onClick={()=>setChatOpen(true)}>Chat with assistant <Send/></button><div className="aiFoot">● Assistant ready <span>IntelliDesk AI</span></div></div>
    <div className="panel priorityCard"><h3>Priority watch</h3><p>Tickets needing attention</p><strong>{stats.highPriority} <small>high priority</small></strong><div className="bar"><i style={{width:`${stats.total?Math.min(100,stats.highPriority/stats.total*100):0}%`}}/></div><p>Review high-priority requests and follow up with the requester.</p></div>
    <div className="tip"><Sparkles/><span><b>Support tip</b><small>Clear issue descriptions help the assistant suggest more relevant troubleshooting steps.</small></span></div>
   </aside></section><footer>© 2026 IntelliDesk AI <span>Built for smarter IT support</span></footer>
  </main>
  {modal&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}><form className="modal" onSubmit={save}><div className="modalHead"><div><small>SUPPORT REQUEST</small><h2>{editing?`Edit ticket #${editing}`:'Create a ticket'}</h2></div><button type="button" className="icon" onClick={()=>setModal(false)}><X/></button></div>
   <label>Issue title<input required maxLength="140" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Unable to connect to office Wi-Fi"/></label>
   <label>Description<textarea required maxLength="3000" rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the issue and any error messages..."/></label>
   <div className="formrow"><label>Your name<input required value={form.requesterName} onChange={e=>setForm({...form,requesterName:e.target.value})}/></label><label>Email address<input required type="email" value={form.requesterEmail} onChange={e=>setForm({...form,requesterEmail:e.target.value})}/></label></div>
   <div className="analyzeRow"><button type="button" className="aiButton" disabled={analyzing} onClick={analyze}><Sparkles/>{analyzing?'Analyzing…':'Analyze with AI'}</button>{source&&<small>Source: {source}</small>}</div>
   {form.aiSuggestion&&<div className="suggestion"><b><Bot/> AI troubleshooting suggestion</b><p>{form.aiSuggestion}</p></div>}
   <div className="formrow three"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['NETWORK','HARDWARE','SOFTWARE','ACCESS','EMAIL','OTHER'].map(x=><option key={x}>{x}</option>)}</select></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{['LOW','MEDIUM','HIGH'].map(x=><option key={x}>{x}</option>)}</select></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['OPEN','IN_PROGRESS','RESOLVED'].map(x=><option key={x}>{x}</option>)}</select></label></div>
   <div className="actions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button className="primary" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Create ticket'}</button></div>
  </form></div>}
  {chatOpen&&<div className="drawer"><div className="drawerHead"><span><Bot/></span><div><b>IntelliDesk AI</b><small>● Ready to help</small></div><button className="icon" onClick={()=>setChatOpen(false)}><X/></button></div><div className="chat"><div className="bubble"><b>Hello! I'm your IT support assistant.</b><p>Describe a technical issue and I'll suggest troubleshooting steps.</p></div>{answer&&<div className="bubble response"><b>Suggested steps</b><p>{answer}</p></div>}{asking&&<p>Thinking through your issue…</p>}</div><form className="chatForm" onSubmit={ask}><textarea rows="3" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Describe your IT issue…"/><button disabled={asking||!question.trim()}><Send/></button><small>Never share passwords, OTPs or confidential information.</small></form></div>}
  {toast&&<div className="toast"><CheckCircle2/>{toast}</div>}
 </div>
}
function Stat({title,value,note,icon,tone}){return <div className="stat"><span className={`statIcon ${tone}`}>{icon}</span><small>{title}</small><strong>{value}</strong><p>{note}</p></div>}
export default App

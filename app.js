const {createElement:h,useState,useEffect} = React
const fields = {name:'Full name',rollNo:'Roll number',branch:'Branch',age:'Age',marks:'Marks out of 100'}
function Directory(){
  const [rows,setRows] = useState([])
  const [draft,setDraft] = useState({})
  const [query,search] = useState('')
  const [error,report] = useState('')
  const [busy,setBusy] = useState(true)
  async function request(method='GET',id='',data){
    setBusy(true)
    report('')
    try {
      const response = await fetch('/students'+(id ? '/'+id : ''),{
        method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
      })
      const result = response.status===204 ? null : await response.json()
      if (!response.ok) throw Error(result.error)
      if (method==='GET') setRows(result)
      else {
        setRows(old => [...old.filter(r=>r._id!==id),...(result?[result]:[])].sort((a,b)=>a.rollNo-b.rollNo))
        if(method!=='DELETE'||draft._id===id) setDraft({})
      }
    } catch(e){report(e.message)}
    finally{setBusy(false)}
  }
  useEffect(()=>{request()},[])
  function submit(e){
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    for(const key of ['rollNo','marks','age']) data[key]=Number(data[key])
    request(draft._id?'PUT':'POST',draft._id,data)
  }
  const visible = rows.filter(r=>[r.name,r.branch,r.rollNo].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const average = rows.length ? (rows.reduce((s,r)=>s+r.marks,0)/rows.length).toFixed(1) : '—'
  const button = (text,onClick)=>h('button',{type:'button',onClick,disabled:busy},text)
  return h(React.Fragment,null,
    h('header',null,h('small',null,'CAMPUSROLL / ACADEMICS'),h('h1',null,'Student directory'),
      rows.length+' students   •   Average marks '+average+'   •   '+new Set(rows.map(r=>r.branch)).size+' branches'),
    error && h('div',{role:'alert'},error,button('Refresh',()=>request())),
    h('main',null,
      h('form',{onSubmit:submit},h('h2',null,draft._id?'Edit student':'New student'),
        ...Object.entries(fields).map(([name,label])=>h('label',{key:name},label,
          h('input',{name,required:true,maxLength:80,type:['branch','name'].includes(name)?'text':'number',
            min:name==='marks'?0:1,max:{age:120,marks:100}[name],step:name==='marks'?'any':1,
            value:draft[name]??'',onChange:e=>setDraft({...draft,[name]:e.target.value})}))),
        h('button',{disabled:busy},draft._id?'Save changes':'Add student'),button('Clear',()=>setDraft({}))),
      h('section',null,h('h2',null,'Class list'),
        h('input',{type:'search',placeholder:'Search name, branch or roll number','aria-label':'Search students',value:query,onChange:e=>search(e.target.value)}),
        busy?'Loading…':!visible.length?(query?'No matches':'Add your first student.'):null,
        ...visible.map(r=>h('article',{key:r._id},
          h('div',null,h('strong',null,r.name),h('p',null,'#'+r.rollNo+' · '+r.branch+' · Age '+r.age)),
          h('b',null,r.marks+'/100'),button('Edit',()=>{setDraft(r);window.scrollTo(0,0)}),
          button('Delete',()=>{if(confirm('Delete '+r.name+'?')) request('DELETE',r._id)}))))))
}
ReactDOM.createRoot(document.getElementById('root')).render(h(Directory))

import type { ServerComponentProps } from 'payload'
export default async function EditorialDashboard({payload,user}: ServerComponentProps) {
  if (!user) return null
  const counts = await Promise.all([
    payload.count({collection:'articles',where:{_status:{equals:'published'}},user,overrideAccess:false}),
    payload.count({collection:'articles',where:{_status:{equals:'draft'}},user,overrideAccess:false}),
    payload.count({collection:'media',user,overrideAccess:false}),
    payload.count({collection:'eras',where:{approved:{equals:false}},user,overrideAccess:false}),
  ])
  const labels = ['Published articles','Draft articles','Media assets','Provisional eras']
  return <section style={{marginBottom:32}}><h1>Collect Again</h1><p>Editorial administration</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:12}}>{counts.map((count,i)=><div key={labels[i]} style={{border:'1px solid var(--theme-elevation-200)',borderRadius:6,padding:16}}><div>{labels[i]}</div><strong style={{fontSize:28}}>{count.totalDocs}</strong></div>)}</div></section>
}

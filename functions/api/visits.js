// Visitor counts (today, this month, all time). Needs a D1 database bound as DB. Stores no personal data.
export async function onRequest({env,request}){
 if(!env.DB)return new Response('{}',{status:503});
 const day=new Date(Date.now()+36e5).toISOString().slice(0,10); // Nigeria time
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS visits(day TEXT PRIMARY KEY,n INTEGER NOT NULL)').run();
 if(request.method==='POST')await env.DB.prepare('INSERT INTO visits VALUES(?1,1) ON CONFLICT(day) DO UPDATE SET n=n+1').bind(day).run();
 const r=await env.DB.prepare('SELECT COALESCE(SUM(CASE WHEN day=?1 THEN n END),0) today,COALESCE(SUM(CASE WHEN substr(day,1,7)=?2 THEN n END),0) month,COALESCE(SUM(n),0) total FROM visits').bind(day,day.slice(0,7)).first();
 return Response.json(r,{headers:{'cache-control':'no-store'}});
}

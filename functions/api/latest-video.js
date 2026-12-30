// Finds the newest upload on the Diocese's YouTube channel. No API key needed.
const CHANNEL='UCBESWaWWlkA4bL2iKJxfdVA';
export async function onRequest(){
 let out={list:'UU'+CHANNEL.slice(2)}; // fallback: the channel's uploads list
 let age=60;
 try{
  const f=await fetch('https://www.youtube.com/feeds/videos.xml?channel_id='+CHANNEL,{headers:{'user-agent':'Mozilla/5.0'}});
  const v=f.ok&&(await f.text()).match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/);
  if(v){out={id:v[1]};age=900}
 }catch(e){}
 return Response.json(out,{headers:{'cache-control':'public, max-age='+age}});
}

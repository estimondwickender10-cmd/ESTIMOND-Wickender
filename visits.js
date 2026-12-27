(()=>{
const c=window.SUPABASE_CONFIG;if(!c)return;
let id;
try{id=sessionStorage.getItem('vsid')}catch(e){}
if(!id){id=crypto.randomUUID();try{sessionStorage.setItem('vsid',id)}catch(e){}}
let last=0;
const ping=()=>{
  if(document.visibilityState!=='visible'||Date.now()-last<5000)return;
  last=Date.now();
  fetch(c.url+'/rest/v1/rpc/touch_session',{method:'POST',keepalive:true,
    headers:{apikey:c.key,'Content-Type':'application/json'},
    body:JSON.stringify({p_id:id})}).catch(()=>{});
};
ping();setInterval(ping,30000);
document.addEventListener('visibilitychange',ping);
})();

const $=s=>document.querySelector(s),db=supabase.createClient(CFG.url,CFG.key);
const E={'Calm':['😊','#7bd88f'],'A little upset':['😐','#d4e157'],'Upset':['😕','#ffca28'],'Angry':['😠','#ff8a50'],'Very angry':['😤','#e53935']};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
async function load(){const {data,error}=await db.from('responses').select('*').order('created_at',{ascending:false});
 const l=$('#list');l.replaceChildren();if(error){l.append(el('p','err','Not authorized or failed to load.'));return}
 if(!data.length)l.append(el('p','','No responses yet.'));
 data.forEach((r,i)=>{const c=el('div','pr');const [em,col]=E[r.mood]||['',''];
  c.append(el('div','sm',i?'Previous response':'Latest response'),el('div','big',`Anger Level: ${r.anger_level}/100 ${em}`));
  const b=el('div','bar'),f=el('i');f.style.width=r.anger_level+'%';f.style.background=col;b.append(f);c.append(b);
  [['What upset her',r.upset],['What I did wrong',r.wrong],['What I should improve',r.improve],['Additional message',r.extra]].forEach(([k,v])=>{c.append(el('b','',k+':'));c.append(el('p','prev',v||'—'))});
  c.append(el('p','',`Space requested: ${r.space_requested?'Yes':'No'}`),el('p','sm','Date and time: '+new Date(r.created_at).toLocaleString()));l.append(c)})}
async function gate(){const {data}=await db.auth.getSession();const on=!!data.session;$('#login').classList.toggle('on',!on);$('#dash').classList.toggle('on',on);if(on)load()}
$('#in').onclick=async()=>{const {error}=await db.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});if(error)$('#err').textContent='Login failed.';else{$('#pw').value='';gate()}};
$('#out').onclick=async()=>{await db.auth.signOut();gate()};$('#ref').onclick=load;gate();

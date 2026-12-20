const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const db=supabase.createClient(CFG.url,CFG.key);let cur=0;
function show(n){cur=n;$$('.screen').forEach((e,i)=>e.classList.toggle('on',i===n));scrollTo(0,0);if(n===4)preview();if(n===7)sky()}
$$('[data-next]').forEach(b=>b.onclick=()=>show(cur+1));$$('[data-back]').forEach(b=>b.onclick=()=>show(3));
$('#open').onclick=()=>{$('#env').classList.add('open');setTimeout(()=>show(1),1900)};
const M=[[20,'😊','Calm','#7bd88f'],[40,'😐','A little upset','#d4e157'],[60,'😕','Upset','#ffca28'],[80,'😠','Angry','#ff8a50'],[100,'😤','Very angry','#e53935']];
const mood=v=>M.find(m=>v<=m[0]);
function meter(){const v=+$('#rng').value,m=mood(v);$('#lvl').textContent=`Your Anger Level: ${v}/100`;$('#emo').textContent=m[1];$('#mood').textContent=m[2];const r=$('#rng');r.style.setProperty('--p',v+'%');r.style.setProperty('--c',m[3])}
$('#rng').oninput=meter;meter();
['upset','wrong','improve','extra'].forEach(id=>{const t=$('#'+id),c=t.parentNode.querySelector('.cnt'),u=()=>c.textContent=`${t.value.length}/1000`;t.oninput=()=>{u();chk()};u()});
function chk(){const ok=['upset','wrong','improve'].every(i=>$('#'+i).value.trim());$('#rev').disabled=!ok;$('#hint').style.visibility=ok?'hidden':'visible'}chk();
const data=()=>({anger_level:+$('#rng').value,mood:mood(+$('#rng').value)[2],upset:$('#upset').value.trim(),wrong:$('#wrong').value.trim(),improve:$('#improve').value.trim(),extra:$('#extra').value.trim(),space_requested:$('#space').checked});
function preview(){const d=data();$('#prev').textContent=`Anger level: ${d.anger_level}/100 (${d.mood})\n\nWhat upset you: ${d.upset||'—'}\nWhat I did wrong: ${d.wrong||'—'}\nWhat I can improve: ${d.improve||'—'}\nAnything else: ${d.extra||'—'}\nSpace requested: ${d.space_requested?'Yes':'No'}`}
$('#send').onclick=async()=>{const b=$('#send');b.disabled=true;$('#err').textContent='';
 const {error}=await db.from('responses').insert(data());
 if(error){console.error(error);$('#err').textContent='Could not send. Please try again in a bit. 🥺 ('+(error.message||error.code||'error')+')';b.disabled=false;return}
 show(5)};
const FM=["I'm sorry for overthinking. 🤍","Your feelings matter to me. 💛","I'll listen before assuming. 🌻","Thank you for being my friend. 🫶🏻","Madam ji, take your time. 🌼"];
function flower(){let p='';for(let i=0;i<16;i++){const a=i*22.5;p+=`<ellipse cx="0" cy="-20" rx="6.5" ry="15" fill="${i%2?'#FFC21A':'#FFD76A'}" transform="rotate(${a})"/>`}
let d='';for(let i=0;i<26;i++){const a=i*2.4,r=2+Math.sqrt(i)*2.3;d+=`<circle cx="${(r*Math.cos(a)).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="1.3" fill="#3d2314"/>`}
return `<svg viewBox="-40 -52 80 150"><path d="M0 0C-3 30 3 60 0 96" stroke="#5b9a4a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 62C-22 52 -28 66 -26 72C-12 76 -4 70 0 62Z" fill="#6fb35a"/><path d="M0 48C20 38 28 50 26 58C12 62 4 56 0 48Z" fill="#6fb35a"/><g class="pet">${p}</g><circle r="13" fill="#6b3f2a"/>${d}</svg>`}
FM.forEach((t,i)=>{const s=document.createElement('div');s.className='fw';s.innerHTML=flower();s.onclick=()=>{s.classList.add('bloom');const m=$('#msg');m.textContent=t;m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop')};$('#fl').append(s)});
function sky(){if($('.float'))return;for(let i=0;i<14;i++){const e=document.createElement('div');e.className='float';e.textContent=i%3?'🌻':'✨';e.style.left=Math.random()*95+'%';e.style.animationDuration=10+Math.random()*10+'s';e.style.animationDelay=-Math.random()*10+'s';document.body.append(e)}}
sky();
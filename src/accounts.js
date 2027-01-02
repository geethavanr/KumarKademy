/* ---- accounts (Supabase). Off until the three public values below are filled in; see docs/ACCOUNTS.md.
   Only public keys go here. Who may see what is enforced by the database rules in supabase/schema.sql. ---- */
const ACCOUNTS={url:'',key:'',captcha:''};
const accountsOn=()=>!!(ACCOUNTS.url&&ACCOUNTS.key);
/* a fingerprint makes the browser refuse the file if it is ever changed on the way */
const script_=(src,print)=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');if(print){s.integrity=print;s.crossOrigin='anonymous'}s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
let cloud=null;
async function connect(){
  if(!cloud){if(!window.supabase)await script_('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js','sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p');cloud=window.supabase.createClient(ACCOUNTS.url,ACCOUNTS.key)}
  return cloud;
}
/* what travels with a child: their learning, never the grown-up's settings */
const SAVED=['kk','kk-done','kk-crew','kk-purse','kk-log','kk-seen','kk-grade','kk-pal','kk-battle','kk-strip','kk-track'];
const snapshot=()=>Object.fromEntries(SAVED.map(k=>[k,localStorage.getItem(k)]).filter(e=>e[1]!==null));
const childNow=()=>{try{return localStorage.getItem('kk-child')}catch(e){return null}};
let saveTimer=0;
function saveSoon(){
  if(!accountsOn()||!childNow())return;clearTimeout(saveTimer);
  saveTimer=setTimeout(async()=>{try{const db=await connect();await db.from('children').update({progress:snapshot(),grade:gradeNow(),updated_at:new Date().toISOString()}).eq('id',childNow())}catch(e){}},1500);
}
addEventListener('hashchange',saveSoon);addEventListener('pagehide',saveSoon);
async function classRules(id){
  try{const db=await connect(),{data,error}=await db.rpc('my_games',{child:id});if(error)return;data?localStorage.setItem('kk-allowed',JSON.stringify(data)):localStorage.removeItem('kk-allowed')}catch(e){}
}
if(accountsOn()&&childNow())classRules(childNow());
/* saved progress comes from the database, where a signed-in student can write anything: swap the characters that could turn into page code for look-alikes */
const lookAlike=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›').replace(/"/g,'”'):Array.isArray(v)?v.map(lookAlike):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[lookAlike(k),lookAlike(x)])):v;
const cleanSaved=text=>{try{return JSON.stringify(lookAlike(JSON.parse(text)))}catch(e){return lookAlike(String(text))}};
async function useChild(c){
  localStorage.removeItem('kk-allowed');await classRules(c.id);
  SAVED.forEach(k=>localStorage.removeItem(k));Object.entries(c.progress||{}).forEach(([k,v])=>{if(SAVED.includes(k))localStorage.setItem(k,cleanSaved(v))});
  localStorage.setItem('kk-grade',c.grade);localStorage.setItem('kk-child',c.id);location.hash='home';location.reload();
}
/* a pupil's progress in a few plain words, for teachers and parents */
function summary(c){
  const read=k=>{try{return JSON.parse((c.progress||{})[k]||'{}')}catch(e){return {}}};
  const tries=Object.entries(read('kk')).map(([id,v])=>{const [u,i]=id.split('-').map(Number);return units[u]&&units[u][1][i]?{name:units[u][1][i][0],right:v[0],total:v[1]}:null}).filter(x=>x&&x.total);
  const right=tries.reduce((a,x)=>a+x.right,0),total=tries.reduce((a,x)=>a+x.total,0);
  const help=tries.filter(x=>x.total>=3&&x.right/x.total<.6).sort((a,b)=>a.right/a.total-b.right/b.total).slice(0,3).map(x=>x.name);
  return {lessons:Object.keys(read('kk-done')).length,score:total?Math.round(100*right/total)+'% right':'not started',help:help.join(', ')||(total?'nothing right now':'—')};
}
const report_=c=>{const r=summary(c);return `<p><b>${esc(c.nickname)}</b> · grade ${c.grade}<br>${r.lessons} lessons finished · ${r.score}<br>Needs practice: ${esc(r.help)}</p>`};
function accountPage(){
  el('<h1>Log in</h1>');const box=el('<section class="card acct"><p>Loading…</p></section>'),here=location.hash;
  const say=m=>{const p=box.querySelector('[aria-live]');if(p)p.textContent=m};
  const show=async()=>{
    const db=await connect(),{data:{session}}=await db.auth.getSession();if(location.hash!==here)return;
    if(!session)return signIn(db);
    const me=session.user.id;
    const [{data:acct},{data:admin},{data:kids},{data:classes},{data:members},{data:codes}]=await Promise.all([db.from('accounts').select('id,role').eq('id',me).maybeSingle(),db.from('admins').select('id').eq('id',me).maybeSingle(),db.from('children').select('*'),db.from('classes').select('*'),db.from('class_members').select('*'),db.from('link_codes').select('*')]);
    if(location.hash!==here)return;
    const role=admin?'admin':(acct&&acct.role)||'parent',all=kids||[];
    box.innerHTML=`<p>Signed in as <b>${esc(session.user.email||'')}</b> (${role}).</p><p><a href="#howto">How accounts work</a></p><p aria-live="polite"></p><div class="who"></div><button type="button" data-out>Sign out</button>`;
    const who=box.querySelector('.who'),add=html=>{const d=document.createElement('div');d.innerHTML=html;who.append(d);return d};
    const form=(html,go)=>{const f=add(`<form class="row">${html}</form>`).firstChild;f.onsubmit=e=>{e.preventDefault();go(f)};return f};
    const call=async(fn,args,fail)=>{const {error}=await db.rpc(fn,args);if(error)say(fail);else show()};
    const own=all.find(c=>c.user_id===me),mine=all.filter(c=>c.parent_id===me||c.user_id===me);
    add(`<h2>${role==='student'?'My learning':'My children'}</h2>${mine.length?'':'<p>Add each child with a nickname. No email needed for them.</p>'}`);
    mine.forEach(c=>{const d=add(report_(c)+`<button type="button" class="solid">${own?'Play on this device':'Play as '+esc(c.nickname)}</button>${childNow()===c.id?' <span class="small">On this device now</span>':''}`);d.querySelector('button').onclick=()=>useChild(c);
      const rooms=(members||[]).filter(m=>m.child_id===c.id);
      rooms.forEach(m=>{const l=add('<div class="row"><span>In a class</span><button type="button">Leave class</button></div>');l.querySelector('button').onclick=async()=>{await db.from('class_members').delete().eq('class_id',m.class_id).eq('child_id',c.id);show()}});
      form(`<input name="code" aria-label="Teacher code for ${esc(c.nickname)}" placeholder="Teacher code" maxlength="8" required><button>${rooms.length?'Change teacher':'Add teacher'}</button>`,f=>call('join_class',{child:c.id,join_code:f.code.value},'That teacher code did not work.'))});
    if(own){const k=(codes||[]).find(x=>x.child_id===own.id);if(k&&!own.parent_id)add(`<p>Your parent code is <b>${esc(k.code)}</b>. Give it to your parent.</p>`)}
    else if(role!=='student'){
      form('<input name="nick" aria-label="New child nickname" placeholder="Nickname" maxlength="20" required><button class="solid">Add child</button>',async f=>{const {error}=await db.from('children').insert({nickname:f.nick.value.trim(),grade:gradeNow(),progress:mine.length?{}:snapshot()});error?say('Could not add that child.'):show()});
      form('<input name="code" aria-label="Code from your child\'s student account" placeholder="Child\'s parent code" maxlength="8" required><button>Link a student account</button>',f=>call('link_child',{link:f.code.value},'That code did not work.'));
      if(!mine.length&&role==='parent')form('<input name="nick" aria-label="Your nickname" placeholder="Your nickname" maxlength="20" required><button>I am a student</button>',f=>call('become_student',{nick:f.nick.value.trim(),level:gradeNow()},'Could not set up a student account.'))}
    if(role==='teacher'){add('<h2>My classes</h2>');
      for(const k of classes||[]){const pupils=all.filter(c=>(members||[]).some(m=>m.class_id===k.id&&m.child_id===c.id));
        add(`<h3>${esc(k.name)} · teacher code ${esc(k.code)}</h3>`+(pupils.length?pupils.map(report_).join(''):'<p>Give families this code.</p>'));
        const d=add(`<details><summary>Choose which games this class can play</summary><form><fieldset>${GAMES.map(([g,n])=>`<label><input type="checkbox" name="g" value="${g}"${!k.games||k.games.includes(g)?' checked':''}> ${n}</label>`).join('')}</fieldset><button>Save games</button></form></details>`);
        d.querySelector('form').onsubmit=async e=>{e.preventDefault();const on=[...e.target.querySelectorAll('input:checked')].map(x=>x.value);const {error}=await db.from('classes').update({games:on.length===GAMES.length?null:on}).eq('id',k.id);say(error?'Could not save.':'Saved.')}}
      form('<input name="cname" aria-label="New class name" placeholder="Class name" maxlength="40" required><button>Make class</button>',async f=>{const {error}=await db.from('classes').insert({name:f.cname.value.trim()});error?say('Could not make the class.'):show()})}
    if(role==='admin'){add('<h2>Admin: make someone a teacher</h2>');form('<input name="uid" aria-label="Their account id" placeholder="Account id" required><button>Make teacher</button>',async f=>{const {data,error}=await db.from('accounts').update({role:'teacher'}).eq('id',f.uid.value.trim()).select();say(error||!data.length?'No account with that id.':'Done.')})}
    add(`<p class="small">Your account id: ${esc(me)}</p>`);
    box.querySelector('[data-out]').onclick=async()=>{await db.auth.signOut();['kk-child','kk-allowed'].forEach(k=>localStorage.removeItem(k));show()};
  };
  /* Google runs its own bot checks; the CAPTCHA guards the email link */
  const signIn=async db=>{
    box.innerHTML=`<p>For parents, students and teachers.</p><p><a href="#howto">How accounts work</a></p><button type="button" class="solid" data-google>Continue with Google</button><form><p><label>Or get a sign-in link by email<br><input type="email" name="email" required autocomplete="email"></label></p><div data-captcha></div><button>Email me a link</button></form><p aria-live="polite"></p>`;
    const back=location.href.split('#')[0];let token,widget;
    box.querySelector('[data-google]').onclick=async()=>{const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:back}});if(error)say('Google sign-in did not start.')};
    box.querySelector('form').onsubmit=async e=>{e.preventDefault();if(ACCOUNTS.captcha&&!token)return say('Finish the check first.');
      const {error}=await db.auth.signInWithOtp({email:e.target.email.value,options:{emailRedirectTo:back,captchaToken:token}});token='';if(widget!==undefined)window.turnstile.reset(widget);say(error?'Could not send it. Try again.':'Check your email for the link.')};
    if(ACCOUNTS.captcha){await script_('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');widget=window.turnstile.render(box.querySelector('[data-captcha]'),{sitekey:ACCOUNTS.captcha,callback:t=>token=t})}
  };
  show().catch(()=>{box.innerHTML='<p>Could not reach the sign-in service. Check the internet and try again.</p>'});
}
/* each kind of account, in short plain sentences for someone seeing it for the first time */
function howtoPage(){
  el('<h1>How accounts work</h1>');el(`<p class="sub">You can learn without an account. ${accountsOn()?'':'Accounts are not open yet.'}</p>`);
  [['I am a parent',['Sign in with Google, or ask for a link by email.','Add each child. A nickname is enough. Your child does not need an email.','Tap “Play as” and give your child the device.','If a teacher gave you a code, type it and tap “Add teacher”. A new code changes the teacher.','Under each child you see lessons finished and what to practise.']],
   ['I am a student',['Ask a grown-up first.','Sign in, type a nickname and tap “I am a student”.','Give your parent code to your parent, so they can see your work.','If your teacher gave you a code, type it and tap “Add teacher”.']],
   ['I am a teacher',['Sign in, then send us your account id. We turn on teacher tools for you.','Make a class. Give its teacher code to families.','Children appear only after their family uses your code.','Read how each child is doing, and choose which games your class can play.']],
   ['Admin',['For the people who run KumarKademy.','Admin rights are added by hand in the database. Nobody can give them to themselves on the site.','An admin turns on teacher accounts.']],
   ['What we keep',['A nickname, a grade and learning progress for each child.','The grown-up’s email, to sign in.','A teacher sees only children whose families used the teacher’s code.']]
  ].forEach(([who,steps])=>el(`<section class="card"><h2>${who}</h2><ol>${steps.map(t=>`<li>${t}</li>`).join('')}</ol></section>`));
}

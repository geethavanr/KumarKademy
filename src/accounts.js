/* ---- accounts (Supabase). Off until the three public values below are filled in; see docs/ACCOUNTS.md.
   Only public keys go here. Who may see what is enforced by the database rules in supabase/schema.sql. ---- */
const ACCOUNTS={url:'',key:'',captcha:''};
const accountsOn=()=>!!(ACCOUNTS.url&&ACCOUNTS.key);
const script_=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
let cloud=null;
async function connect(){
  if(!cloud){await script_('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js');cloud=window.supabase.createClient(ACCOUNTS.url,ACCOUNTS.key)}
  return cloud;
}
/* what travels with a child: their learning, never the grown-up's settings */
const SAVED=['kk-done','kk-crew','kk-purse','kk-log','kk-seen','kk-grade','kk-pal','kk-battle','kk-strip'];
const snapshot=()=>Object.fromEntries(SAVED.map(k=>[k,localStorage.getItem(k)]).filter(e=>e[1]!==null));
const childNow=()=>{try{return localStorage.getItem('kk-child')}catch(e){return null}};
let saveTimer=0;
function saveSoon(){
  if(!accountsOn()||!childNow())return;clearTimeout(saveTimer);
  saveTimer=setTimeout(async()=>{try{const db=await connect();await db.from('children').update({progress:snapshot(),grade:gradeNow(),updated_at:new Date().toISOString()}).eq('id',childNow())}catch(e){}},1500);
}
addEventListener('hashchange',saveSoon);addEventListener('pagehide',saveSoon);
function useChild(c){
  SAVED.forEach(k=>localStorage.removeItem(k));Object.entries(c.progress||{}).forEach(([k,v])=>{if(SAVED.includes(k))localStorage.setItem(k,v)});
  localStorage.setItem('kk-grade',c.grade);localStorage.setItem('kk-child',c.id);location.hash='home';location.reload();
}
function accountPage(){
  el('<h1>Log in</h1>');const box=el('<section class="card"><p>Loading…</p></section>'),here=location.hash;
  const say=m=>{const p=box.querySelector('[aria-live]');if(p)p.textContent=m};
  const show=async()=>{
    const db=await connect(),{data:{session}}=await db.auth.getSession();if(location.hash!==here)return;
    if(!session)return signIn(db);
    const [{data:acct},{data:admin},{data:kids},{data:classes}]=await Promise.all([db.from('accounts').select('id,role').eq('id',session.user.id).maybeSingle(),db.from('admins').select('id').eq('id',session.user.id).maybeSingle(),db.from('children').select('*'),db.from('classes').select('*')]);
    if(location.hash!==here)return;
    const role=admin?'admin':(acct&&acct.role)||'parent';
    box.innerHTML=`<p>Signed in as <b>${esc(session.user.email||'')}</b> (${role}).</p><p aria-live="polite"></p><div class="who"></div><button type="button" data-out>Sign out</button>`;
    const who=box.querySelector('.who'),add=html=>{const d=document.createElement('div');d.innerHTML=html;who.append(d);return d};
    const mine=(kids||[]).filter(c=>c.parent_id===session.user.id);
    add('<h2>Children</h2>'+(mine.length?'':'<p>Add each child with a nickname. No email needed.</p>'));
    mine.forEach(c=>{const d=add(`<div class="row"><b>${esc(c.nickname)}</b> <span>Grade ${c.grade}${childNow()===c.id?' · on this device':''}</span><button type="button">Play as ${esc(c.nickname)}</button></div><form class="row"><input name="code" aria-label="Class code for ${esc(c.nickname)}" placeholder="Class code" maxlength="8" required><button>Join class</button></form>`);
      d.querySelector('button').onclick=()=>useChild(c);
      d.querySelector('form').onsubmit=async e=>{e.preventDefault();const {data,error}=await db.rpc('join_class',{child:c.id,join_code:e.target.code.value});say(error?'That code did not work.':`${c.nickname} joined ${data}.`)}});
    add('<form class="row"><input name="nick" aria-label="New child nickname" placeholder="Nickname" maxlength="20" required><button class="solid">Add child</button></form>').querySelector('form').onsubmit=async e=>{e.preventDefault();
      const {error}=await db.from('children').insert({nickname:e.target.nick.value.trim(),grade:gradeNow(),progress:mine.length?{}:snapshot()});error?say('Could not add that child.'):show()};
    if(role==='teacher'){add('<h2>My classes</h2>');
      for(const k of classes||[]){const {data:m}=await db.from('class_members').select('child_id').eq('class_id',k.id);
        const pupils=(kids||[]).filter(c=>(m||[]).some(x=>x.child_id===c.id));
        add(`<h3>${esc(k.name)} · code ${esc(k.code)}</h3>`+(pupils.length?`<ul>${pupils.map(c=>{let n=0;try{n=Object.keys(JSON.parse(c.progress['kk-done']||'{}')).length}catch(e){}return `<li>${esc(c.nickname)}: grade ${c.grade}, ${n} lessons finished</li>`}).join('')}</ul>`:'<p>Give families this code.</p>'))}
      add('<form class="row"><input name="cname" aria-label="New class name" placeholder="Class name" maxlength="40" required><button>Make class</button></form>').querySelector('form').onsubmit=async e=>{e.preventDefault();const {error}=await db.from('classes').insert({name:e.target.cname.value.trim()});error?say('Could not make the class.'):show()}}
    if(role==='admin'){add('<h2>Admin: make someone a teacher</h2><form class="row"><input name="uid" aria-label="Their account id" placeholder="Account id" required><button>Make teacher</button></form>').querySelector('form').onsubmit=async e=>{e.preventDefault();const {data,error}=await db.from('accounts').update({role:'teacher'}).eq('id',e.target.uid.value.trim()).select();say(error||!data.length?'No account with that id.':'Done.')}}
    add(`<p class="small">Your account id: ${esc(session.user.id)}</p>`);
    box.querySelector('[data-out]').onclick=async()=>{await db.auth.signOut();localStorage.removeItem('kk-child');show()};
  };
  /* Google runs its own bot checks; the CAPTCHA guards the email link */
  const signIn=async db=>{
    box.innerHTML=`<p>For parents and teachers.</p><button type="button" class="solid" data-google>Continue with Google</button><form><p><label>Or get a sign-in link by email<br><input type="email" name="email" required autocomplete="email"></label></p><div data-captcha></div><button>Email me a link</button></form><p aria-live="polite"></p>`;
    const back=location.href.split('#')[0];let token,widget;
    box.querySelector('[data-google]').onclick=async()=>{const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:back}});if(error)say('Google sign-in did not start.')};
    box.querySelector('form').onsubmit=async e=>{e.preventDefault();if(ACCOUNTS.captcha&&!token)return say('Finish the check first.');
      const {error}=await db.auth.signInWithOtp({email:e.target.email.value,options:{emailRedirectTo:back,captchaToken:token}});token='';if(widget!==undefined)window.turnstile.reset(widget);say(error?'Could not send it. Try again.':'Check your email for the link.')};
    if(ACCOUNTS.captcha){await script_('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');widget=window.turnstile.render(box.querySelector('[data-captcha]'),{sitekey:ACCOUNTS.captcha,callback:t=>token=t})}
  };
  show().catch(()=>{box.innerHTML='<p>Could not reach the sign-in service. Check the internet and try again.</p>'});
}

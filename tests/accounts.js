// The log-in page with a stand-in for Supabase: sign-in screen, then parent, teacher and admin views.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
(async()=>{const u='file://'+path.join(__dirname,'..','site','index.html');const out=path.join(__dirname,'out');
const b=await chromium.launch();const errors=[],bad=[];
for(const who of [null,'parent','teacher','admin']){const p=await b.newPage({viewport:{width:390,height:850}});p.on('pageerror',x=>errors.push(x.message));
  await p.addInitScript(who=>{const rows={accounts:{id:'me',role:who==='teacher'?'teacher':'parent'},admins:who==='admin'?{id:'me'}:null,children:[{id:'c1',parent_id:'me',nickname:'<Bee>',grade:3,progress:{}}],classes:[{id:'k',name:'Room 4',code:'ABCD1234'}],class_members:[{class_id:'k',child_id:'c1'}],link_codes:[]};
    const q=t=>{const o={select:()=>o,update:()=>o,eq:()=>o,maybeSingle:async()=>({data:rows[t]}),then:r=>r({data:rows[t]})};return o};
    window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:who?{user:{id:'me',email:'a@b.ca'}}:null}})},from:q,rpc:async()=>({data:'Room 4'})})}},who);
  await p.route('**/cdn.jsdelivr.net/**',r=>r.fulfill({body:'',contentType:'text/javascript'}));
  await p.goto(u+'#home');await p.evaluate(()=>{ACCOUNTS.url='x';ACCOUNTS.key='y';location.hash='login'});await p.waitForTimeout(700);
  const t=await p.locator('main').innerText().catch(()=>p.locator('body').innerText());
  const want={null:'Continue with Google',parent:'Play as <Bee>',teacher:'teacher code ABCD1234',admin:'make someone a teacher'}[who];
  if(!t.toLowerCase().includes(want.toLowerCase()))bad.push(who+' missing '+want);
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))bad.push(who+' overflow');
  await p.screenshot({path:path.join(out,'login-'+who+'.png'),fullPage:true});await p.close()}
/* progress saved by someone else must never become page code on this device */
{const p=await b.newPage();p.on('pageerror',x=>errors.push(x.message));await p.goto(u+'#home');
  const got=await p.evaluate(()=>{const bad='<img src=x onerror="window.pwned=1">';return [cleanSaved(JSON.stringify({name:bad,list:[bad]})),cleanSaved(bad),cleanSaved('3')]});
  if(got.slice(0,2).some(t=>/[<>]|onerror="/.test(t))||got[2]!=='3')bad.push('saved progress not cleaned: '+got);await p.close()}
console.log('problems:',bad,'errors:',errors);await b.close();process.exit(bad.length||errors.length?1:0)})();

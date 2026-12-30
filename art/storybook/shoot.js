const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:600}});for(const k of ['fire','water','leaf']){await p.goto('file://'+__dirname+'/'+k+'.html');await p.screenshot({path:__dirname+'/'+k+'.png'})}await b.close()})();

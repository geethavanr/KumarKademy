const path=require('path'),fs=require('fs');const { chromium } = require('playwright');
(async()=>{const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});const u='file://'+path.join(__dirname,'..','site','index.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:850}});const errors=[],bad=[];p.on('pageerror',x=>errors.push(x.message));
await p.goto(u+'#cafe');await p.waitForTimeout(400);await p.screenshot({path:path.join(out,'shop-empty.png')});
const all=async()=>p.evaluate(()=>{const o={};gradeLessons(1).forEach(id=>o[id]=3);localStorage.setItem('kk-done',JSON.stringify(o));localStorage.setItem('kk-crew',JSON.stringify({1:{kind:'dog',name:'Rex',skin:'#c98b62',hair:'#2b1d16'}}));localStorage.setItem('kk-purse',JSON.stringify({coins:5000,owned:[],on:{}}))});
await all();await p.reload();await p.waitForTimeout(400);
// every item can be bought and drawn
const n=await p.evaluate(()=>WARES.length);
for(const id of await p.evaluate(()=>WARES.map(w=>w[0]))){await p.evaluate(id=>{const w=WARES.find(x=>x[0]===id);shopTab=w[1];decorOpen=true;render()},id);const name=await p.evaluate(id=>WARES.find(x=>x[0]===id)[2],id);await p.click(`.ware:has-text("${name.replace(/^[^A-Za-z]+/u,'')}")`)}
const coins=await p.evaluate(()=>[purse.coins,purse.owned.length,5000-WARES.reduce((s,w)=>s+w[3],0)]);if(coins[1]!==n||coins[0]!==coins[2])bad.push('buying '+coins);
for(const [slot,id] of [['walls','w-gold'],['floor','f-gold'],['seats','s-gold'],['tables','t-gold'],['counter','c-gold'],['lights','l-chand']])await p.evaluate(([s,i])=>{purse.on[s]=i;keepPurse();render()},[slot,id]);
await p.screenshot({path:path.join(out,'shop-gold.png')});await p.setViewportSize({width:1280,height:950});await p.screenshot({path:path.join(out,'shop-wide.png')});
await p.setViewportSize({width:360,height:850});const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)bad.push('overflow '+o);
console.log('items',n,'problems:',bad,'errors:',errors);await b.close()})();

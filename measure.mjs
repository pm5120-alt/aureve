import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch();const results=[];
for(const width of [390,1440]){
 const page=await browser.newPage({viewport:{width,height:900}});
 await page.addInitScript(()=>{window.__vitals={lcp:0,cls:0};new PerformanceObserver(list=>{for(const e of list.getEntries())window.__vitals.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__vitals.cls+=e.value}).observe({type:'layout-shift',buffered:true})});
 await page.goto('http://localhost:4173');await page.waitForTimeout(2400);
 const measured=await page.evaluate(()=>{const nav=performance.getEntriesByType('navigation')[0];return {...window.__vitals,domContentLoaded:nav.domContentLoadedEventEnd,load:nav.loadEventEnd,resourceCount:performance.getEntriesByType('resource').length,transferBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)}});
 results.push({width,...measured});await page.close();
}
await browser.close();await writeFile('artifacts/performance.json',JSON.stringify({environment:'Headless Chromium; local production preview; no network or CPU throttling; single cold browser page per width. Not a Lighthouse score or field measurement.',results},null,2));console.log(results);

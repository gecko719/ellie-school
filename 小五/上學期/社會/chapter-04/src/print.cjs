const {chromium}=require('playwright'),fs=require('fs'),url=require('url')
;(async()=>{
 const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--disable-background-networking']})
 try {
 const p=await b.newPage()
 await p.emulateMedia({media:'print'})
 for(const f of fs.readdirSync('.').filter(n=>/^0[1-6].*html$/.test(n))){
 await p.goto(url.pathToFileURL(process.cwd()+'/'+f).href)
 await p.evaluate(()=>document.fonts.ready)
 const checks=await p.locator('main').evaluateAll(ms=>ms.map(m=>{
 const bottom=m.querySelector('article').getBoundingClientRect().bottom
 const gap=m.querySelector('footer').getBoundingClientRect().top-bottom
 const bad=[...m.querySelectorAll('table,td,th,article,u,section')].filter(n=>n.scrollWidth>n.clientWidth+2)
 return [Math.round(gap),bad.length]
 }))
 console.log(f,checks.map(([g,n],i)=>n||g<5?'!'+(i+1)+'='+g+','+n:g).join(' '))
 if(checks.some(([g,n])=>g<5||n))process.exitCode=1
 await p.pdf({path:f.replace('.html','.pdf'),printBackground:true,preferCSSPageSize:true})
 }
 }finally{await b.close()}
})()

const fs=require('node:fs')
const page=fs.readFileSync('index.html','utf8').replace(/<script src="([\w.]+)"><\/script>/g,
  (_,file)=>'<script>\n'+fs.readFileSync(file,'utf8')+'\n</script>')
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/DayPilot.html',page)

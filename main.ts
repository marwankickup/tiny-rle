let{readdirSync:d,readFileSync:r,writeFileSync:w}=require('fs'),n=d('/input')[0]
w('/output/'+n.slice(0,-2)+'out',(''+r('/input/'+n)).replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))

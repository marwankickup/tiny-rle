let f=require('fs'),p='/input/',n=f.readdirSync(p)[0]
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(p+n)).replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))

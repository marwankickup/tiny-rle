let f=require('fs'),n=f.readdirSync('/input')[0];f.writeFileSync('/output/'+n.replace('in','out'),f.readFileSync('/input/'+n,'utf8').replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))

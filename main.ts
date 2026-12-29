const f=require("fs"),n=f.readdirSync("/input")[0],t=f.readFileSync("/input/"+n,"utf8");
let l=t.split("\n");if(l[l.length-1]==="")l.pop();
f.mkdirSync("/output",{recursive:true});
f.writeFileSync("/output/"+n.replace(/\.in$/,".out"),l.map(s=>{let c=[...s];for(let i=0;i+1<c.length;i+=2)[c[i],c[i+1]]=[c[i+1],c[i]];return c.join("")}).join("\n")+"\n");

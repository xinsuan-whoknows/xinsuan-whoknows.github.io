const{chromium}=require('playwright');const{spawn}=require('child_process');
(async()=>{const[,,m,dur,out]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});await p.goto('file://'+__dirname+'/shorts_template.html?m='+m);await p.evaluate(()=>document.fonts.ready);
const hits=m=='C'?[1,2.5,4.2,7.9,12.3]:m=='A'?[.5,3.8,5.7,7.9,12]:[0,1.1,3.8,5.7,7.9,12];
const a=hits.map(h=>`0.22*sin(2*PI*${m=='B'&&h<1?880:190}*(t-${h}))*exp(-14*(t-${h}))*gte(t,${h})`).join('+');
const f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-f','lavfi','-t',dur,'-i',`aevalsrc='${a}':s=44100`,'-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-preset','slow','-c:a','aac','-b:a','96k','-shortest','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<dur*30;i++){await p.evaluate(t=>setT(t),i/30);const s=await p.screenshot({type:'jpeg',quality:92});if(!f.stdin.write(s))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));await b.close()})()

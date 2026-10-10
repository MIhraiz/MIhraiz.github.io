import {spawn} from 'node:child_process';
import {mkdirSync,openSync} from 'node:fs';
mkdirSync('test-results',{recursive:true});
for(const [port,args] of [[5175,[]],[4175,['preview']]]){
 try{const response=await fetch(`http://127.0.0.1:${port}/house-study/`);if(response.ok){const html=await response.text();if(!html.includes('data-experience="house"')||!html.includes('CANOPY V2')){console.error(`Port ${port} is occupied by another application; leave it running and choose a free portfolio port.`);process.exitCode=1;continue;}console.log(`${port} already running Canopy v2`);continue;}}catch{}
 const log=openSync(`test-results/server-${port}.log`,'a');
 const processHandle=spawn(process.execPath,['node_modules/vite/bin/vite.js',...args,'--host','127.0.0.1','--port',String(port),'--strictPort'],{cwd:process.cwd(),detached:true,windowsHide:true,stdio:['ignore',log,log]});processHandle.unref();console.log(`Started local ${port}`);
}

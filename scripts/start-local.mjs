import {spawn} from 'node:child_process';
import {mkdirSync,openSync} from 'node:fs';
mkdirSync('test-results',{recursive:true});
for(const [port,args] of [[5174,[]],[4174,['preview']]]){
 try{const response=await fetch(`http://127.0.0.1:${port}/`);if(response.ok){console.log(`${port} already running`);continue;}}catch{}
 const log=openSync(`test-results/server-${port}.log`,'a');
 const processHandle=spawn(process.execPath,['node_modules/vite/bin/vite.js',...args,'--host','127.0.0.1','--port',String(port),'--strictPort'],{cwd:process.cwd(),detached:true,windowsHide:true,stdio:['ignore',log,log]});processHandle.unref();console.log(`Started local ${port}`);
}

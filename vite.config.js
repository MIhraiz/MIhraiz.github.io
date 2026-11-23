import {defineConfig} from 'vite';
import {resolve} from 'node:path';
const experienceRedirects=server=>{server.middlewares.use((request,response,next)=>{
 const url=new URL(request.url,'http://localhost');
 if(/^\/(2d|3d)$/.test(url.pathname)){response.statusCode=308;response.setHeader('Location',url.pathname+'/'+url.search);response.end();return;}
 next();
});};
export default defineConfig({
 base:'./',appType:'mpa',
 plugins:[{name:'experience-directory-routes',configureServer:experienceRedirects,configurePreviewServer:experienceRedirects}],
 server:{host:'127.0.0.1',port:5175,strictPort:true,watch:{usePolling:true,interval:300}},
 preview:{host:'127.0.0.1',port:4175,strictPort:true},
 build:{rollupOptions:{input:{home:resolve('index.html'),classic:resolve('2d/index.html'),house:resolve('3d/index.html')}}},
});

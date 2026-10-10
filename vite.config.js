import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { copyFileSync } from 'node:fs';

export default defineConfig({
  base: './',
  server:{host:'127.0.0.1',port:5175,strictPort:true,watch:{usePolling:true,interval:300}},
  preview:{host:'127.0.0.1',port:4175,strictPort:true},
  plugins: [{
    name: 'preserve-original-download',
    closeBundle() { copyFileSync('Mohammad Ihraiz CV.pdf', 'dist/Mohammad Ihraiz CV.pdf'); },
  }],
  build: { rollupOptions: { input: { original: resolve('index.html'), woodland: resolve('3d/index.html'), cinematic: resolve('cinematic/index.html'), arrival: resolve('cinematic/arrival.html'), cinematicV2:resolve('cinematic-v2/index.html'), roomStudy:resolve('room-study/index.html'), houseStudy:resolve('house-study/index.html') } } },
});

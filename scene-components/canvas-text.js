// Canvas text must wait for web fonts; drawing early silently falls back to a system face.
let fontsReady;
export function whenFontsReady(context,draw){
 fontsReady??=Promise.race([
  Promise.all(['400 48px Fraunces','italic 400 48px Fraunces','400 48px "DM Sans"','500 48px "DM Sans"'].map(font=>document.fonts.load(font))),
  new Promise(resolve=>setTimeout(resolve,4000)),
 ]).catch(()=>{});
 context.pending.push(fontsReady.then(()=>context.disposed?undefined:draw()));
}
/** Pixel size with the same proportions as the printed surface. */
export function canvasSize(width,height,{shortSide=256,longSide=4096}={}){
 const scale=Math.min(shortSide/Math.min(width,height),longSide/Math.max(width,height));
 return [Math.round(width*scale),Math.round(height*scale)];
}

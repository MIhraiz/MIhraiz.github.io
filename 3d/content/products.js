import harriIcon from '../assets/products/harri-live.png';
import teamIcon from '../assets/products/teamlive.png';
import hubIcon from '../assets/products/teamhub.png';
import flashIcon from '../assets/products/flashstore.png';
import barakaIcon from '../assets/products/baraka.svg';
import mandbIcon from '../assets/products/mandb.svg';
import kswatchIcon from '../assets/products/kswatch.svg';

// Shipped products, in display order. `type` picks the cabinet row and model
// (see CABINET_ROWS in rooms/collection.js); `card` is the index of the matching
// `#yard .product` card in the 2D page, which supplies the dialog text and link.
// A new product needs one entry here plus its icon asset.
export const products=[
  {id:'harri-live',name:'Harri Live',icon:harriIcon,type:'phone',accent:'#048bdb',caption:'Shift scheduling',card:0},
  {id:'teamlive',name:'TeamLive',icon:teamIcon,type:'phone',size:[.23,.43],accent:'#008bdd',caption:'Teams & communication',card:1},
  {id:'teamhub',name:'TeamHub',icon:hubIcon,type:'tablet',accent:'#2079b8',caption:'Time & attendance',card:2},
  {id:'flashstore',name:'FlashStore',icon:flashIcon,type:'laptop',accent:'#e3b600',caption:'Digital products storefront',card:3},
  {id:'mandb',name:'M&B',icon:mandbIcon,type:'laptop',accent:'#5a6b3d',caption:'Retail & wholesale commerce',card:5},
  {id:'baraka',name:'Baraka PoS',icon:barakaIcon,type:'terminal',accent:'#fa752b',caption:'Point of sale',card:4},
  {id:'kswatch',name:'KSwatch',icon:kswatchIcon,type:'library',accent:'#4c71fb',caption:'Color picker for Kotlin Multiplatform',colors:['#c2402e','#e48a2a','#e8c547','#5f9b54','#3d7fb0','#6a4f9a'],card:6},
];

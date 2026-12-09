import {isPhone} from '../shared/device.js';
// Decide before the house bundle downloads.
if(isPhone()){document.getElementById('loading').hidden=true;document.getElementById('desktop-only').hidden=false;}
else import('./main.js');

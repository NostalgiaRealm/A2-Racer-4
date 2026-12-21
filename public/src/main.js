var Hm=Object.defineProperty;var Zt=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var vd=(s,t)=>{for(var e in t)Hm(s,e,{get:t[e],enumerable:!0})};function Sd(){let s=globalThis.process?.env?.A2R4_EDITION;if(s)return s;if(typeof location>"u")return"nl";let t=new URLSearchParams(location.search).get("edition");return t in mn?t:null}function bt(s){if(Dt.id==="nl")return s;let t=Wm[s];if(t===void 0)throw new Error(`no ${Dt.id} address for 0x${s.toString(16)}`);return t}function ii(s){if(Dt.id==="nl")return"assets/"+s;let t=jc&&jc[s];if(!t)throw new Error(`${Dt.id}: no asset ${s}`);return t}function wd(s){return Dt.layouts?.[s.toLowerCase()]||null}function Md(){try{let s=localStorage.getItem(bd);return s in mn?s:null}catch{return null}}function Qc(s){Object.assign(Dt,mn[s],{chosen:!0});try{localStorage.setItem(bd,s)}catch{}}async function Td(s){if(Dt.id==="nl")return;let t=await s("editions/de/assets.json");jc=t.files,Dt.layouts=t.archives}function Ed(s=document){s.documentElement.lang=Dt.lang,s.title=Dt.title;let t=s.querySelector("link[rel=icon]");t&&Dt.id==="de"&&(t.href="editions/de/favicon.ico");for(let[e,i]of Object.entries(Dt.page)){let n=s.getElementById(e)||s.querySelector("."+e);n&&(i.label&&n.setAttribute("aria-label",i.label),i.text&&(n.textContent=i.text))}}function Ad(s){Qc(s);let t=new URL(location.href);t.searchParams.delete("edition"),location.href=t.toString()}var bd,Wm,Xm,qm,mn,Dt,jc,St,xe=Zt(()=>{bd="a2racer4.edition",Wm={4555376:4556624,4492496:4493520,4554976:4556224,4509536:4510784,4508544:4509792,4528112:4529360,4514176:4515424,4554784:4556032,4309328:4309552,4555280:4556528,4739008:4742576,4470640:4471664,4308448:4308672,4310624:4310848,4307408:4307632,5038288:5152720,5038128:5152560,4490032:4491056,4383808:4384080,4509088:4510336,4490144:4491168,4383904:4384176,4876352:4891152,5367712:5657440,7652628:8024772,5367863:5657591,5394880:5693552,7652732:8024876,5394909:5693581,5756168:6098408,4578528:4579856,7321756:7693900,6107416:6479560,7316824:7688968,7321816:7693960,7415676:7787820,7415984:7788128,7415912:7788056,7416e3:7788144,7429712:7801856,7581904:7954048,7415532:7787676,7415548:7787692,7295120:7667264,7316120:7688264,7094792:7466936,7115792:7487936,7115880:7488024,7126760:7498904,5872768:6224092,4353888:4354160,4490352:4491376,5874064:6225368,6101760:6473904,6101928:6474072,6108256:6480400,7321760:7693904,7321792:7693936,7321892:7694036,7322212:7694356,7322300:7694444,7322480:7694624,7415684:7787828,7322204:7694348,6105776:6477920,7429816:7801960,4893728:4913472,7322200:7694344},Xm={id:"nl",lang:"nl",language:"Nederlands",title:"A2 Racer 4",fullTitle:"A2 Racer 4 \u2013 De politie slaat terug!",gameDir:"C:\\A2Racer4",vfsPrefix:"a2racer4/",appName:"A2RACER",playerDir:"speler",newPlayer:"Speler",db:"a2racer4",settingsKey:"a2racer4.settings",pinResolution:null,game:"game/",text:{serverBusy:"De server heeft het druk. Het laden gaat zo verder.",raceFailed:"De race kon niet starten: ",padNextRace:"Gamepad werkt vanaf de volgende race",raceError:"Race gestopt door een fout: ",touchNextRace:"Aanraakbediening werkt vanaf de volgende race",soundNote:"Klik of druk op een toets voor geluid",noInternet:"De website van A2 Racer 4 bestaat niet meer. Daarom kun je hier niet naar het internet.",touchNote:"Op een aanraakscherm: het stuur links op het scherm stuurt naar links en rechts, boven op het stuur is gas, onder is remmen en achteruit. Knoppen: Claxon, Turbo, Handrem (het pedaal), Roepen en Terugkijken. Onder het tandwiel: Auto terugzetten en Race stoppen.",back:"Terug",close:"Sluiten",unexpected:"Er is een onverwachte fout opgetreden.",errClose:"Afsluiten",errIgnore:"Negeren",errDetails:"Foutmelding (Toets Ctrl+C om de melding naar het klembord te kopi\xEBren)"},page:{"touch-controls":{label:"Aanraakbediening"},"touch-wheel":{label:"Stuur: links en rechts sturen, boven gas geven, onder remmen en achteruit"},"touch-wheel-reverse":{text:"Achteruit \u25BC"},"touch-wheel-help":{text:"Houd het stuur vast. Beweeg je vinger naar links of rechts om te sturen, naar boven om gas te geven en naar beneden om te remmen en achteruit te rijden."},"touch-taunt":{label:"Roepen",text:"Roepen"},"touch-horn":{label:"Claxon",text:"Claxon"},"touch-handbrake":{label:"Handrem"},"touch-lookback":{label:"Terugkijken, zolang je vasthoudt",text:"Terugkijken"},"dlg-no":{text:"Nee"},"dlg-go":{text:"Verder"},"dlg-results":{text:"Verder"},"race-settings":{label:"Instellingen"},"race-stop":{label:"Stoppen"}}},qm={id:"de",lang:"de",language:"Deutsch",title:"Autobahn Raser III",fullTitle:"Autobahn Raser III \u2013 Die Polizei schl\xE4gt zur\xFCck!",gameDir:"C:\\ARaser3",vfsPrefix:"araser3/",appName:"ARASER3",playerDir:"spieler",newPlayer:"Spieler",db:"autobahnraser3",settingsKey:"autobahnraser3.settings",pinResolution:3,game:"editions/de/game/",text:{serverBusy:"Der Server ist ausgelastet. Das Laden geht gleich weiter.",raceFailed:"Das Rennen konnte nicht starten: ",padNextRace:"Das Gamepad funktioniert ab dem n\xE4chsten Rennen",raceError:"Rennen wegen eines Fehlers beendet: ",touchNextRace:"Die Touch-Steuerung funktioniert ab dem n\xE4chsten Rennen",soundNote:"Klicken oder eine Taste dr\xFCcken f\xFCr Ton",noInternet:"Die Website von Autobahn Raser III gibt es nicht mehr. Deshalb k\xF6nnen Sie hier nicht ins Internet.",touchNote:"Auf einem Touchscreen: Das Lenkrad links auf dem Bildschirm lenkt nach links und rechts, oben auf dem Lenkrad ist Gas, unten Bremse und r\xFCckw\xE4rts. Tasten: Hupe, Turbo, Handbremse (das Pedal), Rufen, Zur\xFCckschauen. Das Zahnrad \xF6ffnet die Einstellungen mit Auto zur\xFCcksetzen und Rennen beenden.",back:"Zur\xFCck",close:"Schlie\xDFen",unexpected:"Es ist ein unerwarteter Fehler aufgetreten.",errClose:null,errIgnore:null,errDetails:"Fehlermeldung (Strg+C kopiert die Meldung in die Zwischenablage)"},page:{"touch-controls":{label:"Touch-Steuerung"},"touch-wheel":{label:"Lenkrad: links und rechts lenken, oben Gas geben, unten bremsen und r\xFCckw\xE4rts fahren"},"touch-wheel-reverse":{text:"R\xFCckw\xE4rts \u25BC"},"touch-wheel-help":{text:"Halten Sie das Lenkrad fest. Bewegen Sie den Finger nach links oder rechts, um zu lenken, nach oben, um Gas zu geben, und nach unten, um zu bremsen und r\xFCckw\xE4rts zu fahren."},"touch-taunt":{label:"Rufen",text:"Rufen"},"touch-horn":{label:"Hupe",text:"Hupe"},"touch-handbrake":{label:"Handbremse"},"touch-lookback":{label:"Zur\xFCckschauen, solange Sie gedr\xFCckt halten",text:"Zur\xFCckschauen"},"dlg-no":{text:"Nein"},"dlg-go":{text:"Weiter"},"dlg-results":{text:"Weiter"},"race-settings":{label:"Einstellungen"},"race-stop":{label:"Rennen beenden"}}},mn={nl:Xm,de:qm};Dt={...mn[Sd()||"nl"],chosen:Sd()!==null},jc=null,St=(s,t)=>Dt.id==="de"?t:s});function Dd(s){eh=s}function Fd(s,t,e){let i=s?/^\s*\d+\s*$/.test(s)?Number(s)*1e3:Date.parse(s)-Date.now():0;return Math.min(e,Math.max(1e3*2**t,i||0))}async function Qm(s,t){for(;Ya&&th>=Km;)await new Promise(e=>{Pd.push(e)});th++;try{for(let i=qa-Date.now();i>0;i=qa-Date.now())await jm(i);return{at:Date.now(),r:await fetch(s,t)}}finally{th--;let e=Pd.shift();e&&e()}}async function Me(s,t,{quiet:e=!1}={}){for(let i=1;;i++){let{at:n,r}=await Qm(s,t);if(r.ok)return Xa=0,r;if(!Ld.has(r.status))throw new Error(`${s}: HTTP ${r.status}`);if(Ya=!0,n>=qa){let a=Fd(r.headers.get("Retry-After"),Xa++,$m);qa=Date.now()+a,!e&&eh&&Xa<Id&&eh(a)}if(Xa>=Id||i>=Ym)throw new Error(`${s}: HTTP ${r.status}`)}}function Nd(s,t){for(let e=0;;e++){let i=new XMLHttpRequest;if(i.open("GET",s,!1),t(i),i.send(),i.status<400)return i;if(!Ld.has(i.status)||e+1>=Zm)throw new Error(`${s}: HTTP ${i.status}`);Ya=!0;let n=performance.now()+Fd(i.getResponseHeader("Retry-After"),e,Jm);for(;performance.now()<n;);}}function br(s,t,e=()=>{}){let i=async()=>{s.onerror=e;try{s.src=URL.createObjectURL(await(await Me(t)).blob())}catch{e()}};if(Ya){i();return}s.onerror=i,s.src=t}var Ld,Id,Ym,Km,$m,Zm,Jm,qa,Xa,Ya,th,Pd,eh,jm,gn=Zt(()=>{Ld=new Set([429,503]),Id=7,Ym=40,Km=3,$m=3e4,Zm=4,Jm=4e3,qa=0,Xa=0,Ya=!1,th=0,Pd=[],eh=null;jm=s=>new Promise(t=>{setTimeout(t,s)})});function vi(s){let t=s.replace(/\\/g,"/").toLowerCase();return t=t.replace(/^[a-z]:\//,"").replace(/^\.\//,"").replace(/^\/+/,""),t=t.replace(/\/\.\//g,"/"),t.startsWith(Dt.vfsPrefix)&&(t=t.slice(Dt.vfsPrefix.length)),t}function t0(s){let t="";for(let i=0;i<s.length;i+=8192)t+=String.fromCharCode.apply(null,s.subarray(i,i+8192));return t}function $a(s){let t=new Uint8Array(s.length);for(let e=0;e<s.length;e++)t[e]=s.charCodeAt(e)&255;return t}var Ka,ih,Za=Zt(()=>{xe();Ka=class{constructor(){this.files=new Map,this.ini=new Map,this.onWrite=null,this.onRead=null,this.onMissing=null}add(t,e){let i=vi(t);this.files.set(i,{name:t,data:e,size:e.length}),this.ini.delete(i)}addLazy(t,e,i){let n=vi(t);this.files.has(n)||this.files.set(n,{name:t,data:null,size:e,loader:i})}exists(t){return this.files.has(vi(t))}stat(t){return this.files.get(vi(t))||null}read(t){let e=vi(t),i=this.files.get(e);if(this.onRead&&this.onRead(e),!i){if(this.onMissing){let n=this.onMissing(e);if(n)return this.add(t,n),n}return null}return!i.data&&i.loader&&(i.data=i.loader()),i.data}write(t,e){this.add(t,e),this.onWrite&&this.onWrite(vi(t),e)}remove(t){let e=vi(t);this.files.delete(e),this.ini.delete(e)}list(){return[...this.files.keys()]}parsedIni(t){let e=vi(t),i=this.ini.get(e);if(i)return i;let n=this.read(t);return i=new ih(n?t0(n):""),this.ini.set(e,i),i}iniGet(t,e,i){return this.parsedIni(t).get(e,i)}iniSet(t,e,i,n){let r=this.parsedIni(t);r.set(e,i,n);let a=vi(t),o=$a(r.serialize()),l=this.files.get(a);l?(l.data=o,l.size=o.length):this.files.set(a,{name:t,data:o,size:o.length}),this.onWrite&&this.onWrite(a,o)}};ih=class{constructor(t){this.lines=t.split(/\r?\n/),this.index=new Map;let e=null;this.lines.forEach((i,n)=>{let r=i.trim();if(!r)return;if(r[0]==="["){let h=r.indexOf("]");h>0&&(e=r.slice(1,h).trim().toLowerCase(),this.index.has(e)||this.index.set(e,{line:n,name:r.slice(1,h).trim(),keys:new Map}));return}if(r[0]===";"||e===null)return;let a=r.indexOf("=");if(a<0)return;let o=r.slice(0,a).trim(),l=this.index.get(e),c=o.toLowerCase();l.keys.has(c)||l.keys.set(c,{line:n,name:o,value:r.slice(a+1).trim()})})}get(t,e){let i=this.index.get(t.toLowerCase());if(!i)return null;let n=i.keys.get(e.toLowerCase());return n?n.value:null}sections(){return[...this.index.values()].map(t=>t.name)}keys(t){let e=this.index.get(t.toLowerCase());return e?[...e.keys.values()].map(i=>i.name):[]}set(t,e,i){let n=t.toLowerCase(),r=this.index.get(n);if(!r){if(i===null)return;this.lines.length&&this.lines[this.lines.length-1]===""&&this.lines.pop(),this.lines.push("["+t+"]"),r={line:this.lines.length-1,name:t,keys:new Map},this.index.set(n,r),this.lines.push("")}if(e===null)return;let a=e.toLowerCase(),o=r.keys.get(a);if(i===null){o&&(this.lines[o.line]=";"+this.lines[o.line],r.keys.delete(a));return}if(o){o.value=i,this.lines[o.line]=o.name+"="+i;return}let l=r.line;for(let c of r.keys.values())l=Math.max(l,c.line);l+=1,this.lines.splice(l,0,e+"="+i);for(let c of this.index.values()){c.line>=l&&c!==r&&(c.line+=1);for(let h of c.keys.values())h.line>=l&&(h.line+=1)}r.keys.set(a,{line:l,name:e,value:i})}serialize(){return this.lines.join(`\r
`)}}});var e0,wr,Ja,Ud=Zt(()=>{xe();e0=Dt.db,wr="files",Ja=class{constructor(){this.db=null}open(){return new Promise(t=>{try{let e=indexedDB.open(e0,1);e.onupgradeneeded=()=>e.result.createObjectStore(wr),e.onsuccess=()=>{this.db=e.result,t()},e.onerror=()=>t(),e.onblocked=()=>t()}catch{t()}})}save(t,e){if(this.db)try{this.db.transaction(wr,"readwrite").objectStore(wr).put(new Uint8Array(e),t)}catch{}}restoreInto(t){return this.db?new Promise(e=>{try{let i=this.db.transaction(wr,"readonly").objectStore(wr).openCursor();i.onsuccess=()=>{let n=i.result;if(!n){e();return}t.add(String(n.key),n.value),n.continue()},i.onerror=()=>e()}catch{e()}}):Promise.resolve()}}});function n0(s){let t=Math.round(s);return Math.abs(s%1)===.5&&t%2!==0?t-1:t}var i0,Ui,ja,Qa=Zt(()=>{i0={sin:Math.sin,cos:Math.cos,tan:Math.tan,atan2:Math.atan2,log2:Math.log2,pow2m1:s=>Math.expm1(s*Math.LN2),pow2:s=>Math.pow(2,s),fmod:(s,t)=>s%t,frem:(s,t)=>s-t*n0(s/t),acos:Math.acos,asin:Math.asin,pow:Math.pow,atan:Math.atan,exp:Math.exp,log:Math.log,log10:Math.log10,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh};Ui=class extends Error{constructor(t){super("game exit "+t),this.code=t}},ja=class{constructor(t){this.meta=t,this.layout=t.layout,this.thunks=new Array(t.layout.N_THUNKS).fill(null),this.thunkNames=new Array(t.layout.N_THUNKS).fill(null),this.nextThunk=t.firstFreeThunk,this.esp=t.layout.STACK_TOP,this.vtables=new Map,this.objects=new Map,this.comBump=131072,this.onUnimplemented=e=>{throw new Error("Host function not implemented: "+e)},this.apiCount=new Map,this.traceApi=!1}async instantiate(t){let e={...i0,trace:(d,u,f,p,x)=>{this.onTrace&&this.onTrace(d>>>0,u>>>0,f>>>0,p>>>0,x>>>0)},host:(d,u,f,p,x)=>(this.esp=u,this.thunks[d](u,p,x,f)|0)},i=t instanceof WebAssembly.Module?{instance:await WebAssembly.instantiate(t,{env:e})}:await WebAssembly.instantiate(t,{env:e});this.instance=i.instance;let n=i.instance.exports;this.exports=n,this.mem=n.memory,this.__call=n.__call,this.gEsp=n.g_esp,this.gEdx=n.g_edx,this.gSt0=n.g_st0,this.gCw=n.g_cw;let r=n.memory.buffer;this.u8=new Uint8Array(r),this.i8=new Int8Array(r),this.u16=new Uint16Array(r),this.i16=new Int16Array(r),this.u32=new Uint32Array(r),this.i32=new Int32Array(r),this.f32=new Float32Array(r),this.f64=new Float64Array(r),this.view=new DataView(r);let{CODE_MAP:a,MAP_LO:o}=this.layout;for(let[d,u]of this.meta.codeMap)this.u16[a+(d-o)*2>>1]=u;for(let[d,u]of Object.entries(this.meta.thunks)){let f=Number(d);this.thunkNames[f]=u,this.thunks[f]=()=>this.onUnimplemented(u)}for(let d=0;d<this.thunks.length;d++)this.thunks[d]||(this.thunks[d]=()=>this.onUnimplemented("thunk#"+d));let{TIB_BASE:l,STACK_TOP:c,STACK_LOW:h}=this.layout;return this.u32[l>>2]=4294967295,this.u32[l+4>>2]=c,this.u32[l+8>>2]=h,this.u32[l+24>>2]=l,this}bindRaw(t,e,i){let n=this.thunkId(t);this.thunks[n]=i,this.u32[this.layout.POP_TABLE+n*4>>2]=e}thunkId(t){if(!this._ids){this._ids=new Map;for(let[i,n]of Object.entries(this.meta.thunks))this._ids.set(n,Number(i))}let e=this._ids.get(t);if(e===void 0)throw new Error("unknown thunk "+t);return e}api(t,e,i){if(this._ids||this.thunkId(t),!this._ids.has(t))return;let n=this.u32,r=a=>{switch(e){case 0:return i();case 1:return i(n[a+4>>2]);case 2:return i(n[a+4>>2],n[a+8>>2]);case 3:return i(n[a+4>>2],n[a+8>>2],n[a+12>>2]);case 4:return i(n[a+4>>2],n[a+8>>2],n[a+12>>2],n[a+16>>2]);default:{let o=new Array(e);for(let l=0;l<e;l++)o[l]=n[a+4+l*4>>2];return i(...o)}}};this.bindRaw(t,e*4,r)}makeThunk(t,e,i){let n=this.nextThunk++;if(n>=this.thunks.length)throw new Error("out of host thunks");return this.thunks[n]=i,this.thunkNames[n]=t,this.u32[this.layout.POP_TABLE+n*4>>2]=e,this.layout.THUNK_BASE+n}lowAlloc(t){let e=this.comBump+15&-16;if(this.comBump=e+t,this.comBump>983040)throw new Error("COM area full");return e}defineInterface(t,e){let i=this.lowAlloc(e.length*4),n=this.u32;return e.forEach((r,a)=>{let o=t+"::"+(r?r[0]:"slot"+a);if(!r){let u=this.makeThunk(o,0,()=>this.onUnimplemented(o));n[i+a*4>>2]=u;return}let[,l,c]=r,h=this.objects,d=u=>{let f=h.get(n[u+4>>2]);switch(l){case 0:return c(f);case 1:return c(f,n[u+8>>2]);case 2:return c(f,n[u+8>>2],n[u+12>>2]);case 3:return c(f,n[u+8>>2],n[u+12>>2],n[u+16>>2]);default:{let p=new Array(l);for(let x=0;x<l;x++)p[x]=n[u+8+x*4>>2];return c(f,...p)}}};n[i+a*4>>2]=this.makeThunk(o,(l+1)*4,d)}),this.vtables.set(t,i),i}newObject(t,e,i=0){let n=this.lowAlloc(16+i);return this.u32[n>>2]=this.vtables.get(t),e.addr=n,e.refs=1,this.objects.set(n,e),n}call(t,e=[],i=0,n=0){let r=this.esp,a=r-64&-4;a-=e.length*4;for(let l=0;l<e.length;l++)this.u32[a+l*4>>2]=e[l]>>>0;a-=4,this.u32[a>>2]=0,this.esp=a;let o=this.__call(t,a,0,i,n);return this.esp=r,o}cstr(t){let e=this.u8,i="";for(let n=e[t];n;n=e[++t])i+=String.fromCharCode(n);return i}writeCStr(t,e,i=2147483647){let n=this.u8,r=Math.min(e.length,i-1);for(let a=0;a<r;a++)n[t+a]=e.charCodeAt(a)&255;return n[t+r]=0,r}}});function kd(s,t){let{vfs:e,clock:i}=t,{u8:n,u16:r,u32:a,i32:o}=s,l=new sh(s,s.layout.HEAP_BASE,s.layout.MEM_PAGES*65536);t.heap=l;let c=0,h=new Map,d=256,u=s.lowAlloc(32);s.writeCStr(u,"spel.dat");let f=s.lowAlloc(8),p="KERNEL32.DLL!",x="USER32.DLL!",m="GDI32.DLL!",g="WINMM.DLL!";s.api(p+"GetVersion",0,()=>-1073739260),s.api(p+"GetVersionExA",1,_=>(a[_+4>>2]=4,a[_+8>>2]=10,a[_+12>>2]=67766446,a[_+16>>2]=1,n[_+20]=0,1)),s.api(p+"GetCommandLineA",0,()=>u),s.api(p+"GetStartupInfoA",1,_=>(n.fill(0,_,_+68),a[_>>2]=68,0)),s.api(p+"GetModuleHandleA",1,_=>_?0:4194304),s.api(p+"GetModuleFileNameA",3,(_,C,P)=>s.writeCStr(C,nh+"\\spel.dat",P)),s.api(p+"LoadLibraryA",1,()=>0),s.api(p+"GetProcAddress",2,()=>0),s.api(p+"ExitProcess",1,_=>{throw new Ui(_)}),s.api(p+"TerminateProcess",2,(_,C)=>{throw new Ui(C)}),s.api(p+"GetCurrentProcess",0,()=>4294967295),s.api(p+"GetLastError",0,()=>c),s.api(p+"SetUnhandledExceptionFilter",1,()=>0),s.api(p+"UnhandledExceptionFilter",1,()=>0),s.api(p+"RaiseException",4,_=>{throw new Error("RaiseException "+_.toString(16))}),s.api(p+"RtlUnwind",4,()=>0),s.api(p+"OutputDebugStringA",1,()=>0),s.api(p+"IsBadWritePtr",2,()=>0),s.api(p+"IsBadReadPtr",2,()=>0),s.api(p+"IsBadCodePtr",1,()=>0),s.api(p+"SetHandleCount",1,_=>_),s.api(p+"GetStdHandle",1,_=>16+(_&7)),s.api(p+"SetStdHandle",2,()=>1),s.api(p+"GetEnvironmentStrings",0,()=>f),s.api(p+"GetEnvironmentStringsW",0,()=>f),s.api(p+"FreeEnvironmentStringsA",1,()=>1),s.api(p+"FreeEnvironmentStringsW",1,()=>1),s.api(p+"SetEnvironmentVariableA",2,()=>1),s.api(p+"GetComputerNameA",2,(_,C)=>{let P=s.writeCStr(_,Dt.appName);return a[C>>2]=P,1}),s.api("ADVAPI32.DLL!GetUserNameA",2,(_,C)=>{let P=s.writeCStr(_,Dt.playerDir);return a[C>>2]=P+1,1}),s.api(p+"GetSystemInfo",1,_=>(n.fill(0,_,_+36),a[_+4>>2]=4096,a[_+8>>2]=65536,a[_+12>>2]=2147418111,a[_+16>>2]=1,a[_+20>>2]=1,a[_+24>>2]=586,a[_+28>>2]=65536,0)),s.api(p+"GlobalMemoryStatus",1,_=>(a[_>>2]=32,a[_+4>>2]=50,a[_+8>>2]=256<<20,a[_+12>>2]=128<<20,a[_+16>>2]=512<<20,a[_+20>>2]=256<<20,a[_+24>>2]=2047<<20,a[_+28>>2]=1024<<20,0)),s.api(p+"HeapCreate",3,()=>1),s.api(p+"HeapDestroy",1,()=>1),s.api(p+"HeapAlloc",3,(_,C,P)=>l.alloc(P,(C&8)!==0)),s.api(p+"HeapFree",3,(_,C,P)=>(l.release(P),1)),s.api(p+"HeapReAlloc",4,(_,C,P,O)=>l.realloc(P,O,(C&8)!==0)),s.api(p+"HeapSize",3,(_,C,P)=>l.sizeOf(P)),s.api(p+"LocalAlloc",2,(_,C)=>l.alloc(C,(_&64)!==0)),s.api(p+"LocalFree",1,_=>(l.release(_),0)),s.api(p+"LocalReAlloc",3,(_,C,P)=>l.realloc(_,C,(P&64)!==0)),s.api(p+"VirtualAlloc",4,(_,C)=>_||l.pages(C)),s.api(p+"VirtualFree",3,(_,C,P)=>(P&16384&&C&&n.fill(0,_,_+C),1)),s.api(p+"QueryPerformanceFrequency",1,_=>(a[_>>2]=i.freq,a[_+4>>2]=0,1)),s.api(p+"QueryPerformanceCounter",1,_=>{let C=Math.floor(i.query()*i.freq);return a[_>>2]=C%4294967296,a[_+4>>2]=Math.floor(C/4294967296),1});let w=()=>Math.floor(i.query()*1e3)>>>0;s.api(p+"GetTickCount",0,w),s.api(g+"timeGetTime",0,w);let L=(_,C)=>{r[_>>1]=C.getUTCFullYear(),r[_+2>>1]=C.getUTCMonth()+1,r[_+4>>1]=C.getUTCDay(),r[_+6>>1]=C.getUTCDate(),r[_+8>>1]=C.getUTCHours(),r[_+10>>1]=C.getUTCMinutes(),r[_+12>>1]=C.getUTCSeconds(),r[_+14>>1]=C.getUTCMilliseconds()},b=()=>t.fixedDate?new Date(t.fixedDate):new Date;s.api(p+"GetSystemTime",1,_=>(L(_,b()),0)),s.api(p+"GetLocalTime",1,_=>{let C=b();return L(_,new Date(C.getTime()-C.getTimezoneOffset()*6e4)),0});let M=(_,C)=>{let P=BigInt(Math.floor(C))*10000n+116444736000000000n;a[_>>2]=Number(P&0xFFFFFFFFn),a[_+4>>2]=Number(P>>32n)};s.api(p+"GetSystemTimeAsFileTime",1,_=>(M(_,b().getTime()),0)),s.api(p+"FileTimeToLocalFileTime",2,(_,C)=>(a[C>>2]=a[_>>2],a[C+4>>2]=a[_+4>>2],1)),s.api(p+"FileTimeToSystemTime",2,(_,C)=>{let P=BigInt(a[_+4>>2])<<32n|BigInt(a[_>>2]);return L(C,new Date(Number((P-116444736000000000n)/10000n))),1}),s.api(p+"GetTimeZoneInformation",1,_=>(n.fill(0,_,_+172),0)),s.api(p+"GetACP",0,()=>1252),s.api(p+"GetOEMCP",0,()=>437),s.api(p+"GetCPInfo",2,(_,C)=>(n.fill(0,C,C+18),a[C>>2]=1,n[C+4]=63,1)),s.api(p+"IsValidCodePage",1,()=>1),s.api(p+"IsValidLocale",2,()=>1),s.api(p+"EnumSystemLocalesA",2,()=>1),s.api(p+"GetUserDefaultLCID",0,()=>1043),s.api(p+"GetLocaleInfoA",4,(_,C,P,O)=>(O&&s.writeCStr(P,"",O),1)),s.api(p+"GetLocaleInfoW",4,(_,C,P,O)=>(O&&(r[P>>1]=0),1)),s.api(p+"MultiByteToWideChar",6,(_,C,P,O,F,G)=>{let X=O;if(X===4294967295){for(X=0;n[P+X];)X++;X++}if(!G)return X;X=Math.min(X,G);for(let E=0;E<X;E++)s.view.setUint16(F+E*2,n[P+E],!0);return X}),s.api(p+"WideCharToMultiByte",8,(_,C,P,O,F,G)=>{let X=O;if(X===4294967295){for(X=0;s.view.getUint16(P+X*2,!0);)X++;X++}if(!G)return X;X=Math.min(X,G);for(let E=0;E<X;E++){let I=s.view.getUint16(P+E*2,!0);n[F+E]=I<256?I:63}return X});let T=_=>{let C=0;return _>=65&&_<=90&&(C|=385),_>=97&&_<=122&&(C|=386),_>=48&&_<=57&&(C|=132),(_===32||_>=9&&_<=13)&&(C|=8),_===32&&(C|=64),(_<32||_===127)&&(C|=32),(_>=33&&_<=47||_>=58&&_<=64||_>=91&&_<=96||_>=123&&_<=126)&&(C|=16),(_>=65&&_<=70||_>=97&&_<=102)&&(C|=128),C};s.api(p+"GetStringTypeA",5,(_,C,P,O,F)=>{O===4294967295&&(O=2147483647);for(let G=0;G<O;G++){let X=n[P+G];if(s.view.setUint16(F+G*2,T(X),!0),!X&&O===2147483647)break}return 1}),s.api(p+"GetStringTypeW",4,(_,C,P,O)=>{P===4294967295&&(P=2147483647);for(let F=0;F<P;F++){let G=s.view.getUint16(C+F*2,!0);if(s.view.setUint16(O+F*2,T(G),!0),!G&&P===2147483647)break}return 1});let D=(_,C)=>C&512&&_>=97&&_<=122?_-32:C&256&&_>=65&&_<=90?_+32:_;s.api(p+"LCMapStringA",6,(_,C,P,O,F,G)=>{if(O===4294967295){for(O=0;n[P+O];)O++;O++}if(!G)return O;O=Math.min(O,G);for(let X=0;X<O;X++)n[F+X]=D(n[P+X],C);return O}),s.api(p+"LCMapStringW",6,(_,C,P,O,F,G)=>{if(O===4294967295){for(O=0;s.view.getUint16(P+O*2,!0);)O++;O++}if(!G)return O;O=Math.min(O,G);for(let X=0;X<O;X++)s.view.setUint16(F+X*2,D(s.view.getUint16(P+X*2,!0),C),!0);return O}),s.api(p+"CompareStringA",6,(_,C,P,O,F,G)=>{let X=O===4294967295?s.cstr(P):S(P,O),E=G===4294967295?s.cstr(F):S(F,G),I=C&1?X.toLowerCase():X,Y=C&1?E.toLowerCase():E;return I<Y?1:I>Y?3:2}),s.api(p+"CompareStringW",6,()=>2);function S(_,C){let P="";for(let O=0;O<C;O++)P+=String.fromCharCode(n[_+O]);return P}s.api(p+"CreateFileA",7,(_,C,P,O,F)=>{let G=s.cstr(_),X=(C&1073741824)!==0,E=e.stat(G);if(!E&&(F===3||F===5)&&!e.read(G))return c=2,Mr;if(E&&F===1)return c=80,Mr;let I=d++,Y={path:G,pos:0,write:X,data:null,size:0,stat:e.stat(G)};if(F===2||F===5||!E&&(F===1||F===4))Y.data=new Uint8Array(0),Y.size=0,Y.dirty=!0,X&&F!==4&&e.add(G,Y.data);else{let j=e.stat(G);Y.size=j.size,Y.rangeRead=j.rangeRead||null,Y.data=Y.rangeRead?null:e.read(G),X&&(Y.data=Y.data.slice())}return h.set(I,Y),c=0,I});let R=(_,C,P,O)=>{_.rangeRead?_.rangeRead(C,P,n,O):n.set(_.data.subarray(C,C+P),O)};s.api(p+"ReadFile",5,(_,C,P,O)=>{let F=h.get(_);if(!F)return O&&(a[O>>2]=0),_>=16&&_<24?1:0;let G=Math.max(0,Math.min(P,F.size-F.pos));return G&&R(F,F.pos,G,C),F.pos+=G,O&&(a[O>>2]=G),1}),s.api(p+"WriteFile",5,(_,C,P,O)=>{let F=h.get(_);if(O&&(a[O>>2]=P),!F){if(t.onStdout&&_>=16&&_<24){let X="";for(let E=0;E<P;E++)X+=String.fromCharCode(n[C+E]);t.onStdout(X)}return 1}let G=F.pos+P;if(G>F.data.length){let X=new Uint8Array(Math.max(G,F.data.length*2,256));X.set(F.data.subarray(0,F.size)),F.data=X}return F.data.set(n.subarray(C,C+P),F.pos),F.pos=G,F.size=Math.max(F.size,G),F.dirty=!0,1}),s.api(p+"SetFilePointer",4,(_,C,P,O)=>{let F=h.get(_);if(!F)return Mr;let G=o[s.esp+8>>2],X=O===0?0:O===1?F.pos:F.size;return F.pos=X+G,P&&(a[P>>2]=0),F.pos}),s.api(p+"SetEndOfFile",1,_=>{let C=h.get(_);return C&&(C.size=C.pos,C.dirty=!0),1}),s.api(p+"FlushFileBuffers",1,()=>1),s.api(p+"GetFileType",1,_=>h.has(_)?1:2),s.api(p+"CloseHandle",1,_=>{let C=h.get(_);return C&&(C.dirty&&e.write(C.path,C.data.slice(0,C.size)),h.delete(_)),1}),s.api(p+"GetFileAttributesA",1,_=>e.exists(s.cstr(_))?128:Mr),s.api(p+"GetCurrentDirectoryA",2,(_,C)=>s.writeCStr(C,nh,_)),s.api(p+"GetFullPathNameA",4,(_,C,P,O)=>{let F=s.cstr(_),G=/^[a-zA-Z]:/.test(F)?F:nh+"\\"+F.replace(/^\.\\/,""),X=s.writeCStr(P,G,C);return O&&(a[O>>2]=P+G.lastIndexOf("\\")+1),X}),s.api(p+"GetDriveTypeA",1,_=>(_?s.cstr(_):"C:\\")[0].toUpperCase()==="C"?3:1);let B=new Map,z=(_,C,P)=>{n.fill(0,_,_+320),a[_>>2]=128,a[_+32>>2]=P,s.writeCStr(_+44,C,260)};s.api(p+"FindFirstFileA",2,(_,C)=>{let P=vi(s.cstr(_)),O=new RegExp("^"+P.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$"),F=e.list().filter(X=>O.test(X));if(!F.length)return c=2,Mr;let G=d++;return B.set(G,{list:F,at:1}),z(C,F[0],e.stat(F[0]).size),G}),s.api(p+"FindClose",1,_=>(B.delete(_),1)),s.api(p+"GetPrivateProfileIntA",4,(_,C,P,O)=>{let F=e.iniGet(s.cstr(O),s.cstr(_),s.cstr(C));if(F===null||F==="")return P;let G=parseInt(F,10);return Number.isNaN(G)?0:G}),s.api(p+"GetPrivateProfileStringA",6,(_,C,P,O,F,G)=>{let X=s.cstr(G);if(!_||!C){let I=e.parsedIni(X),Y=_?I.keys(s.cstr(_)):I.sections(),j=O,at=O+F-1;for(let q of Y){if(j+q.length+1>=at)break;j+=s.writeCStr(j,q)+1}return n[j]=0,j-O}let E=e.iniGet(X,s.cstr(_),s.cstr(C));return E===null?E=P?s.cstr(P):"":E.length>=2&&(E[0]==='"'&&E[E.length-1]==='"'||E[0]==="'"&&E[E.length-1]==="'")&&(E=E.slice(1,-1)),F?s.writeCStr(O,E,F):0}),s.api(p+"WritePrivateProfileStringA",4,(_,C,P,O)=>(e.iniSet(s.cstr(O),s.cstr(_),C?s.cstr(C):null,P?s.cstr(P):null),1));let W={proc:0,hwnd:4096,queue:[]};t.win=W;let Z=(_,C=0,P=0)=>W.proc?s.call(W.proc,[W.hwnd,_,C,P]):0;t.sendToWindow=Z,t.postToWindow=(_,C=0,P=0)=>W.queue.push({msg:_,wParam:C,lParam:P}),s.api(x+"RegisterClassA",1,_=>(W.proc=a[_+4>>2],49152)),s.api(x+"CreateWindowExA",12,()=>{let _=W.hwnd;return Z(129,0,0),Z(1,0,0),_}),s.api(x+"ShowWindow",2,()=>(Z(28,1,0),Z(6,1,0),0)),s.api(x+"UpdateWindow",1,()=>1),s.api(x+"MoveWindow",6,()=>1),s.api(x+"LoadIconA",2,()=>8192),s.api(x+"LoadCursorA",2,()=>8193),s.api(x+"SetCursor",1,()=>0),s.api(x+"GetSystemMetrics",1,_=>_===0?t.screen.width:_===1?t.screen.height:0);let V=(_,C,P,O,F)=>{o[_>>2]=C,o[_+4>>2]=P,o[_+8>>2]=O,o[_+12>>2]=F};return s.api(x+"GetClientRect",2,(_,C)=>(V(C,0,0,t.screen.width,t.screen.height),1)),s.api(x+"SetRect",5,(_,C,P,O,F)=>(V(_,C|0,P|0,O|0,F|0),1)),s.api(x+"ClientToScreen",2,()=>1),s.api(x+"ScreenToClient",2,()=>1),s.api(x+"GetCursorPos",1,_=>(o[_>>2]=t.input?t.input.mouseX:0,o[_+4>>2]=t.input?t.input.mouseY:0,1)),s.api(x+"GetAsyncKeyState",1,_=>t.input&&t.input.keyDown(_)?32768:0),s.api(x+"PeekMessageA",5,(_,C,P,O,F)=>{if(!W.queue.length)return 0;let G=F&1?W.queue.shift():W.queue[0];return a[_>>2]=W.hwnd,a[_+4>>2]=G.msg,a[_+8>>2]=G.wParam,a[_+12>>2]=G.lParam,a[_+16>>2]=w(),a[_+20>>2]=0,a[_+24>>2]=0,1}),s.api(x+"TranslateMessage",1,()=>0),s.api(x+"DispatchMessageA",1,_=>Z(a[_+4>>2],a[_+8>>2],a[_+12>>2])),s.api(x+"PostMessageA",4,(_,C,P,O)=>(W.queue.push({msg:C,wParam:P,lParam:O}),1)),s.api(x+"PostQuitMessage",1,_=>(W.queue.push({msg:18,wParam:_,lParam:0}),0)),s.api(x+"DefWindowProcA",4,(_,C)=>(C===16&&Z(2),0)),s.api(x+"WaitMessage",0,()=>1),s.api(x+"BeginPaint",2,()=>0),s.api(x+"EndPaint",2,()=>1),s.api(x+"GetUpdateRect",3,()=>0),s.api(x+"KillTimer",2,()=>1),s.api(x+"MessageBeep",1,()=>1),s.api(x+"MessageBoxExA",5,(_,C,P)=>(t.onMessageBox(s.cstr(P),s.cstr(C)),1)),s.bindRaw(x+"wsprintfA",0,_=>{let C=a[_+4>>2],P=s.cstr(a[_+8>>2]),O=_+12,F=P.replace(/%(-?0?\d*)(l?)([sdxXuc%])/g,(G,X,E,I)=>{if(I==="%")return"%";let Y=a[O>>2];O+=4;let j;I==="s"?j=s.cstr(Y):I==="d"?j=String(Y|0):I==="u"?j=String(Y):I==="x"?j=Y.toString(16):I==="X"?j=Y.toString(16).toUpperCase():j=String.fromCharCode(Y&255);let at=parseInt(X,10);return at&&(j=X[0]==="-"?j.padEnd(at):j.padStart(at,X[0]==="0"?"0":" ")),j});return s.writeCStr(C,F)}),s.api(p+"lstrlenA",1,_=>_?s.cstr(_).length:0),s.api(m+"SetTextColor",2,()=>0),s.api(m+"SetBkColor",2,()=>0),s.api(m+"SetBkMode",2,()=>1),s.api(m+"ExtTextOutA",8,()=>1),s.api(m+"TextOutA",5,()=>1),s.api(m+"SelectObject",2,()=>0),s.api(m+"GetTextExtentPoint32A",4,(_,C,P,O)=>(o[O>>2]=P*8,o[O+4>>2]=16,1)),s.api(g+"mixerGetNumDevs",0,()=>0),s.api(g+"mixerOpen",5,()=>1),s.api(g+"mixerClose",1,()=>0),s.api(g+"mixerGetLineInfoA",3,()=>1),s.api(g+"mixerGetLineControlsA",3,()=>1),s.api(g+"mixerGetControlDetailsA",3,()=>1),s.api(g+"mixerSetControlDetails",3,()=>1),{heap:l,win:W,sendToWindow:Z}}var Mr,nh,sh,to,Od=Zt(()=>{Qa();Za();xe();Mr=4294967295,nh=Dt.gameDir,sh=class{constructor(t,e,i){this.m=t,this.bump=e,this.limit=i,this.free=new Map,this.pageBump=i,this.bytesInUse=0}alloc(t,e=!1){let i=Math.max(16,t+15&-16),n=this.free.get(i),r;if(n&&n.length)r=n.pop(),e&&this.m.u8.fill(0,r,r+i);else if(r=this.bump+16,this.bump=r+i,this.bump>=this.pageBump)throw new Error("out of game memory");return this.m.u32[r-16>>2]=i,this.m.u32[r-12>>2]=t,this.bytesInUse+=i,r}sizeOf(t){return this.m.u32[t-12>>2]}release(t){if(!t)return;let e=this.m.u32[t-16>>2],i=this.free.get(e);i||(i=[],this.free.set(e,i)),i.push(t),this.bytesInUse-=e}realloc(t,e,i=!1){let n=this.m.u32[t-16>>2],r=this.m.u32[t-12>>2];if(Math.max(16,e+15&-16)<=n)return this.m.u32[t-12>>2]=e,i&&e>r&&this.m.u8.fill(0,t+r,t+e),t;let o=this.alloc(e,i);return this.m.u8.copyWithin(o,t,t+Math.min(r,e)),this.release(t),o}pages(t){let e=t+65535&-65536;if(this.pageBump-=e,this.pageBump<=this.bump)throw new Error("out of game memory (pages)");return this.pageBump}},to=class{constructor(){this.seconds=0,this.queries=0,this.freq=1193182}advance(t){this.seconds+=t,this.queries=0}query(){return++this.queries>2e3&&(this.seconds+=5e-4),this.seconds}}});function ni(s,t){let e=new Array(s).fill(null);for(let[i,n,r,a]of t)e[i/4]=[n,r,a];return e}function Bd(s,t){let{u8:e,u16:i,u32:n,i32:r,f32:a}=s,o=t.heap,l=()=>t.render,c=()=>t.audio,h=E=>++E.refs,d=E=>(E.refs--,E.refs<=0&&E.onFree&&E.onFree(),Math.max(E.refs,0)),u=()=>0,f={flags:64,bits:16,r:63488,g:2016,b:31,a:0},p={flags:65,bits:16,r:3840,g:240,b:15,a:61440},x={flags:96,bits:8,r:0,g:0,b:0,a:0},m=()=>t.screen.bits===8?x:f,g=(E,I)=>{n[E>>2]=32,n[E+4>>2]=I.flags,n[E+8>>2]=0,n[E+12>>2]=I.bits,n[E+16>>2]=I.r,n[E+20>>2]=I.g,n[E+24>>2]=I.b,n[E+28>>2]=I.a},w=E=>({flags:n[E+4>>2],bits:n[E+12>>2],r:n[E+16>>2],g:n[E+20>>2],b:n[E+24>>2],a:n[E+28>>2]});class L{constructor(I){Object.assign(this,I),this.ptr=0,this.colorKey=-1,this.attached=[],this.textureId=-1,this.handle=0,this.generation=0}memory(){return this.ptr||(this.pitch=this.width*(this.format.bits>>3)+3&-4,this.ptr=o.alloc(this.pitch*this.height,!0)),this.ptr}free(){this.ptr&&o.release(this.ptr),this.ptr=0,this.textureId>=0&&l()&&l().freeTexture(this),this.handle&&W.delete(this.handle)}}let b="IDirectDrawSurface",M=E=>{let I=new L(E);return s.newObject(b,I),I.onFree=()=>{I.free(),s.objects.delete(I.addr)},I},T=(E,I,Y)=>{let j=n[I+4>>2],at=n[I+104>>2],q=t.screen,et=j&4?n[I+12>>2]:q.width,ct=j&2?n[I+8>>2]:q.height,Tt=m();j&4096&&(Tt=w(I+72));let ut=(at&131072)!==0,Nt=(at&512)!==0;if(at&268435456&&!(at&67108864)&&(t.probeTextures=(t.probeTextures||0)+1,t.probeTextures>256/(Tt.bits>>3)))return t.probeTextures=0,-2005532447;let Ht=M({width:et,height:ct,format:Tt,caps:at,isZ:ut,isPrimary:Nt,backBuffer:!1});if(ut?Ht.format={flags:1024,bits:16,r:0,g:65535,b:0,a:0}:Tt===x&&at&8192&&!Nt&&(t.bufferScreen=Ht),Nt&&j&32&&n[I+20>>2]>0){let kt=M({width:et,height:ct,format:Tt,caps:8196,isZ:!1,isPrimary:!1,backBuffer:!0});Ht.attached.push(kt)}if(j&131072&&at&4194304){let kt=n[I+24>>2],Wt=Ht;Ht.mipLevels=kt;for(let Gt=1;Gt<kt;Gt++){let Ot=Math.max(1,et>>Gt),Qt=Math.max(1,ct>>Gt),ie=M({width:Ot,height:Qt,format:Tt,caps:at,isZ:!1,isPrimary:!1,backBuffer:!1,mipOf:Ht,mipLevel:Gt});Wt.attached.push(ie),Wt=ie}}return n[Y>>2]=Ht.addr,0},D=new Map,S=(E,I,Y,j,at,q)=>{let et=Y?s.objects.get(Y):null,ct=(Ht,kt)=>Ht?{l:r[Ht>>2],t:r[Ht+4>>2],r:r[Ht+8>>2],b:r[Ht+12>>2]}:{l:0,t:0,r:kt.width,b:kt.height},Tt=ct(I,E),ut=E.isPrimary||E.backBuffer||E===t.bufferScreen;if(at&1024){let Ht=n[q+80>>2];return ut&&l()?l().fillScreen(E,Tt,Ht):R(E,Tt,Ht),0}if(!et)return 0;let Nt=ct(j,et);return ut&&l()?(l().blitToScreen(E,Tt,et,Nt,at),0):(B(E,Tt,et,Nt,at),0)},R=(E,I,Y)=>{let j=E.memory(),at=E.pitch;for(let q=I.t;q<I.b;q++)E.format.bits===8?e.fill(Y,j+q*at+I.l,j+q*at+I.r):i.fill(Y,j+q*at+I.l*2>>1,j+q*at+I.r*2>>1);E.generation++},B=(E,I,Y,j,at)=>{let q=E.memory(),et=Y.memory(),ct=I.r-I.l,Tt=I.b-I.t,ut=j.r-j.l,Nt=j.b-j.t;if(ct<=0||Tt<=0||ut<=0||Nt<=0)return;let Ht=(at&32768)!==0,kt=Y.colorKey&65535,Wt=Y.format.bits>>3;if(ct===ut&&Tt===Nt&&!Ht){let Gt=ct*Wt;for(let Ot=0;Ot<Tt;Ot++){let Qt=q+(I.t+Ot)*E.pitch+I.l*Wt,ie=et+(j.t+Ot)*Y.pitch+j.l*Wt;e.copyWithin(Qt,ie,ie+Gt)}}else if(Wt===1){let Gt=kt&255,Ot=Math.floor(ut*65536/ct),Qt=Math.floor(Nt*65536/Tt);for(let ie=0;ie<Tt;ie++){let be=j.t+Math.floor(((Qt>>1)+ie*Qt)/65536),oe=q+(I.t+ie)*E.pitch+I.l,_e=et+be*Y.pitch+j.l;for(let U=0;U<ct;U++){let Re=e[_e+Math.floor(((Ot>>1)+U*Ot)/65536)];(!Ht||Re!==Gt)&&(e[oe+U]=Re)}}}else for(let Gt=0;Gt<Tt;Gt++){let Ot=j.t+Math.floor(Gt*Nt/Tt),Qt=q+(I.t+Gt)*E.pitch+I.l*2>>1,ie=et+Ot*Y.pitch+j.l*2>>1;for(let be=0;be<ct;be++){let oe=i[ie+Math.floor(be*ut/ct)];(!Ht||oe!==kt)&&(i[Qt+be]=oe)}}E.generation++};s.defineInterface(b,ni(36,[[0,"QueryInterface",2,(E,I,Y)=>{if(n[I>>2]===eo.IDirect3DTexture2){let at=E.textureObj;return at||(at={surface:E},s.newObject("IDirect3DTexture2",at),at.refs=0,E.textureObj=at),at.refs++,n[Y>>2]=at.addr,0}return E.refs++,n[Y>>2]=E.addr,0}],[4,"AddRef",0,h],[8,"Release",0,d],[12,"AddAttachedSurface",1,(E,I)=>(E.attached.push(s.objects.get(I)),0)],[20,"Blt",5,S],[44,"Flip",2,E=>(t.onFlip&&t.onFlip(),0)],[48,"GetAttachedSurface",2,(E,I,Y)=>{let j=n[I>>2],at=E.attached.find(q=>j&4?q.backBuffer:!0);return at?(at.refs++,n[Y>>2]=at.addr,0):-2005532417}],[68,"GetDC",1,(E,I)=>(n[I>>2]=12288,0)],[84,"GetPixelFormat",1,(E,I)=>(g(I,E.format),0)],[88,"GetSurfaceDesc",1,(E,I)=>(E.memory(),n[I+4>>2]=4111,n[I+8>>2]=E.height,n[I+12>>2]=E.width,n[I+16>>2]=E.pitch,n[I+36>>2]=E.ptr,g(I+72,E.format),n[I+104>>2]=E.caps,0)],[96,"IsLost",0,u],[100,"Lock",4,(E,I,Y)=>{let j=E.memory();return n[Y+4>>2]=4111,n[Y+8>>2]=E.height,n[Y+12>>2]=E.width,n[Y+16>>2]=E.pitch,n[Y+36>>2]=I?j+r[I+4>>2]*E.pitch+r[I>>2]*(E.format.bits>>3):j,g(Y+72,E.format),n[Y+104>>2]=E.caps,D.set(E.addr,!0),0}],[104,"ReleaseDC",1,u],[108,"Restore",0,u],[112,"SetClipper",1,u],[116,"SetColorKey",2,(E,I,Y)=>(E.colorKey=Y?n[Y>>2]:-1,0)],[124,"SetPalette",1,u],[128,"Unlock",1,E=>(E.generation++,0)]])),s.defineInterface("IDirectDrawPalette",ni(7,[[8,"Release",0,d],[16,"GetEntries",4,(E,I,Y,j,at)=>(e.copyWithin(at,E.ptr+Y*4,E.ptr+(Y+j)*4),0)],[24,"SetEntries",4,(E,I,Y,j,at)=>(e.copyWithin(E.ptr+Y*4,at,at+j*4),l()&&l().setPalette&&l().setPalette(e.subarray(E.ptr,E.ptr+1024)),0)]]));let z=[[0,"QueryInterface",2,(E,I,Y)=>{let j=n[I>>2];return j===eo.IDirect3D2?(n[Y>>2]=t.d3d.addr,0):j===eo.IDirectDraw2?(n[Y>>2]=t.dd2.addr,0):-2147467262}],[4,"AddRef",0,h],[8,"Release",0,d],[20,"CreatePalette",4,(E,I,Y,j)=>{let at={ptr:o.alloc(1024,!0)};return e.copyWithin(at.ptr,Y,Y+1024),s.newObject("IDirectDrawPalette",at),t.palette=at,n[j>>2]=at.addr,0}],[24,"CreateSurface",3,T],[32,"EnumDisplayModes",4,()=>0],[80,"SetCooperativeLevel",2,u]];s.defineInterface("IDirectDraw",ni(24,[...z,[84,"SetDisplayMode",3,(E,I,Y)=>(t.screen.width=I,t.screen.height=Y,0)]])),s.defineInterface("IDirectDraw2",ni(24,[...z,[84,"SetDisplayMode",5,(E,I,Y,j)=>(t.screen.width=I,t.screen.height=Y,t.screen.bits=j,0)],[88,"WaitForVerticalBlank",2,u]])),t.dd={},s.newObject("IDirectDraw",t.dd),t.dd2={},s.newObject("IDirectDraw2",t.dd2),s.api("DDRAW.DLL!DirectDrawEnumerateA",2,()=>0),s.api("DDRAW.DLL!DirectDrawCreate",3,(E,I)=>(n[I>>2]=t.dd.addr,0)),s.api("DDRAW.DLL!DirectDrawCreateClipper",3,()=>0);let W=new Map,Z=1,V=new Map,_=1;s.defineInterface("IDirect3DTexture2",ni(6,[[4,"AddRef",0,h],[8,"Release",0,E=>(E.refs--,Math.max(E.refs,0))],[12,"GetHandle",2,(E,I,Y)=>{let j=E.surface;return j.handle||(j.handle=Z++,W.set(j.handle,j)),n[Y>>2]=j.handle,0}],[20,"Load",1,(E,I)=>{let Y=E.surface,j=s.objects.get(I).surface;return Y.width=j.width,Y.height=j.height,Y.format=j.format,Y.source=j,Y.colorKeySource=j,Y.generation++,l()&&l().loadTexture(Y,j),0}]])),s.defineInterface("IDirect3DMaterial2",ni(6,[[8,"Release",0,d],[12,"SetMaterial",1,(E,I)=>(E.diffuse=[a[I+4>>2],a[I+8>>2],a[I+12>>2],a[I+16>>2]],E.ambient=[a[I+20>>2],a[I+24>>2],a[I+28>>2],a[I+32>>2]],0)],[20,"GetHandle",2,(E,I,Y)=>(E.handle||(E.handle=_++,V.set(E.handle,E)),n[Y>>2]=E.handle,0)]]));let C=E=>({x:n[E+4>>2],y:n[E+8>>2],width:n[E+12>>2],height:n[E+16>>2],clipX:a[E+20>>2],clipY:a[E+24>>2],clipW:a[E+28>>2],clipH:a[E+32>>2],minZ:a[E+36>>2],maxZ:a[E+40>>2]});s.defineInterface("IDirect3DViewport2",ni(18,[[8,"Release",0,d],[32,"SetBackground",1,(E,I)=>{let Y=V.get(I);return Y&&Y.diffuse&&l()&&l().setBackground(Y.diffuse),0}],[48,"Clear",3,(E,I,Y,j)=>(l()&&l().clear(j),0)],[68,"SetViewport2",1,(E,I)=>(E.vp=C(I),l()&&l().setViewport(E.vp),0)]]));let P={};s.defineInterface("IDirect3DDevice2",ni(34,[[8,"Release",0,d],[12,"GetCaps",2,(E,I,Y)=>{for(let j of[I,Y]){let at=n[j>>2];e.fill(0,j+4,j+at),n[j+4>>2]=2147483647,n[j+116>>2]=8191,n[j+120>>2]=8191}return P.ramp&&e.fill(0,I+4,I+n[I>>2]),0}],[24,"AddViewport",1,u],[36,"EnumTextureFormats",2,(E,I,Y)=>{let j=s.lowAlloc(108);for(let at of P.ramp?[x]:[f,p])if(e.fill(0,j,j+108),n[j>>2]=108,n[j+4>>2]=4096,n[j+104>>2]=4096,g(j+72,at),!s.call(I,[j,Y]))break;return 0}],[40,"BeginScene",0,()=>(l()&&l().beginScene(),0)],[44,"EndScene",0,()=>(l()&&l().endScene(),0)],[52,"SetCurrentViewport",1,u],[92,"SetRenderState",2,(E,I,Y)=>(I===1&&(t.renderState.texture=Y&&W.get(Y)||null),l()&&l().setRenderState(I,Y),0)],[100,"SetLightState",2,(E,I,Y)=>(l()&&l().setLightState(I,Y),0)],[104,"SetTransform",2,(E,I,Y)=>(l()&&l().setTransform(I,Y),0)],[116,"DrawPrimitive",5,(E,I,Y,j,at)=>(l()&&l().drawPrimitive(I,Y,j,at),0)],[120,"DrawIndexedPrimitive",7,(E,I,Y,j,at,q,et)=>(l()&&l().drawIndexed(I,Y,j,at,q,et),0)]])),t.device=P,t.renderState={texture:null},s.defineInterface("IDirect3D2",ni(9,[[8,"Release",0,d],[12,"EnumDevices",2,u],[20,"CreateMaterial",2,(E,I)=>{let Y={};return s.newObject("IDirect3DMaterial2",Y),n[I>>2]=Y.addr,0}],[24,"CreateViewport",2,(E,I)=>{let Y={};return s.newObject("IDirect3DViewport2",Y),n[I>>2]=Y.addr,0}],[32,"CreateDevice",3,(E,I,Y,j)=>(P.addr||s.newObject("IDirect3DDevice2",P),P.target=s.objects.get(Y),P.ramp=n[I>>2]===eo.IDirect3DRampDevice,l()&&l().setIndexed&&l().setIndexed(P.ramp,t.screen),n[j>>2]=P.addr,0)]])),t.d3d={},s.newObject("IDirect3D2",t.d3d);let O={keyboard:{kind:"keyboard"},mouse:{kind:"mouse"},joystick:{kind:"joystick"}},F={keyboard:286331153,mouse:572662306,joystick:858993459},G="IDirectInputDeviceA";s.defineInterface(G,ni(27,[[0,"QueryInterface",2,(E,I,Y)=>(E.refs++,n[Y>>2]=E.addr,0)],[8,"Release",0,d],[12,"GetCapabilities",1,(E,I)=>{let Y=n[I>>2];if(e.fill(0,I+4,I+Y),n[I+4>>2]=1,E.kind==="joystick"){let j=t.joystickCaps||{devType:1540,axes:2,buttons:4};n[I+8>>2]=j.devType,n[I+12>>2]=j.axes,n[I+16>>2]=j.buttons}else E.kind==="mouse"?(n[I+8>>2]=274,n[I+12>>2]=3,n[I+16>>2]=3):(n[I+8>>2]=771,n[I+16>>2]=101);return 0}],[20,"GetProperty",2,(E,I,Y)=>(I===4&&(r[Y+16>>2]=0,r[Y+20>>2]=65535),0)],[24,"SetProperty",2,u],[28,"Acquire",0,u],[32,"Unacquire",0,u],[36,"GetDeviceState",2,(E,I,Y)=>(t.input?t.input.fillDeviceState(E.kind,Y,I):e.fill(0,Y,Y+I),0)],[44,"SetDataFormat",1,u],[52,"SetCooperativeLevel",2,u],[100,"Poll",0,u]]));for(let E of Object.keys(O))O[E].addrReady=!0;s.defineInterface("IDirectInputA",ni(8,[[8,"Release",0,d],[12,"CreateDevice",3,(E,I,Y)=>{let j=n[I>>2],at=Object.keys(F).find(et=>F[et]===j),q=O[at];return q.addr||s.newObject(G,q),n[Y>>2]=q.addr,0}],[16,"EnumDevices",4,(E,I,Y,j)=>{let at={2:"mouse",3:"keyboard",4:"joystick"}[I];if(!(at&&(at!=="joystick"||t.joystickPresent)))return 0;let et=s.lowAlloc(580);return e.fill(0,et,et+580),n[et>>2]=580,n[et+4>>2]=F[at],s.call(Y,[et,j]),0}]])),t.dinput={},s.newObject("IDirectInputA",t.dinput),s.api("DINPUT.DLL!DirectInputCreateA",4,(E,I,Y)=>(n[Y>>2]=t.dinput.addr,0));let X="IDirectSoundBuffer";s.defineInterface(X,ni(21,[[8,"Release",0,E=>{let I=d(E);return I===0&&E.ptr&&!E.dup&&o.release(E.ptr),I===0&&c()&&c().releaseBuffer(E),I===0&&s.objects.delete(E.addr),I}],[32,"GetFrequency",1,(E,I)=>(n[I>>2]=E.frequency,0)],[36,"GetStatus",1,(E,I)=>(n[I>>2]=c()&&c().isPlaying(E)?1:0,0)],[44,"Lock",7,(E,I,Y,j,at,q,et)=>(E.ptr||(E.ptr=o.alloc(E.size)),n[j>>2]=E.ptr+I,n[at>>2]=Y,q&&(n[q>>2]=0),et&&(n[et>>2]=0),0)],[48,"Play",3,(E,I,Y,j)=>(c()&&!E.primary&&c().play(E,(j&1)!==0),0)],[52,"SetCurrentPosition",1,(E,I)=>(c()&&!E.primary&&c().setPosition(E,I),0)],[56,"SetFormat",1,u],[60,"SetVolume",1,(E,I)=>(E.volume=I|0,c()&&!E.primary&&c().setVolume(E,E.volume),0)],[64,"SetPan",1,(E,I)=>(E.pan=I|0,c()&&!E.primary&&c().setPan(E,E.pan),0)],[68,"SetFrequency",1,(E,I)=>(E.frequency=I||E.baseFrequency,c()&&!E.primary&&c().setFrequency(E,E.frequency),0)],[72,"Stop",0,E=>(c()&&!E.primary&&c().stop(E),0)],[76,"Unlock",4,E=>(c()&&!E.primary&&c().bufferFilled(E),0)]])),s.defineInterface("IDirectSound",ni(11,[[8,"Release",0,d],[12,"CreateSoundBuffer",3,(E,I,Y)=>{let at={primary:(n[I+4>>2]&1)!==0,ptr:0,volume:0,pan:0};if(!at.primary){at.size=n[I+8>>2];let q=n[I+16>>2];at.channels=i[q+2>>1],at.baseFrequency=n[q+4>>2],at.frequency=at.baseFrequency,at.bits=i[q+14>>1]}return s.newObject(X,at),n[Y>>2]=at.addr,0}],[20,"DuplicateSoundBuffer",2,(E,I,Y)=>{let j=s.objects.get(I),at={...j,dup:!0,volume:j.volume,pan:j.pan,source:j.source||j};return delete at.addr,s.newObject(X,at),c()&&c().duplicate(at,j),n[Y>>2]=at.addr,0}],[24,"SetCooperativeLevel",2,u]])),t.dsound={},s.newObject("IDirectSound",t.dsound),s.api("DSOUND.DLL!DirectSoundEnumerateA",2,()=>0),s.api("DSOUND.DLL!DirectSoundCreate",3,(E,I)=>(n[I>>2]=t.dsound.addr,0))}var eo,Vd=Zt(()=>{eo={IDirectDraw2:3014063072,IDirect3D2:1789796033,IDirectDrawSurface2:1468029061,IDirect3DTexture2:2468877570,IDirect3DRampDevice:4060637984,IDirectInputDevice2A:1497687682}});function zd(s,t){let{u32:e}=s,i=s.layout.TIB_BASE;s.bindRaw("hook!longjmp",0,r=>{throw new io(e[r+4>>2],e[r+8>>2]||1)});let n=(r,a,o,l)=>{s.bindRaw("hook!"+r,0,(c,h,d,u)=>{try{return s.__call(a,c,u,h,d)}catch(f){if(!(f instanceof io)||f.buf!==o)throw f;let p=f.buf>>2,x=s.exports;return x.g_ebp.value=e[p],x.g_ebx.value=e[p+1],x.g_edi.value=e[p+2],x.g_esi.value=e[p+3],e[i>>2]=e[p+6],s.esp=e[p+4]+4,s.__call(l,s.esp,f.val,0,0)}})};n("setjmpGuardA",bt(5367712),bt(7652628),bt(5367863)),n("setjmpGuardB",bt(5394880),bt(7652732),bt(5394909)),s.bindRaw("hook!CxxThrowException",8,r=>{let a=e[r+8>>2],o=e[r+4>>2];throw new no(`C++ exception thrown: throwinfo ${a.toString(16)} object ${o.toString(16)} ${s0(s,a,o)}`)});for(let[r,a]of Object.entries(s.meta.hooks))r.startsWith("guard_")&&s.bindRaw("hook!"+r,a.pop,(o,l,c,h)=>{let d=e[i>>2];try{return s.__call(a.addr,o,h,l,c)}catch(u){if(!(u instanceof no))throw u;return console.warn(u.message),e[i>>2]=d,0}})}function s0(s,t,e){return t===bt(5756168)?JSON.stringify(s.cstr(s.u32[e>>2])):""}var io,no,Gd=Zt(()=>{xe();io=class extends Error{constructor(t,e){super("longjmp"),this.buf=t,this.val=e}},no=class extends Error{}});var so,Ji,$e,r0,a0,o0,Hd,jn,ro,Wd=Zt(()=>{Qa();xe();Od();Vd();Gd();so=class extends Error{},Ji={SETTINGS:bt(4492496),INIT_MAIN:bt(4554976),START_GAME:bt(4509536),HANDLE_GAME:bt(4508544),FOG_ZOOM:bt(4528112),COUNT_FRAME:bt(4514176),PUMP:bt(4554784),COP_RADIO:bt(4309328),EXIT_MAIN:bt(4555280)},$e={RUNNING:bt(7321756),COP_RADIO_OBJ:bt(6107416),SETTINGS_OBJ:bt(7316824),PAUSE_KIND:bt(7321816),OVERLAY_STATE:bt(7415676),CLOCK:bt(7415984),CLOCK_RING:bt(7415912),CLOCK_INDEX:bt(7416e3),TRAFFIC_SHARE:4132864,PLAYER_CAR:bt(7322204),NR_OPPONENTS:bt(6105776)},r0=236,a0=7,o0=.0084,Hd=[0,3,11],jn={P:80,ESC:27,J:74,Y:89,N:78},ro=class{constructor(t,e){this.meta=t,this.host=e,this.m=new ja(t),this.clock=new to,e.clock=this.clock,this.ended=!1,this.exitCode=null,this.tickSeconds=e.tickSeconds||1/60,this.clock.seconds=e.clockStart??Date.now()%1e5/1e3+1}async instantiate(t){let{m:e,host:i}=this;await e.instantiate(t),e.f32[$e.TRAFFIC_SHARE>>2]=Math.min(1,this.tickSeconds*25),kd(e,i),Bd(e,i),zd(e,i),e.bindRaw("hook!WinMain",16,c=>{throw this.winMain=[e.u32[c+4>>2],e.u32[c+16>>2]],new so}),this.installPause();let n=Math.fround(this.tickSeconds),r=new Float32Array([n]);new Uint32Array(r.buffer)[0]--;let a=0,o=!1;e.bindRaw("hook!updateClock",0,()=>{let{f32:c}=e,h=$e.CLOCK>>2;c[h+2]=this.clock.seconds;let d=e.u32[$e.CLOCK_RING>>2]>>2,u=e.i32[$e.CLOCK_INDEX>>2];e.i32[$e.CLOCK_INDEX>>2]=u+1&3,c[d+u]=a===0?this.clock.seconds:a===1?o0:n,a++;let f=c[d+u]===n,p=Math.fround(c[d+u]*.5),x=.5;for(let m=1;m<=3;m++)u=u+3&3,m<3&&(x*=.5),c[d+u]!==n&&(f=!1),p=Math.fround(x*c[d+u]+p);return o=!o,c[h+3]=f?o?r[0]:n:p,0}),e.bindRaw("hook!hudDraw",0,(c,h,d,u)=>{let f=i.render;f&&(f.hud=!0),i.hudLayout&&i.hudLayout.apply();let p=e.__call(bt(4739008),c,u,h,d);return i.hudLayout&&i.hudLayout.restore(),f&&(f.hud=!1),p});let l=new Float32Array(16);return e.bindRaw("hook!playerShadow",0,(c,h,d,u)=>{let f=i.render;if(f&&f.beginPlayerShadow){let x=e.u32[bt(7429712)>>2]+e.u32[c+4>>2]*240,m=e.u32[bt(7581904)>>2]+e.view.getInt32(x+36,!0)*169+16;for(let g=0;g<16;g++)l[g]=e.view.getFloat32(m+g*4,!0);f.beginPlayerShadow(l)}let p=e.__call(bt(4470640),c,u,h,d);return f&&f.endPlayerShadow&&f.endPlayerShadow(),p}),e.bindRaw("hook!voiceLists",0,(c,h,d,u)=>{let f=e.__call(bt(4308448),c,u,h,d),p=e.view.getInt32($e.PLAYER_CAR,!0);if(p>=0&&p<a0&&p>e.view.getInt32($e.NR_OPPONENTS,!0)){e.call(bt(4310624),[16],h+r0+p*16);for(let x=0;x<16;x++)e.call(bt(4307408),[p,x,1],h)}return f}),i.installHooks&&i.installHooks(e,this),this}installPause(){let{m:t}=this;t.bindRaw("hook!pauseBegin",0,()=>{let e=t.u32[$e.PAUSE_KIND>>2],i=t.call(bt(5038288),[4]);t.call(bt(5038128),[4,0]);for(let n of Hd)t.call(bt(4490032),[n]);return t.call(bt(4383808)),this.pause={kind:e,volume:i,stage:0,key:-1,scan:0,seen:!1},this.host.onPauseChange&&this.host.onPauseChange(e),0})}pollPause(){let{pause:t}=this,{vk:e}=this.host.input,i=n=>e[n]!==0&&!e[16];if(t.kind===1){if(t.stage===0){i(jn.P)||(t.stage=1);return}if(t.stage===2){if(i(t.key))return;t.stage=1,t.scan=t.key+1}for(let n=t.scan;n<256;n++)if(i(n)){t.key=n,t.stage=2,t.seen=!0;return}t.scan=0,t.seen&&this.endPause();return}if(t.stage===0)i(jn.ESC)||(t.stage=1);else if(t.stage===1){let n=i(jn.J)||i(jn.Y);n&&this.m.call(bt(4509088),[4]),i(jn.ESC)||i(jn.N)?t.stage=2:n&&this.endPause()}else i(jn.ESC)||this.endPause()}endPause(){let{m:t,pause:e}=this;t.u32[$e.OVERLAY_STATE>>2]=1;for(let i of Hd)t.call(bt(4490144),[i]);t.call(bt(4383904)),t.call(bt(5038128),[4,e.volume]),t.call(bt(4876352),[],$e.CLOCK),this.pause=null,this.host.onPauseChange&&this.host.onPauseChange(0)}get overlayState(){return this.m.u32[$e.OVERLAY_STATE>>2]}boot(){let{m:t}=this;try{t.__call(this.meta.entry,t.layout.STACK_TOP-64,0,0,0)}catch(e){if(!(e instanceof so))throw e}t.esp=t.layout.STACK_TOP-256,t.call(Ji.SETTINGS,[1],$e.SETTINGS_OBJ),t.call(Ji.INIT_MAIN,this.winMain),t.call(Ji.START_GAME),this.m.esp=t.layout.STACK_TOP-256}tick(t){let{m:e}=this;if(this.ended)return!1;try{if(this.pause)return this.clock.advance(t),this.pollPause(),!0;if(this.clock.advance(t),!e.u32[$e.RUNNING>>2])return this.finish();if(e.call(Ji.HANDLE_GAME),e.call(Ji.FOG_ZOOM),e.call(Ji.COUNT_FRAME),e.call(Ji.PUMP)!==0)return this.finish();e.call(Ji.COP_RADIO,[],$e.COP_RADIO_OBJ)}catch(i){if(i instanceof Ui)return this.ended=!0,this.exitCode=i.code,!1;throw i}return!0}finish(){let{m:t}=this;this.ended=!0;try{t.call(Ji.EXIT_MAIN)}catch(e){if(!(e instanceof Ui))throw e;this.exitCode=e.code}return!1}}});function l0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ff(){let s=Lr("canvas");return s.style.display="block",s}function Dr(...s){let t="THREE."+s.shift();Gs?Gs("log",t,...s):console.log(t,...s)}function Nf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Nf(s);let t="THREE."+s.shift();if(Gs)Gs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=Nf(s);let t="THREE."+s.shift();if(Gs)Gs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ss(...s){let t=s.join(" ");t in Xd||(Xd[t]=!0,Ut(...s))}function Uf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function wn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function h0(s,t){return(s%t+t)%t}function ah(s,t,e){return(1-e)*s+e*t}function Oi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function u0(){let s={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(n.r=sn(n.r),n.g=sn(n.g),n.b=sn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xi?Ir:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ei]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:Yd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Yd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),s}function sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}function dh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function vh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=n.x*Math.abs(ts.x)+n.y*Math.abs(ts.y)+n.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function A0(s,t,e,i,n,r,a,o){let l;if(t.side===ke?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Fn,o),l===null)return null;So.copy(o),So.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:s}}function bo(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,xo),s.getVertexPosition(l,yo),s.getVertexPosition(c,_o);let h=A0(s,t,e,i,xo,yo,_o,af);if(h){let d=new Q;bn.getBarycoord(af,xo,yo,_o,d),n&&(h.uv=bn.getInterpolatedAttribute(n,o,l,c,d,new Yt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new Yt)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Q,materialIndex:0};bn.getNormal(xo,yo,_o,u.normal),h.face=u,h.barycoord=d}return h}function hs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(of(n))n.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(of(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let i=hs(s[e]);for(let n in i)t[n]=i[n]}return t}function of(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function R0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}function ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Eh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function L0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function D0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Vf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=L0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function lf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function nu(s,t,e,i){let n=G0(i);switch(e){case Zh:return s*t;case Zs:return s*t/n.components*n.byteLength;case xl:return s*t/n.components*n.byteLength;case On:return s*t*2/n.components*n.byteLength;case yl:return s*t*2/n.components*n.byteLength;case Jh:return s*t*3/n.components*n.byteLength;case We:return s*t*4/n.components*n.byteLength;case _l:return s*t*4/n.components*n.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:case wl:return Math.max(s,16)*Math.max(t,8)/4;case vl:case bl:return Math.max(s,8)*Math.max(t,8)/2;case Ml:case Tl:case Al:case Cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case El:case ia:case Rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case na:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(s){switch(s){case Oe:case qh:return{byteLength:1,components:1};case Ks:case Yh:case Ci:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Ai:case pl:case hi:return{byteLength:4,components:1};case Kh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var uf,Dh,df,Xr,ff,qs,Fn,ke,Hi,Qe,Ys,Fh,Nh,Uh,nl,an,pf,mf,gf,xf,qr,Yr,sl,rl,Kr,$r,al,ol,ll,cl,hl,yf,_f,vf,Sf,Co,Ro,Io,zs,Po,Lo,Do,Fo,kh,bf,wf,ci,Oh,Bh,Vh,zh,Gh,Hh,Wh,Xh,Nn,cs,ul,dl,Zr,rs,Bi,No,ue,Mf,Jr,ye,fl,Un,Oe,qh,Yh,Ks,pl,Ai,hi,Ci,ml,gl,$s,Kh,$h,Zh,Jh,We,Vi,kn,Zs,xl,On,yl,_l,jr,Qr,ta,ea,vl,Sl,bl,wl,Ml,Tl,El,Al,Cl,ia,Rl,Il,Pl,Ll,Dl,Fl,Nl,Ul,kl,Ol,Bl,Vl,zl,Gl,Hl,Wl,Xl,ql,Yl,Kl,na,$l,Rr,Uo,Eo,Ah,Ch,Rh,Ih,Tf,jh,Ef,xi,ai,Ei,Ir,re,Ao,Af,Cf,Rf,If,Zl,Pf,Lf,Jl,Df,Qh,sa,Bn,Ti,Pr,Xd,Gs,kf,zi,ze,rh,ko,Yt,Gi,Q,oh,qd,Vt,lh,Yd,Kd,Jt,As,Oo,d0,Hs,f0,hh,Je,pe,Bo,Ue,Mn,Vo,ee,Cs,Si,p0,m0,xn,ao,si,$d,Zd,Tn,Fr,g0,Jd,Rs,ji,oo,Tr,x0,y0,jd,Qd,tf,ef,_0,Is,uh,gi,ns,v0,Ws,Of,yn,lo,$t,Ge,En,bi,Qi,fh,tn,Ps,Ls,nf,ph,mh,gh,xh,yh,_h,bn,An,en,wi,co,Ds,Fs,Ns,_n,vn,Qn,Er,ho,uo,ts,Ae,fo,S0,Ne,Nr,Ur,mi,b0,Ar,Sh,Cn,w0,pi,bh,Us,ri,Cr,Fe,je,kr,Ke,as,wh,M0,T0,Mi,E0,os,nn,Mh,po,mo,zo,Or,sf,es,go,rf,xo,yo,_o,Th,vo,af,So,He,Rn,is,C0,wo,Br,Vr,In,Go,zr,Xs,Gr,Bf,I0,P0,oi,rn,Ho,Wo,Pn,Xo,qo,Yo,Ko,li,Ln,$o,Zo,Jo,Hr,Dn,jo,Qo,zf,tl,Mo,To,ki,ls,Sn,cf,hf,Ze,Wr,Os,Bs,el,il,eu,F0,iu,N0,U0,k0,O0,B0,V0,z0,Ph,ge,Fb,Lh,su=Zt(()=>{uf=0,Dh=1,df=2,Xr=1,ff=2,qs=3,Fn=0,ke=1,Hi=2,Qe=0,Ys=1,Fh=2,Nh=3,Uh=4,nl=5,an=100,pf=101,mf=102,gf=103,xf=104,qr=200,Yr=201,sl=202,rl=203,Kr=204,$r=205,al=206,ol=207,ll=208,cl=209,hl=210,yf=211,_f=212,vf=213,Sf=214,Co=0,Ro=1,Io=2,zs=3,Po=4,Lo=5,Do=6,Fo=7,kh=0,bf=1,wf=2,ci=0,Oh=1,Bh=2,Vh=3,zh=4,Gh=5,Hh=6,Wh=7,Xh=300,Nn=301,cs=302,ul=303,dl=304,Zr=306,rs=1e3,Bi=1001,No=1002,ue=1003,Mf=1004,Jr=1005,ye=1006,fl=1007,Un=1008,Oe=1009,qh=1010,Yh=1011,Ks=1012,pl=1013,Ai=1014,hi=1015,Ci=1016,ml=1017,gl=1018,$s=1020,Kh=35902,$h=35899,Zh=1021,Jh=1022,We=1023,Vi=1026,kn=1027,Zs=1028,xl=1029,On=1030,yl=1031,_l=1033,jr=33776,Qr=33777,ta=33778,ea=33779,vl=35840,Sl=35841,bl=35842,wl=35843,Ml=36196,Tl=37492,El=37496,Al=37488,Cl=37489,ia=37490,Rl=37491,Il=37808,Pl=37809,Ll=37810,Dl=37811,Fl=37812,Nl=37813,Ul=37814,kl=37815,Ol=37816,Bl=37817,Vl=37818,zl=37819,Gl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Kl=36284,na=36285,$l=36286,Rr=2300,Uo=2301,Eo=2302,Ah=2303,Ch=2400,Rh=2401,Ih=2402,Tf=3200,jh=0,Ef=1,xi="",ai="srgb",Ei="srgb-linear",Ir="linear",re="srgb",Ao=7680,Af=519,Cf=512,Rf=513,If=514,Zl=515,Pf=516,Lf=517,Jl=518,Df=519,Qh=35044,sa=35048,Bn="300 es",Ti=2e3,Pr=2001;Xd={},Gs=null;kf={[Co]:Ro,[Io]:Do,[Po]:Fo,[zs]:Lo,[Ro]:Co,[Do]:Io,[Fo]:Po,[Lo]:zs},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=Math.PI/180,ko=180/Math.PI;Yt=class s{static{s.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),L=Math.sin(w);g=Math.sin(g*w)/L,o=Math.sin(o*w)/L,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class s{static{s.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new Q,qd=new Gi,Vt=class s{static{s.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],w=n[1],L=n[4],b=n[7],M=n[2],T=n[5],D=n[8];return r[0]=a*x+o*w+l*M,r[3]=a*m+o*L+l*T,r[6]=a*g+o*b+l*D,r[1]=c*x+h*w+d*M,r[4]=c*m+h*L+d*T,r[7]=c*g+h*b+d*D,r[2]=u*x+f*w+p*M,r[5]=u*m+f*L+p*T,r[8]=u*g+f*b+p*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new Vt,Yd=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=u0();Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{As===void 0&&(As=Lr("canvas")),As.width=t.width,As.height=t.height;let n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=As}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=sn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sn(e[i]/255)*255):e[i]=sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d0=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ch(n[a].image)):r.push(ch(n[a]))}else r=ch(n);i.url=r}return e||(t.images[this.uuid]=i),i}};f0=0,hh=new Q,Je=class s extends zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Bi,n=Bi,r=ye,a=Un,o=We,l=Oe,c=s.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=wn(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Xh;Je.DEFAULT_ANISOTROPY=1;pe=class s{static{s.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,b=(f+1)/2,M=(g+1)/2,T=(h+u)/4,D=(d+x)/4,S=(p+m)/4;return L>b&&L>M?L<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(L),n=T/i,r=D/i):b>M?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=T/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=D/r,n=S/r),this.set(i,n,r,e),this}let w=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bo=class extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new Je(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Bo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mn=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Vo=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ee=class s{static{s.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,i){let n=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),xn.crossVectors(i,si),xn.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),xn.crossVectors(i,si)),xn.normalize(),ao.crossVectors(si,xn),n[0]=xn.x,n[4]=ao.x,n[8]=si.x,n[1]=xn.y,n[5]=ao.y,n[9]=si.y,n[2]=xn.z,n[6]=ao.z,n[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],w=i[3],L=i[7],b=i[11],M=i[15],T=n[0],D=n[4],S=n[8],R=n[12],B=n[1],z=n[5],W=n[9],Z=n[13],V=n[2],_=n[6],C=n[10],P=n[14],O=n[3],F=n[7],G=n[11],X=n[15];return r[0]=a*T+o*B+l*V+c*O,r[4]=a*D+o*z+l*_+c*F,r[8]=a*S+o*W+l*C+c*G,r[12]=a*R+o*Z+l*P+c*X,r[1]=h*T+d*B+u*V+f*O,r[5]=h*D+d*z+u*_+f*F,r[9]=h*S+d*W+u*C+f*G,r[13]=h*R+d*Z+u*P+f*X,r[2]=p*T+x*B+m*V+g*O,r[6]=p*D+x*z+m*_+g*F,r[10]=p*S+x*W+m*C+g*G,r[14]=p*R+x*Z+m*P+g*X,r[3]=w*T+L*B+b*V+M*O,r[7]=w*D+L*z+b*_+M*F,r[11]=w*S+L*W+b*C+M*G,r[15]=w*R+L*Z+b*P+M*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],w=l*f-c*u,L=o*f-c*d,b=o*u-l*d,M=a*f-c*h,T=a*u-l*h,D=a*d-o*h;return e*(x*w-m*L+g*b)-i*(p*w-m*M+g*T)+n*(p*L-x*M+g*D)-r*(p*b-x*T+m*D)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],w=e*o-i*a,L=e*l-n*a,b=e*c-r*a,M=i*l-n*o,T=i*c-r*o,D=n*c-r*l,S=h*x-d*p,R=h*m-u*p,B=h*g-f*p,z=d*m-u*x,W=d*g-f*x,Z=u*g-f*m,V=w*Z-L*W+b*z+M*B-T*R+D*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/V;return t[0]=(o*Z-l*W+c*z)*_,t[1]=(n*W-i*Z-r*z)*_,t[2]=(x*D-m*T+g*M)*_,t[3]=(u*T-d*D-f*M)*_,t[4]=(l*B-a*Z-c*R)*_,t[5]=(e*Z-n*B+r*R)*_,t[6]=(m*b-p*D-g*L)*_,t[7]=(h*D-u*b+f*L)*_,t[8]=(a*W-o*B+c*S)*_,t[9]=(i*B-e*W-r*S)*_,t[10]=(p*T-x*b+g*w)*_,t[11]=(d*b-h*T-f*w)*_,t[12]=(o*R-a*z-l*S)*_,t[13]=(e*z-i*R+n*S)*_,t[14]=(x*L-p*M-m*w)*_,t[15]=(h*M-d*L+u*w)*_,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,w=l*c,L=l*h,b=l*d,M=i.x,T=i.y,D=i.z;return n[0]=(1-(x+g))*M,n[1]=(f+b)*M,n[2]=(p-L)*M,n[3]=0,n[4]=(f-b)*T,n[5]=(1-(u+g))*T,n[6]=(m+w)*T,n[7]=0,n[8]=(p+L)*D,n[9]=(m-w)*D,n[10]=(1-(u+x))*D,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Cs.set(n[0],n[1],n[2]).length(),o=Cs.set(n[4],n[5],n[6]).length(),l=Cs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,e.setFromRotationMatrix(Si),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ti)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ti)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new Q,Si=new ee,p0=new Q(0,0,0),m0=new Q(1,1,1),xn=new Q,ao=new Q,si=new Q,$d=new ee,Zd=new Gi,Tn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,Jd=new Q,Rs=new Gi,ji=new ee,oo=new Q,Tr=new Q,x0=new Q,y0=new Gi,jd=new Q(1,0,0),Qd=new Q(0,1,0),tf=new Q(0,0,1),ef={type:"added"},_0={type:"removed"},Is={type:"childadded",child:null},uh={type:"childremoved",child:null},gi=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Q,e=new Tn,i=new Gi,n=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ee},normalMatrix:{value:new Vt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Tr,oo,this.up):ji.lookAt(oo,Tr,this.up),this.quaternion.setFromRotationMatrix(ji),n&&(ji.extractRotation(n.matrixWorld),Rs.setFromRotationMatrix(ji),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Is.child=t,this.dispatchEvent(Is),Is.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gi.DEFAULT_UP=new Q(0,1,0);gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ns=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ns;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},lo={h:0,s:0,l:0};$t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=h0(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,n),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return Jt.workingToColorSpace(Ge.copy(this),t),Math.round(jt(Ge.r*255,0,255))*65536+Math.round(jt(Ge.g*255,0,255))*256+Math.round(jt(Ge.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,n=Ge.g,r=Ge.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=ai){Jt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,n=Ge.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(lo);let i=ah(yn.h,lo.h,e),n=ah(yn.s,lo.s,e),r=ah(yn.l,lo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new $t;$t.NAMES=Of;En=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new Q,Qi=new Q,fh=new Q,tn=new Q,Ps=new Q,Ls=new Q,nf=new Q,ph=new Q,mh=new Q,gh=new Q,xh=new pe,yh=new pe,_h=new pe,bn=class s{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bi.subVectors(t,e),n.cross(bi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){bi.subVectors(n,e),Qi.subVectors(i,e),fh.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(Qi),l=bi.dot(fh),c=Qi.dot(Qi),h=Qi.dot(fh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,tn.x),l.addScaledVector(a,tn.y),l.addScaledVector(o,tn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return xh.setScalar(0),yh.setScalar(0),_h.setScalar(0),xh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(t,e,i,n){return bi.subVectors(i,e),Qi.subVectors(t,e),bi.cross(Qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),bi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ps.subVectors(n,i),Ls.subVectors(r,i),ph.subVectors(t,i);let l=Ps.dot(ph),c=Ls.dot(ph);if(l<=0&&c<=0)return e.copy(i);mh.subVectors(t,n);let h=Ps.dot(mh),d=Ls.dot(mh);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ps,a);gh.subVectors(t,r);let f=Ps.dot(gh),p=Ls.dot(gh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ls,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return nf.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(nf,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),ho.subVectors(this.max,Er),Ds.subVectors(t.a,Er),Fs.subVectors(t.b,Er),Ns.subVectors(t.c,Er),_n.subVectors(Fs,Ds),vn.subVectors(Ns,Fs),Qn.subVectors(Ds,Ns);let e=[0,-_n.z,_n.y,0,-vn.z,vn.y,0,-Qn.z,Qn.y,_n.z,0,-_n.x,vn.z,0,-vn.x,Qn.z,0,-Qn.x,-_n.y,_n.x,0,-vn.y,vn.x,0,-Qn.y,Qn.x,0];return!vh(e,Ds,Fs,Ns,ho)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Ds,Fs,Ns,ho))?!1:(uo.crossVectors(_n,vn),e=[uo.x,uo.y,uo.z],vh(e,Ds,Fs,Ns,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},en=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],wi=new Q,co=new An,Ds=new Q,Fs=new Q,Ns=new Q,_n=new Q,vn=new Q,Qn=new Q,Er=new Q,ho=new Q,uo=new Q,ts=new Q;Ae=new Q,fo=new Yt,S0=0,Ne=class extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ur=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}},mi=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=new An,Ar=new Q,Sh=new Q,Cn=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Sh)),this.expandByPoint(Ar.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w0=0,pi=new ee,bh=new gi,Us=new Q,ri=new An,Cr=new An,Fe=new Q,je=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mi(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(ri.min,Cr.min),ri.expandByPoint(Fe),Fe.addVectors(ri.max,Cr.max),ri.expandByPoint(Fe)):(ri.expandByPoint(Cr.min),ri.expandByPoint(Cr.max))}ri.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),Fe.add(Us)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new Q,l[S]=new Q;let c=new Q,h=new Q,d=new Q,u=new Yt,f=new Yt,p=new Yt,x=new Q,m=new Q;function g(S,R,B){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,B),u.fromBufferAttribute(r,S),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,B),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let z=1/(f.x*p.y-p.x*f.y);isFinite(z)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(z),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(z),o[S].add(x),o[R].add(x),o[B].add(x),l[S].add(m),l[R].add(m),l[B].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let S=0,R=w.length;S<R;++S){let B=w[S],z=B.start,W=B.count;for(let Z=z,V=z+W;Z<V;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let L=new Q,b=new Q,M=new Q,T=new Q;function D(S){M.fromBufferAttribute(n,S),T.copy(M);let R=o[S];L.copy(R),L.sub(M.multiplyScalar(M.dot(R))).normalize(),b.crossVectors(T,R);let z=b.dot(l[S])<0?-1:1;a.setXYZW(S,L.x,L.y,L.z,z)}for(let S=0,R=w.length;S<R;++S){let B=w[S],z=B.start,W=B.count;for(let Z=z,V=z+W;Z<V;Z+=3)D(t.getX(Z+0)),D(t.getX(Z+1)),D(t.getX(Z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,d=new Q;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ne(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ke=new Q,as=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wh=new Q,M0=new Q,T0=new Vt,Mi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wh.subVectors(i,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(wh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||T0.getNormalMatrix(t),n=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},E0=0,os=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ys,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=$r,this.blendEquation=an,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=new Q,Mh=new Q,po=new Q,mo=new Q,zo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Mh.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Mh).addScaledVector(po,u),f}intersectSphere(t,e){if(t.radius<0)return null;nn.subVectors(t.center,this.origin);let i=nn.dot(this.direction),n=nn.dot(nn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,w=i.y-a.y,L=i.z-a.z,b=Math.abs(l),M=Math.abs(c),T=Math.abs(h),D,S,R,B,z,W,Z,V,_,C,P,O;if(b>=M&&b>=T?(R=l,W=d,_=p,O=g,l>=0?(D=c,S=h,B=u,z=f,Z=x,V=m,C=w,P=L):(D=h,S=c,B=f,z=u,Z=m,V=x,C=L,P=w)):M>=T?(R=c,W=u,_=x,O=w,c>=0?(D=h,S=l,B=f,z=d,Z=m,V=p,C=L,P=g):(D=l,S=h,B=d,z=f,Z=p,V=m,C=g,P=L)):(R=h,W=f,_=m,O=L,h>=0?(D=l,S=c,B=d,z=u,Z=p,V=x,C=g,P=w):(D=c,S=l,B=u,z=d,Z=x,V=p,C=w,P=g)),R===0)return null;let F=D/R,G=S/R,X=1/R,E=B-F*W,I=z-G*W,Y=Z-F*_,j=V-G*_,at=C-F*O,q=P-G*O,et=at*j-q*Y,ct=E*q-I*at,Tt=Y*I-j*E;if(n){if(et<0||ct<0||Tt<0)return null}else if((et<0||ct<0||Tt<0)&&(et>0||ct>0||Tt>0))return null;let ut=et+ct+Tt;if(ut===0)return null;let Nt=X*(et*W+ct*_+Tt*O);return(ut>0?Nt<0:Nt>0)?null:this.at(Nt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Or=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new ee,es=new zo,go=new Cn,rf=new Q,xo=new Q,yo=new Q,_o=new Q,Th=new Q,vo=new Q,af=new Q,So=new Q,He=class extends gi{constructor(t=new je,e=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Th.fromBufferAttribute(d,t),a?vo.addScaledVector(Th,h):vo.addScaledVector(Th.sub(e),h))}e.add(vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(go.containsPoint(es.origin)===!1&&(es.intersectSphere(go,rf)===null||es.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),es.copy(t.ray).applyMatrix4(sf),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],w=Math.max(m.start,f.start),L=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,M=L;b<M;b+=3){let T=o.getX(b),D=o.getX(b+1),S=o.getX(b+2);n=bo(this,g,t,i,c,h,d,T,D,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let w=o.getX(m),L=o.getX(m+1),b=o.getX(m+2);n=bo(this,a,t,i,c,h,d,w,L,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],w=Math.max(m.start,f.start),L=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,M=L;b<M;b+=3){let T=b,D=b+1,S=b+2;n=bo(this,g,t,i,c,h,d,T,D,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let w=m,L=m+1,b=m+2;n=bo(this,a,t,i,c,h,d,w,L,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Rn=class extends Je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ue,h=ue,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},is=new Cn,C0=new Yt(.5,.5),wo=new Q,Br=class{constructor(t=new Mi,e=new Mi,i=new Mi,n=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],w=r[12],L=r[13],b=r[14],M=r[15];if(n[0].setComponents(c-a,f-h,g-p,M-w).normalize(),n[1].setComponents(c+a,f+h,g+p,M+w).normalize(),n[2].setComponents(c+o,f+d,g+x,M+L).normalize(),n[3].setComponents(c-o,f-d,g-x,M-L).normalize(),i)n[4].setComponents(l,u,m,b).normalize(),n[5].setComponents(c-l,f-u,g-m,M-b).normalize();else if(n[4].setComponents(c-l,f-u,g-m,M-b).normalize(),e===Ti)n[5].setComponents(c+l,f+u,g+m,M+b).normalize();else if(e===Pr)n[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=C0.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(wo.x=n.normal.x>0?t.max.x:t.min.x,wo.y=n.normal.y>0?t.max.y:t.min.y,wo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vr=class extends Je{constructor(t=[],e=Nn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends Je{constructor(t,e,i=Ai,n,r,a,o=ue,l=ue,c,h=Vi,d=1){if(h!==Vi&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends In{constructor(t,e=Ai,i=Nn,n,r,a=ue,o=ue,l,c=Vi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xs=class s extends je{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new mi(c,3)),this.setAttribute("normal",new mi(h,3)),this.setAttribute("uv",new mi(d,2));function p(x,m,g,w,L,b,M,T,D,S,R){let B=b/D,z=M/S,W=b/2,Z=M/2,V=T/2,_=D+1,C=S+1,P=0,O=0,F=new Q;for(let G=0;G<C;G++){let X=G*z-Z;for(let E=0;E<_;E++){let I=E*B-W;F[x]=I*w,F[m]=X*L,F[g]=V,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[g]=T>0?1:-1,h.push(F.x,F.y,F.z),d.push(E/D),d.push(1-G/S),P+=1}}for(let G=0;G<S;G++)for(let X=0;X<D;X++){let E=u+X+_*G,I=u+X+_*(G+1),Y=u+(X+1)+_*(G+1),j=u+(X+1)+_*G;l.push(E,I,j),l.push(I,Y,j),O+=6}o.addGroup(f,O,R),f+=O,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gr=class s extends je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let w=g*u-a;for(let L=0;L<c;L++){let b=L*d-r;p.push(b,-w,0),x.push(0,0,1),m.push(L/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let L=w+c*g,b=w+c*(g+1),M=w+1+c*(g+1),T=w+1+c*g;f.push(L,b,T),f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new mi(p,3)),this.setAttribute("normal",new mi(x,3)),this.setAttribute("uv",new mi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};Bf={clone:hs,merge:Xe},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(n.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rn=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ho=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,o=2*e-i;break;case Ih:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,l=2*i-e;break;case Ih:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,L=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+w*a[c+M]+L*a[l+M]+b*a[d+M];return r}},qo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Yo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Pn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,w=d[g],L=d[g+1],b=t*u+p*2,M=h[b],T=h[b+1],D=D0(i,e,w,M,n);r[p]=Vf(D,x,L,T,m)}return r}};li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Eh(t.settings)&&(i.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Eh(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&c0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Eh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Uo;Ln=class extends li{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Rr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;$o=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};$o.prototype.ValueTypeName="color";Zo=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Zo.prototype.ValueTypeName="number";Jo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hr=class extends li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;Dn=class extends li{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Rr;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;jo=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};jo.prototype.ValueTypeName="vector";Qo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new Qo,tl=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";Mo=new Q,To=new Gi,ki=new Q,ls=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,To,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,To,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Mo,To,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,To,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sn=new Q,cf=new Yt,hf=new Yt,Ze=class extends ls{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Sn.x,Sn.y).multiplyScalar(-t/Sn.z),Sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sn.x,Sn.y).multiplyScalar(-t/Sn.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wr=class extends ls{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=-90,Bs=1,el=class extends gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(Os,Bs,t,e);n.layers=this.layers,this.add(n);let r=new Ze(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},il=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},eu="\\[\\]\\.:\\/",F0=new RegExp("["+eu+"]","g"),iu="[^"+eu+"]",N0="[^"+eu.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",iu),k0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),V0=new RegExp("^"+U0+k0+O0+B0+"$"),z0=["material","materials","bones","map"],Ph=class{constructor(t,e,i){let n=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);z0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Ph;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Fb=new Float32Array(1),Lh=class s{static{s.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function cp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}function Ey(s,t,e,i,n,r){let a=new $t(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(w){let L=w.isScene===!0?w.background:null;if(L&&L.isTexture){let b=w.backgroundBlurriness>0;L=t.get(L,b)}return L}function p(w){let L=!1,b=f(w);b===null?m(a,o):b&&b.isColor&&(m(b,1),L=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,L){let b=f(L);b&&(b.isCubeTexture||b.mapping===Zr)?(c===void 0&&(c=new He(new Xs(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:hs(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(L.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=Jt.getTransfer(b.colorSpace)!==re,(h!==b||d!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new He(new Gr(2,2),new oi({name:"BackgroundMaterial",uniforms:hs(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,L){w.getRGB(jl,tu(s)),e.buffers.color.setClear(jl.r,jl.g,jl.b,L,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,L=1){a.set(w),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Ay(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(z,W,Z,V,_){let C=!1,P=d(z,V,Z,W);r!==P&&(r=P,c(r.object)),C=f(z,V,Z,_),C&&p(z,V,Z,_),_!==null&&t.update(_,s.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,b(z,W,Z,V),_!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(_).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function d(z,W,Z,V){let _=V.wireframe===!0,C=i[W.id];C===void 0&&(C={},i[W.id]=C);let P=z.isInstancedMesh===!0?z.id:0,O=C[P];O===void 0&&(O={},C[P]=O);let F=O[Z.id];F===void 0&&(F={},O[Z.id]=F);let G=F[_];return G===void 0&&(G=u(l()),F[_]=G),G}function u(z){let W=[],Z=[],V=[];for(let _=0;_<e;_++)W[_]=0,Z[_]=0,V[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:V,object:z,attributes:{},index:null}}function f(z,W,Z,V){let _=r.attributes,C=W.attributes,P=0,O=Z.getAttributes();for(let F in O)if(O[F].location>=0){let X=_[F],E=C[F];if(E===void 0&&(F==="instanceMatrix"&&z.instanceMatrix&&(E=z.instanceMatrix),F==="instanceColor"&&z.instanceColor&&(E=z.instanceColor)),X===void 0||X.attribute!==E||E&&X.data!==E.data)return!0;P++}return r.attributesNum!==P||r.index!==V}function p(z,W,Z,V){let _={},C=W.attributes,P=0,O=Z.getAttributes();for(let F in O)if(O[F].location>=0){let X=C[F];X===void 0&&(F==="instanceMatrix"&&z.instanceMatrix&&(X=z.instanceMatrix),F==="instanceColor"&&z.instanceColor&&(X=z.instanceColor));let E={};E.attribute=X,X&&X.data&&(E.data=X.data),_[F]=E,P++}r.attributes=_,r.attributesNum=P,r.index=V}function x(){let z=r.newAttributes;for(let W=0,Z=z.length;W<Z;W++)z[W]=0}function m(z){g(z,0)}function g(z,W){let Z=r.newAttributes,V=r.enabledAttributes,_=r.attributeDivisors;Z[z]=1,V[z]===0&&(s.enableVertexAttribArray(z),V[z]=1),_[z]!==W&&(s.vertexAttribDivisor(z,W),_[z]=W)}function w(){let z=r.newAttributes,W=r.enabledAttributes;for(let Z=0,V=W.length;Z<V;Z++)W[Z]!==z[Z]&&(s.disableVertexAttribArray(Z),W[Z]=0)}function L(z,W,Z,V,_,C,P){P===!0?s.vertexAttribIPointer(z,W,Z,_,C):s.vertexAttribPointer(z,W,Z,V,_,C)}function b(z,W,Z,V){x();let _=V.attributes,C=Z.getAttributes(),P=W.defaultAttributeValues;for(let O in C){let F=C[O];if(F.location>=0){let G=_[O];if(G===void 0&&(O==="instanceMatrix"&&z.instanceMatrix&&(G=z.instanceMatrix),O==="instanceColor"&&z.instanceColor&&(G=z.instanceColor)),G!==void 0){let X=G.normalized,E=G.itemSize,I=t.get(G);if(I===void 0)continue;let Y=I.buffer,j=I.type,at=I.bytesPerElement,q=j===s.INT||j===s.UNSIGNED_INT||G.gpuType===pl;if(G.isInterleavedBufferAttribute){let et=G.data,ct=et.stride,Tt=G.offset;if(et.isInstancedInterleavedBuffer){for(let ut=0;ut<F.locationSize;ut++)g(F.location+ut,et.meshPerAttribute);z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ut=0;ut<F.locationSize;ut++)L(F.location+ut,E/F.locationSize,j,X,ct*at,(Tt+E/F.locationSize*ut)*at,q)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)g(F.location+et,G.meshPerAttribute);z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<F.locationSize;et++)m(F.location+et);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let et=0;et<F.locationSize;et++)L(F.location+et,E/F.locationSize,j,X,E*at,E/F.locationSize*et*at,q)}}else if(P!==void 0){let X=P[O];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(F.location,X);break;case 3:s.vertexAttrib3fv(F.location,X);break;case 4:s.vertexAttrib4fv(F.location,X);break;default:s.vertexAttrib1fv(F.location,X)}}}}w()}function M(){R();for(let z in i){let W=i[z];for(let Z in W){let V=W[Z];for(let _ in V){let C=V[_];for(let P in C)h(C[P].object),delete C[P];delete V[_]}}delete i[z]}}function T(z){if(i[z.id]===void 0)return;let W=i[z.id];for(let Z in W){let V=W[Z];for(let _ in V){let C=V[_];for(let P in C)h(C[P].object),delete C[P];delete V[_]}}delete i[z.id]}function D(z){for(let W in i){let Z=i[W];for(let V in Z){let _=Z[V];if(_[z.id]===void 0)continue;let C=_[z.id];for(let P in C)h(C[P].object),delete C[P];delete _[z.id]}}}function S(z){for(let W in i){let Z=i[W],V=z.isInstancedMesh===!0?z.id:0,_=Z[V];if(_!==void 0){for(let C in _){let P=_[C];for(let O in P)h(P[O].object),delete P[O];delete _[C]}delete Z[V],Object.keys(Z).length===0&&delete i[W]}}}function R(){B(),a=!0,r!==n&&(r=n,c(r.object))}function B(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:B,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Cy(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ry(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(D){return!(D!==We&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let S=D===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Oe&&D!==hi&&!S&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:b,maxSamples:M,samples:T}}function Iy(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Mi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,L=w*4,b=g.clippingState||null;l.value=b,b=h(p,u,L,f);for(let M=0;M!==L;++M)b[M]=e[M];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let L=0,b=f;L!==x;++L,b+=4)a.copy(d[L]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ny(s){let t=[],e=[],i=s,n=s-js+1+Py;for(let r=0;r<n;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,p=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let g=0;g<d;g++){let w=g%3*2/3-1,L=g>2?0:-1,b=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];p.set(b,f*u*g);for(let M=0;M<u;M++){let T=h[M*2]*2-1,D=h[M*2+1]*2-1;g===0?us.set(1,D,T):g===1?us.set(-T,1,-D):g===2?us.set(-T,D,1):g===3?us.set(-1,D,-T):g===4?us.set(-T,-1,D):us.set(T,D,-1),us.toArray(x,(g*u+M)*f)}}let m=new je;m.setAttribute("position",new Ne(p,f)),m.setAttribute("outputDirection",new Ne(x,f)),e.push(new He(m,null)),i>js&&i--}return{lodMeshes:e,sizeLods:t}}function Hf(s,t,e){let i=new Ue(s,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Js(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Uy(s,t,e){return new oi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Dy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function ky(s,t,e){return new oi({name:"SphericalGaussianBlur",defines:{SAMPLES:Ly,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Wf(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Xf(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function nc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Oy(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ul||f===dl)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ec(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,p=f===ul||f===dl,x=f===Nn||f===cs;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new tc(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return p&&w&&w.height>0||x&&w&&l(w)?(i===null&&(i=new tc(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ul?u.mapping=Nn:f===dl&&(u.mapping=cs),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function By(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ss("WebGLRenderer: "+i+" extension not supported."),n}}}function Vy(s,t,e,i){let n={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete n[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let w=f.array;x=f.version;for(let L=0,b=w.length;L<b;L+=3){let M=w[L+0],T=w[L+1],D=w[L+2];u.push(M,T,T,D,D,M)}}else{let w=p.array;x=p.version;for(let L=0,b=w.length/3-1;L<b;L+=3){let M=L+0,T=L+1,D=L+2;u.push(M,T,T,D,D,M)}}let m=new(p.count>=65535?Ur:Nr)(u,1);m.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function zy(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hy(s,t,e){let i=new WeakMap,n=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],L=0;f===!0&&(L=1),p===!0&&(L=2),x===!0&&(L=3);let b=o.attributes.position.count*L,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*M*4*d),D=new Mn(T,b,M,d);D.type=hi,D.needsUpdate=!0;let S=L*4;for(let B=0;B<d;B++){let z=m[B],W=g[B],Z=w[B],V=b*M*4*B;for(let _=0;_<z.count;_++){let C=_*S;f===!0&&(n.fromBufferAttribute(z,_),T[V+C+0]=n.x,T[V+C+1]=n.y,T[V+C+2]=n.z,T[V+C+3]=0),p===!0&&(n.fromBufferAttribute(W,_),T[V+C+4]=n.x,T[V+C+5]=n.y,T[V+C+6]=n.z,T[V+C+7]=0),x===!0&&(n.fromBufferAttribute(Z,_),T[V+C+8]=n.x,T[V+C+9]=n.y,T[V+C+10]=n.z,T[V+C+11]=Z.itemSize===4?n.w:1)}}u={count:d,texture:D,size:new Yt(b,M)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Wy(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function qy(s,t,e,i,n,r){let a=new Ue(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new je;c.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mi([0,2,0,0,2,0],2));let h=new rn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new He(c,h),u=new Wr(-1,1,1,-1,0,1),f=null,p=null,x=!1,m,g=null,w=[],L=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(b,M)}},this.setEffects=function(b){w=b,L=w.length>0&&w[0].isRenderPass===!0;let M=a.width,T=a.height;w.length>0&&o===null&&(o=new Ue(M,T,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(M,T,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<w.length;D++){let S=w[D];S.setSize&&S.setSize(M,T)}},this.begin=function(b,M){if(x||b.toneMapping===ci&&w.length===0)return!1;if(g=M,M!==null){let T=M.width,D=M.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return L===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ci,!0},this.hasRenderPass=function(){return L},this.end=function(b,M){b.toneMapping=m,x=!0;let T=a,D=o;for(let S=0;S<w.length;S++){let R=w[S];R.enabled!==!1&&(R.render(b,D,T,M),R.needsSwap!==!1&&(T=D,D=D===o?l:o))}if(f!==b.outputColorSpace||p!==b.toneMapping){f=b.outputColorSpace,p=b.toneMapping,h.defines={},Jt.getTransfer(f)===re&&(h.defines.SRGB_TRANSFER="");let S=Xy[p];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(g),b.render(d,u),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}function tr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=qf[n];if(r===void 0&&(r=new Float32Array(n),qf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function sc(s,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Yy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function $y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Jy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Zf.set(i),s.uniformMatrix2fv(this.addr,!1,Zf),Pe(e,i)}}function jy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;$f.set(i),s.uniformMatrix3fv(this.addr,!1,$f),Pe(e,i)}}function Qy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Kf.set(i),s.uniformMatrix4fv(this.addr,!1,Kf),Pe(e,i)}}function t_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function s_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function l_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(uu.compareFunction=e.isReversedDepthBuffer()?Jl:Zl,r=uu):r=up,e.setTexture2D(t||r,n)}function c_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||fp,n)}function h_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||pp,n)}function u_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||dp,n)}function d_(s){switch(s){case 5126:return Yy;case 35664:return Ky;case 35665:return $y;case 35666:return Zy;case 35674:return Jy;case 35675:return jy;case 35676:return Qy;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return i_;case 35669:case 35673:return n_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(s,t){s.uniform1fv(this.addr,t)}function p_(s,t){let e=tr(t,this.size,2);s.uniform2fv(this.addr,e)}function m_(s,t){let e=tr(t,this.size,3);s.uniform3fv(this.addr,e)}function g_(s,t){let e=tr(t,this.size,4);s.uniform4fv(this.addr,e)}function x_(s,t){let e=tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function y_(s,t){let e=tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function __(s,t){let e=tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function v_(s,t){s.uniform1iv(this.addr,t)}function S_(s,t){s.uniform2iv(this.addr,t)}function b_(s,t){s.uniform3iv(this.addr,t)}function w_(s,t){s.uniform4iv(this.addr,t)}function M_(s,t){s.uniform1uiv(this.addr,t)}function T_(s,t){s.uniform2uiv(this.addr,t)}function E_(s,t){s.uniform3uiv(this.addr,t)}function A_(s,t){s.uniform4uiv(this.addr,t)}function C_(s,t,e){let i=this.cache,n=t.length,r=sc(e,n);Ie(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uu:a=up;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function R_(s,t,e){let i=this.cache,n=t.length,r=sc(e,n);Ie(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||fp,r[a])}function I_(s,t,e){let i=this.cache,n=t.length,r=sc(e,n);Ie(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||pp,r[a])}function P_(s,t,e){let i=this.cache,n=t.length,r=sc(e,n);Ie(i,r)||(s.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||dp,r[a])}function L_(s){switch(s){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return y_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return w_;case 5125:return M_;case 36294:return T_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}function Jf(s,t){s.seq.push(t),s.map[t.id]=t}function D_(s,t,e){let i=s.name,n=i.length;for(cu.lastIndex=0;;){let r=cu.exec(i),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Jf(e,c===void 0?new du(o,s,t):new fu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new pu(o),Jf(e,d)),e=d}}}function jf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function U_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function k_(s){Jt._getMatrix(Qf,Jt.workingColorSpace,s);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Ir:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function tp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+U_(s.getShaderSource(t),o)}else return r}function O_(s,t){let e=k_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V_(s,t){let e=B_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function z_(){Jt.getLuminanceCoefficients(Ql);let s=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function H_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function oa(s){return s!==""}function ep(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ip(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function mu(s){return s.replace(X_,Y_)}function Y_(s,t){let e=qt[t];if(e===void 0){let i=q_.get(t);if(i!==void 0)e=qt[i],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return mu(e)}function np(s){return s.replace(K_,$_)}function $_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function sp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J_(s){return Z_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Q_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":j_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}function ev(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function nv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iv[s.combine]||"ENVMAP_BLENDING_NONE"}function sv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function rv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=J_(e),c=Q_(e),h=ev(e),d=nv(e),u=sv(e),f=G_(e),p=H_(r),x=n.createProgram(),m,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(m=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?qt.tonemapping_pars_fragment:"",e.toneMapping!==ci?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=mu(a),a=ep(a,e),a=ip(a,e),o=mu(o),o=ep(o,e),o=ip(o,e),a=np(a),o=np(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Bn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let L=w+m+a,b=w+g+o,M=jf(n,n.VERTEX_SHADER,L),T=jf(n,n.FRAGMENT_SHADER,b);n.attachShader(x,M),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function D(z){if(s.debug.checkShaderErrors){let W=n.getProgramInfoLog(x)||"",Z=n.getShaderInfoLog(M)||"",V=n.getShaderInfoLog(T)||"",_=W.trim(),C=Z.trim(),P=V.trim(),O=!0,F=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,M,T);else{let G=tp(n,M,"vertex"),X=tp(n,T,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+_+`
`+G+`
`+X)}else _!==""?Ut("WebGLProgram: Program Info Log:",_):(C===""||P==="")&&(F=!1);F&&(z.diagnostics={runnable:O,programLog:_,vertexShader:{log:C,prefix:m},fragmentShader:{log:P,prefix:g}})}n.deleteShader(M),n.deleteShader(T),S=new Qs(n,x),R=W_(n,x)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=n.getProgramParameter(x,F_)),B},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}function ov(s){return s===On||s===ia||s===na}function lv(s,t,e,i,n,r){let a=new Fr,o=new gu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,R,B,z,W,Z){let V=z.fog,_=W.geometry,C=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,P=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,O=t.get(S.envMap||C,P),F=O&&O.mapping===Zr?O.image.height:null,G=f[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&Ut("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let X=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,E=X!==void 0?X.length:0,I=0;_.morphAttributes.position!==void 0&&(I=1),_.morphAttributes.normal!==void 0&&(I=2),_.morphAttributes.color!==void 0&&(I=3);let Y,j,at,q;if(G){let de=Xi[G];Y=de.vertexShader,j=de.fragmentShader}else{Y=S.vertexShader,j=S.fragmentShader;let de=o.getVertexShaderStage(S),ne=o.getFragmentShaderStage(S);o.update(S,de,ne),at=de.id,q=ne.id}let et=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Tt=W.isInstancedMesh===!0,ut=W.isBatchedMesh===!0,Nt=!!S.map,Ht=!!S.matcap,kt=!!O,Wt=!!S.aoMap,Gt=!!S.lightMap,Ot=!!S.bumpMap&&S.wireframe===!1,Qt=!!S.normalMap,ie=!!S.displacementMap,be=!!S.emissiveMap,oe=!!S.metalnessMap,_e=!!S.roughnessMap,U=S.anisotropy>0,Re=S.clearcoat>0,ae=S.dispersion>0,A=S.retroreflectivity>0,y=S.iridescence>0,H=S.sheen>0,J=S.transmission>0,it=U&&!!S.anisotropyMap,lt=Re&&!!S.clearcoatMap,ht=Re&&!!S.clearcoatNormalMap,nt=Re&&!!S.clearcoatRoughnessMap,rt=y&&!!S.iridescenceMap,dt=y&&!!S.iridescenceThicknessMap,It=H&&!!S.sheenColorMap,gt=H&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Pt=!!S.specularColorMap,Ft=!!S.specularIntensityMap,zt=J&&!!S.transmissionMap,k=J&&!!S.thicknessMap,pt=!!S.gradientMap,st=!!S.alphaMap,mt=S.alphaTest>0,vt=!!S.alphaHash,ot=!!S.extensions,Lt=ci;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Lt=s.toneMapping);let Ct={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:j,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:ut,batchingColor:ut&&W._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&W.instanceColor!==null,instancingMorph:Tt&&W.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:Ht,envMap:kt,envMapMode:kt&&O.mapping,envMapCubeUVHeight:F,aoMap:Wt,lightMap:Gt,bumpMap:Ot,normalMap:Qt,displacementMap:ie,emissiveMap:be,normalMapObjectSpace:Qt&&S.normalMapType===Ef,normalMapTangentSpace:Qt&&S.normalMapType===jh,packedNormalMap:Qt&&S.normalMapType===jh&&ov(S.normalMap.format),metalnessMap:oe,roughnessMap:_e,anisotropy:U,anisotropyMap:it,clearcoat:Re,clearcoatMap:lt,clearcoatNormalMap:ht,clearcoatRoughnessMap:nt,dispersion:ae,retroreflection:A,iridescence:y,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:H,sheenColorMap:It,sheenRoughnessMap:gt,specularMap:ft,specularColorMap:Pt,specularIntensityMap:Ft,transmission:J,transmissionMap:zt,thicknessMap:k,gradientMap:pt,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:vt,combine:S.combine,mapUv:Nt&&p(S.map.channel),aoMapUv:Wt&&p(S.aoMap.channel),lightMapUv:Gt&&p(S.lightMap.channel),bumpMapUv:Ot&&p(S.bumpMap.channel),normalMapUv:Qt&&p(S.normalMap.channel),displacementMapUv:ie&&p(S.displacementMap.channel),emissiveMapUv:be&&p(S.emissiveMap.channel),metalnessMapUv:oe&&p(S.metalnessMap.channel),roughnessMapUv:_e&&p(S.roughnessMap.channel),anisotropyMapUv:it&&p(S.anisotropyMap.channel),clearcoatMapUv:lt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(S.sheenRoughnessMap.channel),specularMapUv:ft&&p(S.specularMap.channel),specularColorMapUv:Pt&&p(S.specularColorMap.channel),specularIntensityMapUv:Ft&&p(S.specularIntensityMap.channel),transmissionMapUv:zt&&p(S.transmissionMap.channel),thicknessMapUv:k&&p(S.thicknessMap.channel),alphaMapUv:st&&p(S.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(Qt||U),vertexNormals:!!_.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!_.attributes.uv&&(Nt||st),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||_.attributes.normal===void 0&&Qt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:I,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:Z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:be&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hi,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ot&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&S.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function m(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)R.push(B),R.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(g(R,S),w(R,S),R.push(s.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function g(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numSunLights),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numSunLightShadows),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function w(S,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function L(S){let R=f[S.type],B;if(R){let z=Xi[R];B=Bf.clone(z.uniforms)}else B=S.uniforms;return B}function b(S,R){let B=h.get(R);return B!==void 0?++B.usedTimes:(B=new rv(s,R,S,n),c.push(B),h.set(R,B)),B}function M(S){if(--S.usedTimes===0){let R=c.indexOf(S);c[R]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function T(S){o.remove(S)}function D(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:L,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:D}}function cv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function hv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function rp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ap(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let w=s[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=p,w.materialVariant=a(u),w.groupOrder=x,w.renderOrder=u.renderOrder,w.z=m,w.group=g),t++,w}function l(u,f,p,x,m,g,w){w.reversedDepth===!0&&(m=-m);let L=o(u,f,p,x,m,g);p.transmission>0?i.push(L):p.transparent===!0?n.push(L):e.push(L)}function c(u,f,p,x,m,g){let w=o(u,f,p,x,m,g);p.transmission>0?i.unshift(w):p.transparent===!0?n.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||hv),i.length>1&&i.sort(f||rp),n.length>1&&n.sort(f||rp)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function uv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ap,s.set(i,[a])):n>=r.length?(a=new ap,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new $t};break;case"SpotLight":e={position:new Q,direction:new Q,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return s[t.id]=e,e}}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function mv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gv(s){let t=new dv,e=fv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let n=new Q,r=new ee,a=new ee;function o(c){let h=0,d=0,u=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,w=0,L=0,b=0,M=0,T=0,D=0,S=0,R=0,B=0;c.sort(mv);for(let W=0,Z=c.length;W<Z;W++){let V=c[W],_=V.color,C=V.intensity,P=V.distance,O=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===On?O=V.shadow.map.texture:O=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=_.r*C,d+=_.g*C,u+=_.b*C;else if(V.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(V.sh.coefficients[F],C);B++}else if(V.isSunLight){let F=t.get(V);if(F.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,X=e.get(V);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=O;let E=G.getViewportCount();for(let I=0;I<E;I++)i.sunShadowMatrix[x+I]=G.getMatrix(I),i.sunShadowCascade[x+I]=G._cascadeData[I];x+=E,p++}i.sun[f]=F,f++}else if(V.isDirectionalLight){let F=t.get(V);if(F.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,X=e.get(V);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=V.shadow.matrix,M++}i.directional[m]=F,m++}else if(V.isSpotLight){let F=t.get(V);F.position.setFromMatrixPosition(V.matrixWorld),F.color.copy(_).multiplyScalar(C),F.distance=P,F.coneCos=Math.cos(V.angle),F.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),F.decay=V.decay,i.spot[w]=F;let G=V.shadow;if(V.map&&(i.spotLightMap[S]=V.map,S++,G.updateMatrices(V),V.castShadow&&R++),i.spotLightMatrix[w]=G.matrix,V.castShadow){let X=e.get(V);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[w]=X,i.spotShadowMap[w]=O,D++}w++}else if(V.isRectAreaLight){let F=t.get(V);F.color.copy(_).multiplyScalar(C),F.halfWidth.set(V.width*.5,0,0),F.halfHeight.set(0,V.height*.5,0),i.rectArea[L]=F,L++}else if(V.isPointLight){let F=t.get(V);if(F.color.copy(V.color).multiplyScalar(V.intensity),F.distance=V.distance,F.decay=V.decay,V.castShadow){let G=V.shadow,X=e.get(V);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=V.shadow.matrix,T++}i.point[g]=F,g++}else if(V.isHemisphereLight){let F=t.get(V);F.skyColor.copy(V.color).multiplyScalar(C),F.groundColor.copy(V.groundColor).multiplyScalar(C),i.hemi[b]=F,b++}}L>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let z=i.hash;(z.sunLength!==f||z.directionalLength!==m||z.pointLength!==g||z.spotLength!==w||z.rectAreaLength!==L||z.hemiLength!==b||z.numSunShadows!==p||z.numDirectionalShadows!==M||z.numPointShadows!==T||z.numSpotShadows!==D||z.numSpotMaps!==S||z.numLightProbes!==B)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=L,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=B,z.sunLength=f,z.directionalLength=m,z.pointLength=g,z.spotLength=w,z.rectAreaLength=L,z.hemiLength=b,z.numSunShadows=p,z.numDirectionalShadows=M,z.numPointShadows=T,z.numSpotShadows=D,z.numSpotMaps=S,z.numLightProbes=B,i.version=pv++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let w=0,L=c.length;w<L;w++){let b=c[w];if(b.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function op(s){let t=new gv(s),e=[],i=[],n=[];function r(u){d.camera=u,e.length=0,i.length=0,n.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){n.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function xv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new op(s),t.set(n,[o])):r>=a.length?(o=new op(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function bv(s,t,e){let i=new Br,n=new Yt,r=new Yt,a=new pe,o=new Ho,l=new Wo,c={},h=e.maxTextureSize,d={[Fn]:ke,[ke]:Fn,[Hi]:Hi},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let g=this.type;this.render=function(T,D,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ff&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let R=s.getRenderTarget(),B=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Qe),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=g!==this.type;Z&&D.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(_=>_.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,_=T.length;V<_;V++){let C=T[V],P=C.shadow;if(P===void 0){Ut("WebGLShadowMap:",C,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;n.copy(P.mapSize);let O=P.getFrameExtents();n.multiply(O),r.copy(P.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,P.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,P.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=F,P.map===null||Z===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===qs){if(C.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ue(n.x,n.y,{format:On,type:Ci,minFilter:ye,magFilter:ye,generateMipmaps:!1}),P.map.texture.name=C.name+".shadowMap",P.map.depthTexture=new In(n.x,n.y,hi),P.map.depthTexture.name=C.name+".shadowMapDepth",P.map.depthTexture.format=Vi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ue,P.map.depthTexture.magFilter=ue}else C.isPointLight?(P.map=new ec(n.x),P.map.depthTexture=new Go(n.x,Ai)):(P.map=new Ue(n.x,n.y),P.map.depthTexture=new In(n.x,n.y,Ai)),P.map.depthTexture.name=C.name+".shadowMap",P.map.depthTexture.format=Vi,this.type===Xr?(P.map.depthTexture.compareFunction=F?Jl:Zl,P.map.depthTexture.minFilter=ye,P.map.depthTexture.magFilter=ye):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ue,P.map.depthTexture.magFilter=ue);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==n.x||P.map.height!==n.y)&&P.map.setSize(n.x,n.y);let G=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();C.isPointLight!==!0&&P.updateMatrices(C,S);for(let X=0;X<G;X++){let E=P.getCamera(X);if(C.isPointLight){let I=P.camera,Y=P.matrix,j=C.distance||I.far;j!==I.far&&(I.far=j,I.updateProjectionMatrix()),aa.setFromMatrixPosition(C.matrixWorld),I.position.copy(aa),hu.copy(I.position),hu.add(vv[X]),I.up.copy(Sv[X]),I.lookAt(hu),I.updateMatrixWorld(),Y.makeTranslation(-aa.x,-aa.y,-aa.z),lp.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),P._frustum.setFromProjectionMatrix(lp,I.coordinateSystem,I.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,X),s.clear();else{X===0&&(s.setRenderTarget(P.map),s.clear());let I=P.getViewport(X);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),W.viewport(a)}i=P.getFrustum(X),b(D,S,E,C,this.type)}P.isPointLightShadow!==!0&&this.type===qs&&w(P,S),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,B,z)};function w(T,D){let S=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ue(n.x,n.y,{format:On,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(D,null,S,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(D,null,S,f,x,null)}function L(T,D,S,R){let B=null,z=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)B=z;else if(B=S.isPointLight===!0?l:o,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let W=B.uuid,Z=D.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let _=V[Z];_===void 0&&(_=B.clone(),V[Z]=_,D.addEventListener("dispose",M)),B=_}if(B.visible=D.visible,B.wireframe=D.wireframe,R===qs?B.side=D.shadowSide!==null?D.shadowSide:D.side:B.side=D.shadowSide!==null?D.shadowSide:d[D.side],B.alphaMap=D.alphaMap,B.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,B.map=D.map,B.clipShadows=D.clipShadows,B.clippingPlanes=D.clippingPlanes,B.clipIntersection=D.clipIntersection,B.displacementMap=D.displacementMap,B.displacementScale=D.displacementScale,B.displacementBias=D.displacementBias,B.wireframeLinewidth=D.wireframeLinewidth,B.linewidth=D.linewidth,S.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let W=s.properties.get(B);W.light=S}return B}function b(T,D,S,R,B){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===qs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let Z=t.update(T),V=T.material;if(Array.isArray(V)){let _=Z.groups;for(let C=0,P=_.length;C<P;C++){let O=_[C],F=V[O.materialIndex];if(F&&F.visible){let G=L(T,F,R,B);T.onBeforeShadow(s,T,D,S,Z,G,O),s.renderBufferDirect(S,null,Z,G,T,O),T.onAfterShadow(s,T,D,S,Z,G,O)}}}else if(V.visible){let _=L(T,V,R,B);T.onBeforeShadow(s,T,D,S,Z,_,null),s.renderBufferDirect(S,null,Z,_,T,null),T.onAfterShadow(s,T,D,S,Z,_,null)}}let W=T.children;for(let Z=0,V=W.length;Z<V;Z++)b(W[Z],D,S,R,B)}function M(T){T.target.removeEventListener("dispose",M);for(let S in c){let R=c[S],B=T.target.uuid;B in R&&(R[B].dispose(),delete R[B])}}}function wv(s,t){function e(){let k=!1,pt=new pe,st=null,mt=new pe(0,0,0,0);return{setMask:function(vt){st!==vt&&!k&&(s.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){k=vt},setClear:function(vt,ot,Lt,Ct,de){de===!0&&(vt*=Ct,ot*=Ct,Lt*=Ct),pt.set(vt,ot,Lt,Ct),mt.equals(pt)===!1&&(s.clearColor(vt,ot,Lt,Ct),mt.copy(pt))},reset:function(){k=!1,st=null,mt.set(-1,0,0,0)}}}function i(){let k=!1,pt=!1,st=null,mt=null,vt=null;return{setReversed:function(ot){if(pt!==ot){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let Ct=vt;vt=null,this.setClear(Ct)}},getReversed:function(){return pt},setTest:function(ot){ot?et(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(ot){st!==ot&&!k&&(s.depthMask(ot),st=ot)},setFunc:function(ot){if(pt&&(ot=kf[ot]),mt!==ot){switch(ot){case Co:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Io:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case Po:s.depthFunc(s.EQUAL);break;case Lo:s.depthFunc(s.GEQUAL);break;case Do:s.depthFunc(s.GREATER);break;case Fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=ot}},setLocked:function(ot){k=ot},setClear:function(ot){vt!==ot&&(vt=ot,pt&&(ot=1-ot),s.clearDepth(ot))},reset:function(){k=!1,st=null,mt=null,vt=null,pt=!1}}}function n(){let k=!1,pt=null,st=null,mt=null,vt=null,ot=null,Lt=null,Ct=null,de=null;return{setTest:function(ne){k||(ne?et(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!k&&(s.stencilMask(ne),pt=ne)},setFunc:function(ne,_i,Fi){(st!==ne||mt!==_i||vt!==Fi)&&(s.stencilFunc(ne,_i,Fi),st=ne,mt=_i,vt=Fi)},setOp:function(ne,_i,Fi){(ot!==ne||Lt!==_i||Ct!==Fi)&&(s.stencilOp(ne,_i,Fi),ot=ne,Lt=_i,Ct=Fi)},setLocked:function(ne){k=ne},setClear:function(ne){de!==ne&&(s.clearStencil(ne),de=ne)},reset:function(){k=!1,pt=null,st=null,mt=null,vt=null,ot=null,Lt=null,Ct=null,de=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,w=null,L=null,b=null,M=null,T=null,D=null,S=new $t(0,0,0),R=0,B=!1,z=null,W=null,Z=null,V=null,_=null,C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=O>=2);let G=null,X={},E=s.getParameter(s.SCISSOR_BOX),I=s.getParameter(s.VIEWPORT),Y=new pe().fromArray(E),j=new pe().fromArray(I);function at(k,pt,st,mt){let vt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(k,ot),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<st;Lt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(pt+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return ot}let q={};q[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(zs),Ot(!1),Qt(Dh),et(s.CULL_FACE),Wt(Qe);function et(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function ct(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Tt(k,pt){return u[k]!==pt?(s.bindFramebuffer(k,pt),u[k]=pt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function ut(k,pt){let st=p,mt=!1;if(k){st=f.get(pt),st===void 0&&(st=[],f.set(pt,st));let vt=k.textures;if(st.length!==vt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Lt=vt.length;ot<Lt;ot++)st[ot]=s.COLOR_ATTACHMENT0+ot;st.length=vt.length,mt=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,mt=!0);mt&&s.drawBuffers(st)}function Nt(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let Ht={[an]:s.FUNC_ADD,[pf]:s.FUNC_SUBTRACT,[mf]:s.FUNC_REVERSE_SUBTRACT};Ht[gf]=s.MIN,Ht[xf]=s.MAX;let kt={[qr]:s.ZERO,[Yr]:s.ONE,[sl]:s.SRC_COLOR,[Kr]:s.SRC_ALPHA,[hl]:s.SRC_ALPHA_SATURATE,[ll]:s.DST_COLOR,[al]:s.DST_ALPHA,[rl]:s.ONE_MINUS_SRC_COLOR,[$r]:s.ONE_MINUS_SRC_ALPHA,[cl]:s.ONE_MINUS_DST_COLOR,[ol]:s.ONE_MINUS_DST_ALPHA,[yf]:s.CONSTANT_COLOR,[_f]:s.ONE_MINUS_CONSTANT_COLOR,[vf]:s.CONSTANT_ALPHA,[Sf]:s.ONE_MINUS_CONSTANT_ALPHA};function Wt(k,pt,st,mt,vt,ot,Lt,Ct,de,ne){if(k===Qe){m===!0&&(ct(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),k!==nl){if(k!==g||ne!==B){if((w!==an||M!==an)&&(s.blendEquation(s.FUNC_ADD),w=an,M=an),ne)switch(k){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fh:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nh:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",k);break}L=null,b=null,T=null,D=null,S.set(0,0,0),R=0,g=k,B=ne}return}vt=vt||pt,ot=ot||st,Lt=Lt||mt,(pt!==w||vt!==M)&&(s.blendEquationSeparate(Ht[pt],Ht[vt]),w=pt,M=vt),(st!==L||mt!==b||ot!==T||Lt!==D)&&(s.blendFuncSeparate(kt[st],kt[mt],kt[ot],kt[Lt]),L=st,b=mt,T=ot,D=Lt),(Ct.equals(S)===!1||de!==R)&&(s.blendColor(Ct.r,Ct.g,Ct.b,de),S.copy(Ct),R=de),g=k,B=!1}function Gt(k,pt){k.side===Hi?ct(s.CULL_FACE):et(s.CULL_FACE);let st=k.side===ke;pt&&(st=!st),Ot(st),k.blending===Ys&&k.transparent===!1?Wt(Qe):Wt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let mt=k.stencilWrite;o.setTest(mt),mt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(k){z!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),z=k)}function Qt(k){k!==uf?(et(s.CULL_FACE),k!==W&&(k===Dh?s.cullFace(s.BACK):k===df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),W=k}function ie(k){k!==Z&&(P&&s.lineWidth(k),Z=k)}function be(k,pt,st){k?(et(s.POLYGON_OFFSET_FILL),(V!==pt||_!==st)&&(V=pt,_=st,a.getReversed()&&(pt=-pt),s.polygonOffset(pt,st))):ct(s.POLYGON_OFFSET_FILL)}function oe(k){k?et(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function _e(k){k===void 0&&(k=s.TEXTURE0+C-1),G!==k&&(s.activeTexture(k),G=k)}function U(k,pt,st){st===void 0&&(G===null?st=s.TEXTURE0+C-1:st=G);let mt=X[st];mt===void 0&&(mt={type:void 0,texture:void 0},X[st]=mt),(mt.type!==k||mt.texture!==pt)&&(G!==st&&(s.activeTexture(st),G=st),s.bindTexture(k,pt||q[k]),mt.type=k,mt.texture=pt)}function Re(){let k=X[G];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(k){Bt("WebGLState:",k)}}function A(){try{s.compressedTexImage3D(...arguments)}catch(k){Bt("WebGLState:",k)}}function y(){try{s.texSubImage2D(...arguments)}catch(k){Bt("WebGLState:",k)}}function H(){try{s.texSubImage3D(...arguments)}catch(k){Bt("WebGLState:",k)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Bt("WebGLState:",k)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Bt("WebGLState:",k)}}function lt(){try{s.texStorage2D(...arguments)}catch(k){Bt("WebGLState:",k)}}function ht(){try{s.texStorage3D(...arguments)}catch(k){Bt("WebGLState:",k)}}function nt(){try{s.texImage2D(...arguments)}catch(k){Bt("WebGLState:",k)}}function rt(){try{s.texImage3D(...arguments)}catch(k){Bt("WebGLState:",k)}}function dt(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function It(k,pt){d[k]!==pt&&(s.pixelStorei(k,pt),d[k]=pt)}function gt(k){Y.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function ft(k){j.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Pt(k,pt){let st=c.get(pt);st===void 0&&(st=new WeakMap,c.set(pt,st));let mt=st.get(k);mt===void 0&&(mt=s.getUniformBlockIndex(pt,k.name),st.set(k,mt))}function Ft(k,pt){let mt=c.get(pt).get(k);l.get(pt)!==mt&&(s.uniformBlockBinding(pt,mt,k.__bindingPointIndex),l.set(pt,mt))}function zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,X={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,w=null,L=null,b=null,M=null,T=null,D=null,S=new $t(0,0,0),R=0,B=!1,z=null,W=null,Z=null,V=null,_=null,Y.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:ct,bindFramebuffer:Tt,drawBuffers:ut,useProgram:Nt,setBlending:Wt,setMaterial:Gt,setFlipSided:Ot,setCullFace:Qt,setLineWidth:ie,setPolygonOffset:be,setScissorTest:oe,activeTexture:_e,bindTexture:U,unbindTexture:Re,compressedTexImage2D:ae,compressedTexImage3D:A,texImage2D:nt,texImage3D:rt,pixelStorei:It,getParameter:dt,updateUBOMapping:Pt,uniformBlockBinding:Ft,texStorage2D:lt,texStorage3D:ht,texSubImage2D:y,texSubImage3D:H,compressedTexSubImage2D:J,compressedTexSubImage3D:it,scissor:gt,viewport:ft,reset:zt}}function Mv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,y){return p?new OffscreenCanvas(A,y):Lr("canvas")}function m(A,y,H){let J=1,it=ae(A);if((it.width>H||it.height>H)&&(J=H/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(J*it.width),ht=Math.floor(J*it.height);u===void 0&&(u=x(lt,ht));let nt=y?x(lt,ht):u;return nt.width=lt,nt.height=ht,nt.getContext("2d").drawImage(A,0,0,lt,ht),Ut("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+lt+"x"+ht+")."),nt}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function g(A){return A.generateMipmaps}function w(A){s.generateMipmap(A)}function L(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,y,H,J,it,lt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;J&&(ht=t.get("EXT_texture_norm16"),ht||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=y;if(y===s.RED&&(H===s.FLOAT&&(nt=s.R32F),H===s.HALF_FLOAT&&(nt=s.R16F),H===s.UNSIGNED_BYTE&&(nt=s.R8),H===s.UNSIGNED_SHORT&&ht&&(nt=ht.R16_EXT),H===s.SHORT&&ht&&(nt=ht.R16_SNORM_EXT)),y===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.R8UI),H===s.UNSIGNED_SHORT&&(nt=s.R16UI),H===s.UNSIGNED_INT&&(nt=s.R32UI),H===s.BYTE&&(nt=s.R8I),H===s.SHORT&&(nt=s.R16I),H===s.INT&&(nt=s.R32I)),y===s.RG&&(H===s.FLOAT&&(nt=s.RG32F),H===s.HALF_FLOAT&&(nt=s.RG16F),H===s.UNSIGNED_BYTE&&(nt=s.RG8),H===s.UNSIGNED_SHORT&&ht&&(nt=ht.RG16_EXT),H===s.SHORT&&ht&&(nt=ht.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RG8UI),H===s.UNSIGNED_SHORT&&(nt=s.RG16UI),H===s.UNSIGNED_INT&&(nt=s.RG32UI),H===s.BYTE&&(nt=s.RG8I),H===s.SHORT&&(nt=s.RG16I),H===s.INT&&(nt=s.RG32I)),y===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),H===s.UNSIGNED_INT&&(nt=s.RGB32UI),H===s.BYTE&&(nt=s.RGB8I),H===s.SHORT&&(nt=s.RGB16I),H===s.INT&&(nt=s.RGB32I)),y===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),H===s.UNSIGNED_INT&&(nt=s.RGBA32UI),H===s.BYTE&&(nt=s.RGBA8I),H===s.SHORT&&(nt=s.RGBA16I),H===s.INT&&(nt=s.RGBA32I)),y===s.RGB&&(H===s.UNSIGNED_SHORT&&ht&&(nt=ht.RGB16_EXT),H===s.SHORT&&ht&&(nt=ht.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),y===s.RGBA){let rt=lt?Ir:Jt.getTransfer(it);H===s.FLOAT&&(nt=s.RGBA32F),H===s.HALF_FLOAT&&(nt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(nt=rt===re?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ht&&(nt=ht.RGBA16_EXT),H===s.SHORT&&ht&&(nt=ht.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(A,y){let H;return A?y===null||y===Ai||y===$s?H=s.DEPTH24_STENCIL8:y===hi?H=s.DEPTH32F_STENCIL8:y===Ks&&(H=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ai||y===$s?H=s.DEPTH_COMPONENT24:y===hi?H=s.DEPTH_COMPONENT32F:y===Ks&&(H=s.DEPTH_COMPONENT16),H}function T(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ue&&A.minFilter!==ye?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=A.target;y.removeEventListener("dispose",D),R(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function S(A){let y=A.target;y.removeEventListener("dispose",S),z(y)}function R(A){let y=i.get(A);if(y.__webglInit===void 0)return;let H=A.source,J=f.get(H);if(J){let it=J[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(A),Object.keys(J).length===0&&f.delete(H)}i.remove(A)}function B(A){let y=i.get(A);s.deleteTexture(y.__webglTexture);let H=A.source,J=f.get(H);delete J[y.__cacheKey],a.memory.textures--}function z(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let it=0;it<y.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(y.__webglFramebuffer[J][it]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=A.textures;for(let J=0,it=H.length;J<it;J++){let lt=i.get(H[J]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(H[J])}i.remove(A)}let W=0;function Z(){W=0}function V(){return W}function _(A){W=A}function C(){let A=W;return A>=n.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function P(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function O(A,y){let H=i.get(A);if(A.isVideoTexture&&U(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let J=A.image;if(J===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+y)}function F(A,y){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ct(H,A,y);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+y)}function G(A,y){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ct(H,A,y);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+y)}function X(A,y){let H=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&H.__version!==A.version){Tt(H,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+y)}let E={[rs]:s.REPEAT,[Bi]:s.CLAMP_TO_EDGE,[No]:s.MIRRORED_REPEAT},I={[ue]:s.NEAREST,[Mf]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[ye]:s.LINEAR,[fl]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},Y={[Cf]:s.NEVER,[Df]:s.ALWAYS,[Rf]:s.LESS,[Zl]:s.LEQUAL,[If]:s.EQUAL,[Jl]:s.GEQUAL,[Pf]:s.GREATER,[Lf]:s.NOTEQUAL};function j(A,y){if(y.type===hi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ye||y.magFilter===fl||y.magFilter===Jr||y.magFilter===Un||y.minFilter===ye||y.minFilter===fl||y.minFilter===Jr||y.minFilter===Un)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,E[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,E[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,E[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,I[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,I[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Y[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ue||y.minFilter!==Jr&&y.minFilter!==Un||y.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function at(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D));let J=y.source,it=f.get(J);it===void 0&&(it={},f.set(J,it));let lt=P(y);if(lt!==A.__cacheKey){it[lt]===void 0&&(it[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[lt].usedTimes++;let ht=it[A.__cacheKey];ht!==void 0&&(it[A.__cacheKey].usedTimes--,ht.usedTimes===0&&B(y)),A.__cacheKey=lt,A.__webglTexture=it[lt].texture}return H}function q(A,y,H){return Math.floor(Math.floor(A/H)/y)}function et(A,y,H,J){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,H,J,y.data);else{lt.sort((It,gt)=>It.start-gt.start);let ht=0;for(let It=1;It<lt.length;It++){let gt=lt[ht],ft=lt[It],Pt=gt.start+gt.count,Ft=q(ft.start,y.width,4),zt=q(gt.start,y.width,4);ft.start<=Pt+1&&Ft===zt&&q(ft.start+ft.count-1,y.width,4)===Ft?gt.count=Math.max(gt.count,ft.start+ft.count-gt.start):(++ht,lt[ht]=ft)}lt.length=ht+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let It=0,gt=lt.length;It<gt;It++){let ft=lt[It],Pt=Math.floor(ft.start/4),Ft=Math.ceil(ft.count/4),zt=Pt%y.width,k=Math.floor(Pt/y.width),pt=Ft,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(s.UNPACK_SKIP_ROWS,k),e.texSubImage2D(s.TEXTURE_2D,0,zt,k,pt,st,H,J,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function ct(A,y,H){let J=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=s.TEXTURE_3D);let it=at(A,y),lt=y.source;e.bindTexture(J,A.__webglTexture,s.TEXTURE0+H);let ht=i.get(lt);if(lt.version!==ht.__version||it===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Jt.getPrimaries(Jt.workingColorSpace),mt=y.colorSpace===xi?null:Jt.getPrimaries(y.colorSpace),vt=y.colorSpace===xi||st===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let rt=m(y.image,!1,n.maxTextureSize);rt=Re(y,rt);let dt=r.convert(y.format,y.colorSpace),It=r.convert(y.type),gt=b(y.internalFormat,dt,It,y.normalized,y.colorSpace,y.isVideoTexture);j(J,y);let ft,Pt=y.mipmaps,Ft=y.isVideoTexture!==!0,zt=ht.__version===void 0||it===!0,k=lt.dataReady,pt=T(y,rt);if(y.isDepthTexture)gt=M(y.format===kn,y.type),zt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,gt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,gt,rt.width,rt.height,0,dt,It,null));else if(y.isDataTexture)if(Pt.length>0){Ft&&zt&&e.texStorage2D(s.TEXTURE_2D,pt,gt,Pt[0].width,Pt[0].height);for(let st=0,mt=Pt.length;st<mt;st++)ft=Pt[st],Ft?k&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ft.width,ft.height,dt,It,ft.data):e.texImage2D(s.TEXTURE_2D,st,gt,ft.width,ft.height,0,dt,It,ft.data);y.generateMipmaps=!1}else Ft?(zt&&e.texStorage2D(s.TEXTURE_2D,pt,gt,rt.width,rt.height),k&&et(y,rt,dt,It)):e.texImage2D(s.TEXTURE_2D,0,gt,rt.width,rt.height,0,dt,It,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ft&&zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,gt,Pt[0].width,Pt[0].height,rt.depth);for(let st=0,mt=Pt.length;st<mt;st++)if(ft=Pt[st],y.format!==We)if(dt!==null)if(Ft){if(k)if(y.layerUpdates.size>0){let vt=nu(ft.width,ft.height,y.format,y.type);for(let ot of y.layerUpdates){let Lt=ft.data.subarray(ot*vt/ft.data.BYTES_PER_ELEMENT,(ot+1)*vt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,ot,ft.width,ft.height,1,dt,Lt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,ft.width,ft.height,rt.depth,dt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,gt,ft.width,ft.height,rt.depth,0,ft.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,ft.width,ft.height,rt.depth,dt,It,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,gt,ft.width,ft.height,rt.depth,0,dt,It,ft.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ft&&zt&&e.texStorage2D(s.TEXTURE_2D,pt,gt,Pt[0].width,Pt[0].height);for(let st=0,mt=Pt.length;st<mt;st++)ft=Pt[st],y.format!==We?dt!==null?Ft?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,st,gt,ft.width,ft.height,0,ft.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?k&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ft.width,ft.height,dt,It,ft.data):e.texImage2D(s.TEXTURE_2D,st,gt,ft.width,ft.height,0,dt,It,ft.data)}else if(y.isDataArrayTexture)if(Ft){if(zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,gt,rt.width,rt.height,rt.depth),k)if(y.layerUpdates.size>0){let st=nu(rt.width,rt.height,y.format,y.type);for(let mt of y.layerUpdates){let vt=rt.data.subarray(mt*st/rt.data.BYTES_PER_ELEMENT,(mt+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,mt,rt.width,rt.height,1,dt,It,vt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,It,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,rt.width,rt.height,rt.depth,0,dt,It,rt.data);else if(y.isData3DTexture)Ft?(zt&&e.texStorage3D(s.TEXTURE_3D,pt,gt,rt.width,rt.height,rt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,It,rt.data)):e.texImage3D(s.TEXTURE_3D,0,gt,rt.width,rt.height,rt.depth,0,dt,It,rt.data);else if(y.isFramebufferTexture){if(zt)if(Ft)e.texStorage2D(s.TEXTURE_2D,pt,gt,rt.width,rt.height);else{let st=rt.width,mt=rt.height;for(let vt=0;vt<pt;vt++)e.texImage2D(s.TEXTURE_2D,vt,gt,st,mt,0,dt,It,null),st>>=1,mt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),rt.parentNode!==st){st.appendChild(rt),d.add(y),st.onpaint=mt=>{let vt=mt.changedElements;for(let ot of d)vt.includes(ot.image)&&(ot.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,rt);else{let vt=s.RGBA,ot=s.RGBA,Lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,vt,ot,Lt,rt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Ft&&zt){let st=ae(Pt[0]);e.texStorage2D(s.TEXTURE_2D,pt,gt,st.width,st.height)}for(let st=0,mt=Pt.length;st<mt;st++)ft=Pt[st],Ft?k&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,dt,It,ft):e.texImage2D(s.TEXTURE_2D,st,gt,dt,It,ft);y.generateMipmaps=!1}else if(Ft){if(zt){let st=ae(rt);e.texStorage2D(s.TEXTURE_2D,pt,gt,st.width,st.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,It,rt)}else e.texImage2D(s.TEXTURE_2D,0,gt,dt,It,rt);g(y)&&w(J),ht.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Tt(A,y,H){if(y.image.length!==6)return;let J=at(A,y),it=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let lt=i.get(it);if(it.version!==lt.__version||J===!0){e.activeTexture(s.TEXTURE0+H);let ht=Jt.getPrimaries(Jt.workingColorSpace),nt=y.colorSpace===xi?null:Jt.getPrimaries(y.colorSpace),rt=y.colorSpace===xi||ht===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,It=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!dt&&!It?gt[ot]=m(y.image[ot],!0,n.maxCubemapSize):gt[ot]=It?y.image[ot].image:y.image[ot],gt[ot]=Re(y,gt[ot]);let ft=gt[0],Pt=r.convert(y.format,y.colorSpace),Ft=r.convert(y.type),zt=b(y.internalFormat,Pt,Ft,y.normalized,y.colorSpace),k=y.isVideoTexture!==!0,pt=lt.__version===void 0||J===!0,st=it.dataReady,mt=T(y,ft);j(s.TEXTURE_CUBE_MAP,y);let vt;if(dt){k&&pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,zt,ft.width,ft.height);for(let ot=0;ot<6;ot++){vt=gt[ot].mipmaps;for(let Lt=0;Lt<vt.length;Lt++){let Ct=vt[Lt];y.format!==We?Pt!==null?k?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,zt,Ct.width,Ct.height,0,Ct.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Ct.width,Ct.height,Pt,Ft,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,zt,Ct.width,Ct.height,0,Pt,Ft,Ct.data)}}}else{if(vt=y.mipmaps,k&&pt){vt.length>0&&mt++;let ot=ae(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(It){k?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,Pt,Ft,gt[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,gt[ot].width,gt[ot].height,0,Pt,Ft,gt[ot].data);for(let Lt=0;Lt<vt.length;Lt++){let de=vt[Lt].image[ot].image;k?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,de.width,de.height,Pt,Ft,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,zt,de.width,de.height,0,Pt,Ft,de.data)}}else{k?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Pt,Ft,gt[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,Pt,Ft,gt[ot]);for(let Lt=0;Lt<vt.length;Lt++){let Ct=vt[Lt];k?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Pt,Ft,Ct.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,zt,Pt,Ft,Ct.image[ot])}}}g(y)&&w(s.TEXTURE_CUBE_MAP),lt.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ut(A,y,H,J,it,lt){let ht=r.convert(H.format,H.colorSpace),nt=r.convert(H.type),rt=b(H.internalFormat,ht,nt,H.normalized,H.colorSpace),dt=i.get(y),It=i.get(H);if(It.__renderTarget=y,!dt.__hasExternalTextures){let gt=Math.max(1,y.width>>lt),ft=Math.max(1,y.height>>lt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,rt,gt,ft,y.depth,0,ht,nt,null):e.texImage2D(it,lt,rt,gt,ft,0,ht,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),_e(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,It.__webglTexture,0,oe(y)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,It.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(A,y,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let J=y.depthTexture,it=J&&J.isDepthTexture?J.type:null,lt=M(y.stencilBuffer,it),ht=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(y),lt,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(y),lt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,lt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,A)}else{let J=y.textures;for(let it=0;it<J.length;it++){let lt=J[it],ht=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),rt=b(lt.internalFormat,ht,nt,lt.normalized,lt.colorSpace);_e(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(y),rt,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(y),rt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,rt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(A,y,H){let J=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(y.depthTexture);if(it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J){if(it.__webglInit===void 0&&(it.__webglInit=!0,y.depthTexture.addEventListener("dispose",D)),it.__webglTexture===void 0){it.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),j(s.TEXTURE_CUBE_MAP,y.depthTexture);let dt=r.convert(y.depthTexture.format),It=r.convert(y.depthTexture.type),gt;y.depthTexture.format===Vi?gt=s.DEPTH_COMPONENT24:y.depthTexture.format===kn&&(gt=s.DEPTH24_STENCIL8);for(let ft=0;ft<6;ft++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,gt,y.width,y.height,0,dt,It,null)}}else O(y.depthTexture,0);let lt=it.__webglTexture,ht=oe(y),nt=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,rt=y.depthTexture.format===kn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Vi)_e(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,nt,lt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,rt,nt,lt,0);else if(y.depthTexture.format===kn)_e(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,nt,lt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,rt,nt,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(A){let y=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=J}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let J=0;J<6;J++)Ht(y.__webglFramebuffer[J],A,J);else{let J=A.texture.mipmaps;J&&J.length>0?Ht(y.__webglFramebuffer[0],A,0):Ht(y.__webglFramebuffer,A,0)}else if(H){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=s.createRenderbuffer(),Nt(y.__webglDepthbuffer[J],A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Nt(y.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(A,y,H){let J=i.get(A);y!==void 0&&ut(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&kt(A)}function Gt(A){let y=A.texture,H=i.get(A),J=i.get(y);A.addEventListener("dispose",S);let it=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ht=it.length>1;if(ht||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=y.version,a.memory.textures++),lt){H.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[nt]=[];for(let rt=0;rt<y.mipmaps.length;rt++)H.__webglFramebuffer[nt][rt]=s.createFramebuffer()}else H.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let nt=0;nt<y.mipmaps.length;nt++)H.__webglFramebuffer[nt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ht)for(let nt=0,rt=it.length;nt<rt;nt++){let dt=i.get(it[nt]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let nt=0;nt<it.length;nt++){let rt=it[nt];H.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[nt]);let dt=r.convert(rt.format,rt.colorSpace),It=r.convert(rt.type),gt=b(rt.internalFormat,dt,It,rt.normalized,rt.colorSpace,A.isXRRenderTarget===!0),ft=oe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,gt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,H.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),j(s.TEXTURE_CUBE_MAP,y);for(let nt=0;nt<6;nt++)if(y.mipmaps&&y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)ut(H.__webglFramebuffer[nt][rt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else ut(H.__webglFramebuffer[nt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(y)&&w(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){for(let nt=0,rt=it.length;nt<rt;nt++){let dt=it[nt],It=i.get(dt),gt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,It.__webglTexture),j(gt,dt),ut(H.__webglFramebuffer,A,dt,s.COLOR_ATTACHMENT0+nt,gt,0),g(dt)&&w(gt)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,J.__webglTexture),j(nt,y),y.mipmaps&&y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)ut(H.__webglFramebuffer[rt],A,y,s.COLOR_ATTACHMENT0,nt,rt);else ut(H.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,nt,0);g(y)&&w(nt),e.unbindTexture()}A.depthBuffer&&kt(A)}function Ot(A){let y=A.textures;for(let H=0,J=y.length;H<J;H++){let it=y[H];if(g(it)){let lt=L(A),ht=i.get(it).__webglTexture;e.bindTexture(lt,ht),w(lt),e.unbindTexture()}}}let Qt=[],ie=[];function be(A){if(A.samples>0){if(_e(A)===!1){let y=A.textures,H=A.width,J=A.height,it=s.COLOR_BUFFER_BIT,lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=i.get(A),nt=y.length>1;if(nt)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer);let rt=A.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[dt]);let It=i.get(y[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,it,s.NEAREST),l===!0&&(Qt.length=0,ie.length=0,Qt.push(s.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(Qt.push(lt),ie.push(lt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[dt]);let It=i.get(y[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function oe(A){return Math.min(n.maxSamples,A.samples)}function _e(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function U(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Re(A,y){let H=A.colorSpace,J=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ei&&H!==xi&&(Jt.getTransfer(H)===re?(J!==We||it!==Oe)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",H)),y}function ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=Z,this.getTextureUnits=V,this.setTextureUnits=_,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=Wt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=_e,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Tv(s,t){function e(i,n=xi){let r,a=Jt.getTransfer(n);if(i===Oe)return s.UNSIGNED_BYTE;if(i===ml)return s.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return s.BYTE;if(i===Yh)return s.SHORT;if(i===Ks)return s.UNSIGNED_SHORT;if(i===pl)return s.INT;if(i===Ai)return s.UNSIGNED_INT;if(i===hi)return s.FLOAT;if(i===Ci)return s.HALF_FLOAT;if(i===Zh)return s.ALPHA;if(i===Jh)return s.RGB;if(i===We)return s.RGBA;if(i===Vi)return s.DEPTH_COMPONENT;if(i===kn)return s.DEPTH_STENCIL;if(i===Zs)return s.RED;if(i===xl)return s.RED_INTEGER;if(i===On)return s.RG;if(i===yl)return s.RG_INTEGER;if(i===_l)return s.RGBA_INTEGER;if(i===jr||i===Qr||i===ta||i===ea)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===Sl||i===bl||i===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Tl||i===El||i===Al||i===Cl||i===ia||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Tl)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Il||i===Pl||i===Ll||i===Dl||i===Fl||i===Nl||i===Ul||i===kl||i===Ol||i===Bl||i===Vl||i===zl||i===Gl||i===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Kl||i===na||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function Rv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,tu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,w,L,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,L):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),L=w.envMap,b=w.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(b)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,L){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=L*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Iv(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let T=M.program;i.uniformBlockBinding(b,T)}function c(b,M){let T=n[b.id];T===void 0&&(m(b),T=h(b),n[b.id]=T,b.addEventListener("dispose",w));let D=M.program;i.updateUBOMapping(b,D);let S=t.render.frame;r[b.id]!==S&&(u(b),r[b.id]=S)}function h(b){let M=d();b.__bindingPointIndex=M;let T=s.createBuffer(),D=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,D,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,T),T}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=n[b.id],T=b.uniforms,D=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,R=T.length;S<R;S++){let B=T[S];if(Array.isArray(B))for(let z=0,W=B.length;z<W;z++)f(B[z],S,z,D);else f(B,S,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,M,T,D){if(x(b,M,T,D)===!0){let S=b.__offset,R=b.value;if(Array.isArray(R)){let B=0;for(let z=0;z<R.length;z++){let W=R[z],Z=g(W);p(W,b.__data,B),typeof W!="number"&&typeof W!="boolean"&&!W.isMatrix3&&!ArrayBuffer.isView(W)&&(B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(R,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,b.__data)}}function p(b,M,T){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,T)}function x(b,M,T,D){let S=b.value,R=M+"_"+T;if(D[R]===void 0)return typeof S=="number"||typeof S=="boolean"?D[R]=S:ArrayBuffer.isView(S)?D[R]=S.slice():D[R]=S.clone(),!0;{let B=D[R];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return D[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(B.equals(S)===!1)return B.copy(S),!0}}return!1}function m(b){let M=b.uniforms,T=0,D=16;for(let R=0,B=M.length;R<B;R++){let z=Array.isArray(M[R])?M[R]:[M[R]];for(let W=0,Z=z.length;W<Z;W++){let V=z[W],_=Array.isArray(V.value)?V.value:[V.value];for(let C=0,P=_.length;C<P;C++){let O=_[C],F=g(O),G=T%D,X=G%F.boundary,E=G+X;T+=X,E!==0&&D-E<F.storage&&(T+=D-E),V.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=F.storage}}}let S=T%D;return S>0&&(T+=D-S),b.__size=T,b.__cache={},this}function g(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",b),M}function w(b){let M=b.target;M.removeEventListener("dispose",w);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function L(){for(let b in n)s.deleteBuffer(n[b]);a=[],n={},r={}}return{bind:l,update:c,dispose:L}}function Lv(){return Wi===null&&(Wi=new Rn(Pv,16,16,On,Ci),Wi.name="DFG_LUT",Wi.minFilter=ye,Wi.magFilter=ye,Wi.wrapS=Bi,Wi.wrapT=Bi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var X0,q0,Y0,K0,$0,Z0,J0,j0,Q0,tg,eg,ig,ng,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Sg,bg,wg,Mg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Fg,Ng,Ug,kg,Og,Bg,Vg,zg,Gg,Hg,Wg,Xg,qg,Yg,Kg,$g,Zg,Jg,jg,Qg,tx,ex,ix,nx,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,vx,Sx,bx,wx,Mx,Tx,Ex,Ax,Cx,Rx,Ix,Px,Lx,Dx,Fx,Nx,Ux,kx,Ox,Bx,Vx,zx,Gx,Hx,Wx,Xx,qx,Yx,Kx,$x,Zx,Jx,jx,Qx,ty,ey,iy,ny,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,vy,Sy,by,wy,My,qt,xt,Xi,jl,Ty,hp,js,Py,Ly,Dy,ra,Gf,ru,au,ou,lu,Fy,us,tc,ec,Xy,up,uu,dp,fp,pp,qf,Yf,Kf,$f,Zf,du,fu,pu,cu,Qs,F_,N_,Qf,B_,Ql,X_,q_,K_,Z_,j_,tv,iv,av,gu,xu,pv,yv,_v,vv,Sv,lp,aa,hu,Ev,Av,yu,_u,Cv,mp,Pv,Wi,ic,gp=Zt(()=>{su();su();X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ex=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ix=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ty=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ry=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ly=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,py=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:K0,alphatest_fragment:$0,alphatest_pars_fragment:Z0,aomap_fragment:J0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ig,bsdfs:ng,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:dg,color_vertex:fg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:Sg,colorspace_pars_fragment:bg,envmap_fragment:wg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:kg,envmap_vertex:Ag,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:Vg,lights_phong_pars_fragment:zg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:ix,metalnessmap_pars_fragment:nx,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:_x,packing:vx,premultiplied_alpha_fragment:Sx,project_vertex:bx,dithering_fragment:wx,dithering_pars_fragment:Mx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Cx,shadowmap_vertex:Rx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Fx,specularmap_fragment:Nx,specularmap_pars_fragment:Ux,tonemapping_fragment:kx,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:Vx,uv_pars_fragment:zx,uv_pars_vertex:Gx,uv_vertex:Hx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Kx,cube_vert:$x,cube_frag:Zx,depth_vert:Jx,depth_frag:jx,distance_vert:Qx,distance_frag:ty,equirect_vert:ey,equirect_frag:iy,linedashed_vert:ny,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:ay,meshlambert_vert:oy,meshlambert_frag:ly,meshmatcap_vert:cy,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:fy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:yy,points_vert:_y,points_frag:vy,shadow_vert:Sy,shadow_frag:by,sprite_vert:wy,sprite_frag:My},xt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Q},probesMax:{value:new Q},probesResolution:{value:new Q}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Xi={basic:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Xe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Xe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new $t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Xe([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Xe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Xe([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Xe([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Xe([xt.common,xt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Xe([xt.lights,xt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Xi.physical={uniforms:Xe([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};jl={r:0,b:0,g:0},Ty=new ee,hp=new Vt;hp.set(-1,0,0,0,1,0,0,0,1);js=4,Py=6,Ly=20,Dy=256,ra=new Wr,Gf=new $t,ru=null,au=0,ou=0,lu=!1,Fy=new Q,us=new Q,tc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Fy}=r;ru=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ru,au,ou),this._renderer.xr.enabled=lu,t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nn||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ru=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:Ci,format:We,colorSpace:Ei,depthBuffer:!1},n=Hf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ny(r)),this._blurMaterial=ky(r,t,e),this._ggxMaterial=Uy(r,t,e)}return n}_compileMaterial(t){let e=new He(new je,t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,i,n,r){let l=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Gf),d.toneMapping=ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new Xs,new Or({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,g=!0):(m.color.copy(Gf),g=!0);for(let L=0;L<6;L++){let b=L%3;b===0?(l.up.set(0,c[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[L],r.y,r.z)):b===1?(l.up.set(0,0,c[L]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[L],r.z)):(l.up.set(0,c[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[L]));let M=this._cubeSize;Js(n,b*M,L>2?M:0,M,M),d.setRenderTarget(n),g&&d.render(x,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=w}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Nn||t.mapping===cs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Js(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ra)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:p}=this,x=this._sizeLods[i],m=3*x*(i>p-js?i-p+js:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=p-e,Js(r,m,g,3*x,2*x),n.setRenderTarget(r),n.render(o,ra),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Js(t,m,g,3*x,2*x),n.setRenderTarget(t),n.render(o,ra)}_blur(t,e,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-js?n-this._lodMax+js:0),u=4*(this._cubeSize-h);Js(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,ra)}};ec=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Xs(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Qe});r.uniforms.tEquirect.value=e;let a=new He(n,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=ye),new el(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}};Xy={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};up=new Je,uu=new In(1,1),dp=new Mn,fp=new Vo,pp=new Vr,qf=[],Yf=[],Kf=new Float32Array(16),$f=new Float32Array(9),Zf=new Float32Array(4);du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},cu=/(\w+)(\])?(\[|\.)?/g;Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);D_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};F_=37297,N_=0;Qf=new Vt;B_={[Oh]:"Linear",[Bh]:"Reinhard",[Vh]:"Cineon",[zh]:"ACESFilmic",[Hh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};Ql=new Q;X_=/^[ \t]*#include +<([\w\d./]+)>/gm;q_=new Map;K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Z_={[Xr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};j_={[Nn]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE_UV"};tv={[cs]:"ENVMAP_MODE_REFRACTION"};iv={[kh]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};av=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};pv=0;yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Sv=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],lp=new ee,aa=new Q,hu=new Q;Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:Ev,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends zi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new yu,g={},w=e.getContextAttributes(),L=null,b=null,M=[],T=[],D=new Yt,S=null,R=null,B=new Ze;B.viewport=new pe;let z=new Ze;z.viewport=new pe;let W=[B,z],Z=new il,V=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=M[q];return et===void 0&&(et=new Ws,M[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=M[q];return et===void 0&&(et=new Ws,M[q]=et),et.getGripSpace()},this.getHand=function(q){let et=M[q];return et===void 0&&(et=new Ws,M[q]=et),et.getHandSpace()};function C(q){let et=T.indexOf(q.inputSource);if(et===-1)return;let ct=M[et];ct!==void 0&&(ct.update(q.inputSource,q.frame,c||a),ct.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",O);for(let q=0;q<M.length;q++){let et=T[q];et!==null&&(T[q]=null,M[q].disconnect(et))}V=null,_=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(L),f=null,u=null,d=null,n=null,b=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(D.width,D.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(L=t.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",P),n.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Tt=null,ut=null;w.depth&&(ut=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=w.stencil?kn:Vi,Tt=w.stencil?$s:Ai);let Nt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ue(u.textureWidth,u.textureHeight,{format:We,type:Oe,depthTexture:new In(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,ct),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ue(f.framebufferWidth,f.framebufferHeight,{format:We,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),at.setContext(n),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(q){for(let et=0;et<q.removed.length;et++){let ct=q.removed[et],Tt=T.indexOf(ct);Tt>=0&&(T[Tt]=null,M[Tt].disconnect(ct))}for(let et=0;et<q.added.length;et++){let ct=q.added[et],Tt=T.indexOf(ct);if(Tt===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=T.length){T.push(ct),Tt=Nt;break}else if(T[Nt]===null){T[Nt]=ct,Tt=Nt;break}if(Tt===-1)break}let ut=M[Tt];ut&&ut.connect(ct)}}let F=new Q,G=new Q;function X(q,et,ct){F.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(ct.matrixWorld);let Tt=F.distanceTo(G),ut=et.projectionMatrix.elements,Nt=ct.projectionMatrix.elements,Ht=ut[14]/(ut[10]-1),kt=ut[14]/(ut[10]+1),Wt=(ut[9]+1)/ut[5],Gt=(ut[9]-1)/ut[5],Ot=(ut[8]-1)/ut[0],Qt=(Nt[8]+1)/Nt[0],ie=Ht*Ot,be=Ht*Qt,oe=Tt/(-Ot+Qt),_e=oe*-Ot;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_e),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ut[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let U=Ht+oe,Re=kt+oe,ae=ie-_e,A=be+(Tt-_e),y=Wt*kt/Re*U,H=Gt*kt/Re*U;q.projectionMatrix.makePerspective(ae,A,y,H,U,Re),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function E(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let et=q.near,ct=q.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),Z.near=z.near=B.near=et,Z.far=z.far=B.far=ct,(V!==Z.near||_!==Z.far)&&(n.updateRenderState({depthNear:Z.near,depthFar:Z.far}),V=Z.near,_=Z.far),Z.layers.mask=q.layers.mask|6,B.layers.mask=Z.layers.mask&-5,z.layers.mask=Z.layers.mask&-3;let Tt=q.parent,ut=Z.cameras;E(Z,Tt);for(let Nt=0;Nt<ut.length;Nt++)E(ut[Nt],Tt);ut.length===2?X(Z,B,z):Z.projectionMatrix.copy(B.projectionMatrix),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),I(q,Z,Tt)};function I(q,et,ct){ct===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ko*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(q){return g[q]};let Y=null;function j(q,et){if(h=et.getViewerPose(c||a),p=et,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Tt=!1;ct.length!==Z.cameras.length&&(Z.cameras.length=0,Tt=!0);for(let kt=0;kt<ct.length;kt++){let Wt=ct[kt],Gt=null;if(f!==null)Gt=f.getViewport(Wt);else{let Qt=d.getViewSubImage(u,Wt);Gt=Qt.viewport,kt===0&&(t.setRenderTargetTextures(b,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(b))}let Ot=W[kt];Ot===void 0&&(Ot=new Ze,Ot.layers.enable(kt),Ot.viewport=new pe,W[kt]=Ot),Ot.matrix.fromArray(Wt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Wt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),kt===0&&(Z.matrix.copy(Ot.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Tt===!0&&Z.cameras.push(Ot)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let kt=d.getDepthInformation(ct[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,n.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let kt=0;kt<ct.length;kt++){let Wt=ct[kt].camera;if(Wt){let Gt=g[Wt];Gt||(Gt=new zr,g[Wt]=Gt);let Ot=d.getCameraImage(Wt);Gt.sourceTexture=Ot}}}}for(let ct=0;ct<M.length;ct++){let Tt=T[ct],ut=M[ct];Tt!==null&&ut!==void 0&&ut.update(Tt,et,c||a)}Y&&Y(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let at=new cp;at.setAnimationLoop(j),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}},Cv=new ee,mp=new Vt;mp.set(-1,0,0,0,1,0,0,0,1);Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;ic=class{constructor(t={}){let{canvas:e=Ff(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Oe}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([_l,yl,xl]),g=new Set([Oe,Ai,Ks,$s,ml,gl]),w=new Uint32Array(4),L=new Int32Array(4),b=new Q,M=null,T=null,D=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,z=!1,W=null,Z=null,V=null,_=null;this._outputColorSpace=ai;let C=0,P=0,O=null,F=-1,G=null,X=new pe,E=new pe,I=null,Y=new $t(0),j=0,at=e.width,q=e.height,et=1,ct=null,Tt=null,ut=new pe(0,0,at,q),Nt=new pe(0,0,at,q),Ht=!1,kt=new Br,Wt=!1,Gt=!1,Ot=new ee,Qt=new Q,ie=new pe,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function _e(){return O===null?et:1}let U=i;function Re(v,N){return e.getContext(v,N)}let ae,A,y,H,J,it,lt,ht,nt,rt,dt,It,gt,ft,Pt,Ft,zt,k,pt,st,mt,vt,ot;try{let v={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",_i,!1),U===null){let N="webgl2";if(U=Re(N,v),U===null)throw Re(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(v){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",_i,!1),Bt("WebGLRenderer: "+v.message),v}function Lt(){ae=new By(U),ae.init(),mt=new Tv(U,ae),A=new Ry(U,ae,t,mt),y=new wv(U,ae),A.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),V=U.createFramebuffer(),_=U.createFramebuffer(),H=new Gy(U),J=new cv,it=new Mv(U,ae,y,J,A,mt,H),lt=new Oy(B),ht=new W0(U),vt=new Ay(U,ht),nt=new Vy(U,ht,H,vt),rt=new Wy(U,nt,ht,vt,H),k=new Hy(U,A,it),Pt=new Iy(J),dt=new lv(B,lt,ae,A,vt,Pt),It=new Rv(B,J),gt=new uv,ft=new xv(ae),zt=new Ey(B,lt,y,rt,p,l),Ft=new bv(B,rt,A),ot=new Iv(U,H,A,y),pt=new Cy(U,ae,H),st=new zy(U,ae,H),H.programs=dt.programs,B.capabilities=A,B.extensions=ae,B.properties=J,B.renderLists=gt,B.shadowMap=Ft,B.state=y,B.info=H}x!==Oe&&(R=new qy(x,e.width,e.height,o,n,r));let Ct=new _u(B,U);this.xr=Ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=ae.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ae.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(v){v!==void 0&&(et=v,this.setSize(at,q,!1))},this.getSize=function(v){return v.set(at,q)},this.setSize=function(v,N,tt=!0){if(Ct.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}at=v,q=N,e.width=Math.floor(v*et),e.height=Math.floor(N*et),tt===!0&&(e.style.width=v+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(at*et,q*et).floor()},this.setDrawingBufferSize=function(v,N,tt){at=v,q=N,et=tt,e.width=Math.floor(v*tt),e.height=Math.floor(N*tt),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(x===Oe){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(X)},this.getViewport=function(v){return v.copy(ut)},this.setViewport=function(v,N,tt,K){v.isVector4?ut.set(v.x,v.y,v.z,v.w):ut.set(v,N,tt,K),y.viewport(X.copy(ut).multiplyScalar(et).round())},this.getScissor=function(v){return v.copy(Nt)},this.setScissor=function(v,N,tt,K){v.isVector4?Nt.set(v.x,v.y,v.z,v.w):Nt.set(v,N,tt,K),y.scissor(E.copy(Nt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(v){y.setScissorTest(Ht=v)},this.setOpaqueSort=function(v){ct=v},this.setTransparentSort=function(v){Tt=v},this.getClearColor=function(v){return v.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,tt=!0){let K=0;if(v){let $=!1;if(O!==null){let _t=O.texture.format;$=m.has(_t)}if($){let _t=O.texture.type,Mt=g.has(_t),yt=zt.getClearColor(),Et=zt.getClearAlpha(),Rt=yt.r,Xt=yt.g,Kt=yt.b;Mt?(w[0]=Rt,w[1]=Xt,w[2]=Kt,w[3]=Et,U.clearBufferuiv(U.COLOR,0,w)):(L[0]=Rt,L[1]=Xt,L[2]=Kt,L[3]=Et,U.clearBufferiv(U.COLOR,0,L))}else K|=U.COLOR_BUFFER_BIT}N&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",_i,!1),zt.dispose(),gt.dispose(),ft.dispose(),J.dispose(),lt.dispose(),rt.dispose(),vt.dispose(),ot.dispose(),dt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ud),Ct.removeEventListener("sessionend",dd),Jn.stop()};function de(v){v.preventDefault(),Dr("WebGLRenderer: Context Lost."),z=!0}function ne(){Dr("WebGLRenderer: Context Restored."),z=!1;let v=H.autoReset,N=Ft.enabled,tt=Ft.autoUpdate,K=Ft.needsUpdate,$=Ft.type;Lt(),H.autoReset=v,Ft.enabled=N,Ft.autoUpdate=tt,Ft.needsUpdate=K,Ft.type=$}function _i(v){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Fi(v){let N=v.target;N.removeEventListener("dispose",Fi),Um(N)}function Um(v){km(v),J.remove(v)}function km(v){let N=J.get(v).programs;N!==void 0&&(N.forEach(function(tt){dt.releaseProgram(tt)}),v.isShaderMaterial&&dt.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,tt,K,$,_t){N===null&&(N=be);let Mt=$.isMesh&&$.matrixWorld.determinantAffine()<0,yt=Vm(v,N,tt,K,$);y.setMaterial(K,Mt);let Et=tt.index,Rt=1;if(K.wireframe===!0){if(Et=nt.getWireframeAttribute(tt),Et===void 0)return;Rt=2}let Xt=tt.drawRange,Kt=tt.attributes.position,At=Xt.start*Rt,se=(Xt.start+Xt.count)*Rt;_t!==null&&(At=Math.max(At,_t.start*Rt),se=Math.min(se,(_t.start+_t.count)*Rt)),Et!==null?(At=Math.max(At,0),se=Math.min(se,Et.count)):Kt!=null&&(At=Math.max(At,0),se=Math.min(se,Kt.count));let Ee=se-At;if(Ee<0||Ee===1/0)return;vt.setup($,K,yt,tt,Et);let me,he=pt;if(Et!==null&&(me=ht.get(Et),he=st,he.setIndex(me)),$.isMesh)K.wireframe===!0?(y.setLineWidth(K.wireframeLinewidth*_e()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if($.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),y.setLineWidth(Ve*_e()),$.isLineSegments?he.setMode(U.LINES):$.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else $.isPoints?he.setMode(U.POINTS):$.isSprite&&he.setMode(U.TRIANGLES);if($.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))he.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,wt=$._multiDrawCounts,Ye=$._multiDrawCount,te=Et?ht.get(Et).bytesPerElement:1,fi=J.get(K).currentProgram.getUniforms();for(let Ni=0;Ni<Ye;Ni++)fi.setValue(U,"_gl_DrawID",Ni),he.render(Ve[Ni]/te,wt[Ni])}else if($.isInstancedMesh)he.renderInstances(At,Ee,$.count);else if(tt.isInstancedBufferGeometry){let Ve=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,wt=Math.min(tt.instanceCount,Ve);he.renderInstances(At,Ee,wt)}else he.render(At,Ee)};function hd(v,N,tt,K){W!==null&&v.isNodeMaterial&&W.setObject(K,v),Wt===!0&&Pt.setState(v,tt,!1),v.transparent===!0&&v.side===Hi&&v.forceSinglePass===!1?(v.side=ke,v.needsUpdate=!0,Wa(v,N,K),v.side=Fn,v.needsUpdate=!0,Wa(v,N,K),v.side=Hi):Wa(v,N,K)}this.compile=function(v,N,tt=null){tt===null&&(tt=v),W!==null&&W.renderStart(v,N,tt),T=ft.get(tt),T.init(N),S.push(T),tt.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),v!==tt&&v.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),Gt=this.localClippingEnabled,Wt=Pt.init(this.clippingPlanes,Gt),Wt===!0&&Pt.setGlobalState(this.clippingPlanes,N),W!==null&&Ft.render(T.state.shadowsArray,tt,N);let K=new Set;return v.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _t=$.material;if(_t)if(Array.isArray(_t))for(let Mt=0;Mt<_t.length;Mt++){let yt=_t[Mt];hd(yt,tt,N,$),K.add(yt)}else hd(_t,tt,N,$),K.add(_t)}),T=S.pop(),W!==null&&W.renderEnd(),K},this.compileAsync=function(v,N,tt=null){let K=this.compile(v,N,tt);return new Promise($=>{function _t(){if(K.forEach(function(Mt){let Et=J.get(Mt).currentProgram;(Et===void 0||Et.isReady())&&K.delete(Mt)}),K.size===0){$(v);return}setTimeout(_t,10)}ae.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Zc=null;function Om(v){Zc&&Zc(v)}function ud(){Jn.stop()}function dd(){Jn.start()}let Jn=new cp;Jn.setAnimationLoop(Om),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(v){Zc=v,Ct.setAnimationLoop(v),v===null?Jn.stop():Jn.start()},Ct.addEventListener("sessionstart",ud),Ct.addEventListener("sessionend",dd),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;W!==null&&W.renderStart(v,N);let tt=Ct.enabled===!0&&Ct.isPresenting===!0,K=R!==null&&(O===null||tt)&&R.begin(B,O);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(N),N=Ct.getCamera()),v.isScene===!0&&v.onBeforeRender(B,v,N,O),T=ft.get(v,S.length),T.init(N),T.state.textureUnits=it.getTextureUnits(),S.push(T),Ot.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),kt.setFromProjectionMatrix(Ot,Ti,N.reversedDepth),Gt=this.localClippingEnabled,Wt=Pt.init(this.clippingPlanes,Gt),M=gt.get(v,D.length),M.init(),D.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){let Mt=B.xr.getDepthSensingMesh();Mt!==null&&Jc(Mt,N,-1/0,B.sortObjects)}Jc(v,N,0,B.sortObjects),M.finish(),W!==null&&W.updateLights(T.state.lightsArray),B.sortObjects===!0&&M.sort(ct,Tt),oe=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,oe&&zt.addToRenderList(M,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Wt===!0&&Pt.beginShadows();let $=T.state.shadowsArray;if(Ft.render($,v,N),Wt===!0&&Pt.endShadows(),(K&&R.hasRenderPass())===!1){let Mt=M.opaque,yt=M.transmissive;if(T.setupLights(),N.isArrayCamera){let Et=N.cameras;if(yt.length>0)for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Kt=Et[Rt];pd(Mt,yt,v,Kt)}oe&&zt.render(v);for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Kt=Et[Rt];fd(M,v,Kt,Kt.viewport)}}else yt.length>0&&pd(Mt,yt,v,N),oe&&zt.render(v),fd(M,v,N)}O!==null&&P===0&&(it.updateMultisampleRenderTarget(O),it.updateRenderTargetMipmap(O)),K&&R.end(B),v.isScene===!0&&v.onAfterRender(B,v,N),vt.resetDefaultState(),F=-1,G=null,S.pop(),S.length>0?(T=S[S.length-1],it.setTextureUnits(T.state.textureUnits),Wt===!0&&Pt.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,D.pop(),D.length>0?M=D[D.length-1]:M=null,W!==null&&W.renderEnd()};function Jc(v,N,tt,K){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)tt=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLightProbeGrid)T.pushLightProbeGrid(v);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(kt)){K&&ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ot);let Mt=rt.update(v),yt=v.material;yt.visible&&M.push(v,Mt,yt,tt,ie.z,null,N)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(kt))){let Mt=rt.update(v),yt=v.material;if(K&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ie.copy(v.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ie.copy(Mt.boundingSphere.center)),ie.applyMatrix4(v.matrixWorld).applyMatrix4(Ot)),Array.isArray(yt)){let Et=Mt.groups;for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Kt=Et[Rt],At=yt[Kt.materialIndex];At&&At.visible&&M.push(v,Mt,At,tt,ie.z,Kt,N)}}else yt.visible&&M.push(v,Mt,yt,tt,ie.z,null,N)}}let _t=v.children;for(let Mt=0,yt=_t.length;Mt<yt;Mt++)Jc(_t[Mt],N,tt,K)}function fd(v,N,tt,K){let{opaque:$,transmissive:_t,transparent:Mt}=v;T.setupLightsView(tt),Wt===!0&&Pt.setGlobalState(B.clippingPlanes,tt),K&&y.viewport(X.copy(K)),$.length>0&&Ha($,N,tt),_t.length>0&&Ha(_t,N,tt),Mt.length>0&&Ha(Mt,N,tt),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function pd(v,N,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let At=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Ue(1,1,{generateMipmaps:!0,type:At?Ci:Oe,minFilter:Un,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let _t=T.state.transmissionRenderTarget[K.id],Mt=K.viewport||X;_t.setSize(Mt.z*B.transmissionResolutionScale,Mt.w*B.transmissionResolutionScale);let yt=B.getRenderTarget(),Et=B.getActiveCubeFace(),Rt=B.getActiveMipmapLevel();B.setRenderTarget(_t),B.getClearColor(Y),j=B.getClearAlpha(),j<1&&B.setClearColor(16777215,.5),B.clear(),oe&&zt.render(tt);let Xt=B.toneMapping;B.toneMapping=ci;let Kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),Wt===!0&&Pt.setGlobalState(B.clippingPlanes,K),Ha(v,tt,K),it.updateMultisampleRenderTarget(_t),it.updateRenderTargetMipmap(_t),ae.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let se=0,Ee=N.length;se<Ee;se++){let me=N[se],{object:he,geometry:Ve,material:wt,group:Ye}=me;if(wt.side===Hi&&he.layers.test(K.layers)){let te=wt.side;wt.side=ke,wt.needsUpdate=!0,md(he,tt,K,Ve,wt,Ye),wt.side=te,wt.needsUpdate=!0,At=!0}}At===!0&&(it.updateMultisampleRenderTarget(_t),it.updateRenderTargetMipmap(_t))}B.setRenderTarget(yt,Et,Rt),B.setClearColor(Y,j),Kt!==void 0&&(K.viewport=Kt),B.toneMapping=Xt}function Ha(v,N,tt){let K=N.isScene===!0?N.overrideMaterial:null;for(let $=0,_t=v.length;$<_t;$++){let Mt=v[$],{object:yt,geometry:Et,group:Rt}=Mt,Xt=Mt.material;Xt.allowOverride===!0&&K!==null&&(Xt=K),yt.layers.test(tt.layers)&&md(yt,N,tt,Et,Xt,Rt)}}function md(v,N,tt,K,$,_t){W!==null&&$.isNodeMaterial&&W.setObject(v,$),v.onBeforeRender(B,N,tt,K,$,_t),v.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),$.onBeforeRender(B,N,tt,K,v,_t),$.transparent===!0&&$.side===Hi&&$.forceSinglePass===!1?($.side=ke,$.needsUpdate=!0,B.renderBufferDirect(tt,N,K,$,v,_t),$.side=Fn,$.needsUpdate=!0,B.renderBufferDirect(tt,N,K,$,v,_t),$.side=Hi):B.renderBufferDirect(tt,N,K,$,v,_t),v.onAfterRender(B,N,tt,K,$,_t)}function Wa(v,N,tt){N.isScene!==!0&&(N=be);let K=J.get(v),$=T.state.lights,_t=T.state.shadowsArray,Mt=$.state.version,yt=dt.getParameters(v,$.state,_t,N,tt,T.state.lightProbeGridArray),Et=dt.getProgramCacheKey(yt),Rt=K.programs;K.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,K.fog=N.fog;let Xt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;K.envMap=lt.get(v.envMap||K.environment,Xt),K.envMapRotation=K.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",Fi),Rt=new Map,K.programs=Rt);let Kt=Rt.get(Et);if(Kt!==void 0){if(K.currentProgram===Kt&&K.lightsStateVersion===Mt)return xd(v,yt),Kt}else yt.uniforms=dt.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,tt,yt),v.onBeforeCompile(yt,B),Kt=dt.acquireProgram(yt,Et),Rt.set(Et,Kt),K.uniforms=yt.uniforms;let At=K.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=Pt.uniform),xd(v,yt),K.needsLights=Gm(v),K.lightsStateVersion=Mt,K.needsLights&&(At.ambientLightColor.value=$.state.ambient,At.lightProbe.value=$.state.probe,At.sunLights.value=$.state.sun,At.sunLightShadows.value=$.state.sunShadow,At.directionalLights.value=$.state.directional,At.directionalLightShadows.value=$.state.directionalShadow,At.spotLights.value=$.state.spot,At.spotLightShadows.value=$.state.spotShadow,At.rectAreaLights.value=$.state.rectArea,At.ltc_1.value=$.state.rectAreaLTC1,At.ltc_2.value=$.state.rectAreaLTC2,At.pointLights.value=$.state.point,At.pointLightShadows.value=$.state.pointShadow,At.hemisphereLights.value=$.state.hemi,At.sunShadowMatrix.value=$.state.sunShadowMatrix,At.sunShadowCascade.value=$.state.sunShadowCascade,At.directionalShadowMatrix.value=$.state.directionalShadowMatrix,At.spotLightMatrix.value=$.state.spotLightMatrix,At.spotLightMap.value=$.state.spotLightMap,At.pointShadowMatrix.value=$.state.pointShadowMatrix),K.lightProbeGrid=T.state.lightProbeGridArray.length>0,K.currentProgram=Kt,K.uniformsList=null,Kt}function gd(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Qs.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function xd(v,N){let tt=J.get(v);tt.outputColorSpace=N.outputColorSpace,tt.batching=N.batching,tt.batchingColor=N.batchingColor,tt.instancing=N.instancing,tt.instancingColor=N.instancingColor,tt.instancingMorph=N.instancingMorph,tt.skinning=N.skinning,tt.morphTargets=N.morphTargets,tt.morphNormals=N.morphNormals,tt.morphColors=N.morphColors,tt.morphTargetsCount=N.morphTargetsCount,tt.numClippingPlanes=N.numClippingPlanes,tt.numIntersection=N.numClipIntersection,tt.vertexAlphas=N.vertexAlphas,tt.vertexTangents=N.vertexTangents,tt.toneMapping=N.toneMapping}function Bm(v,N){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;b.setFromMatrixPosition(N.matrixWorld);for(let tt=0,K=v.length;tt<K;tt++){let $=v[tt];if($.texture!==null&&$.boundingBox.containsPoint(b))return $}return null}function Vm(v,N,tt,K,$){N.isScene!==!0&&(N=be),it.resetTextureUnits();let _t=N.fog,Mt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?N.environment:null,yt=O===null?B.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Jt.workingColorSpace,Et=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Rt=lt.get(K.envMap||Mt,Et),Xt=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Kt=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),At=!!tt.morphAttributes.position,se=!!tt.morphAttributes.normal,Ee=!!tt.morphAttributes.color,me=ci;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(me=B.toneMapping);let he=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ve=he!==void 0?he.length:0,wt=J.get(K),Ye=T.state.lights;if(Wt===!0&&(Gt===!0||v!==G)){let fe=v===G&&K.id===F;Pt.setState(K,v,fe)}let te=!1;K.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ye.state.version||wt.outputColorSpace!==yt||$.isBatchedMesh&&wt.batching===!1||!$.isBatchedMesh&&wt.batching===!0||$.isBatchedMesh&&wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&wt.instancing===!1||!$.isInstancedMesh&&wt.instancing===!0||$.isSkinnedMesh&&wt.skinning===!1||!$.isSkinnedMesh&&wt.skinning===!0||$.isInstancedMesh&&wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&wt.instancingMorph===!1&&$.morphTexture!==null||wt.envMap!==Rt||K.fog===!0&&wt.fog!==_t||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Pt.numPlanes||wt.numIntersection!==Pt.numIntersection)||wt.vertexAlphas!==Xt||wt.vertexTangents!==Kt||wt.morphTargets!==At||wt.morphNormals!==se||wt.morphColors!==Ee||wt.toneMapping!==me||wt.morphTargetsCount!==Ve||!!wt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,wt.__version=K.version);let fi=wt.currentProgram;te===!0&&(fi=Wa(K,N,$),W&&K.isNodeMaterial&&W.onUpdateProgram(K,fi,wt));let Ni=!1,dn=!1,Ts=!1,le=fi.getUniforms(),we=wt.uniforms;if(y.useProgram(fi.program)&&(Ni=!0,dn=!0,Ts=!0),K.id!==F&&(F=K.id,dn=!0),wt.needsLights){let fe=Bm(T.state.lightProbeGridArray,$);wt.lightProbeGrid!==fe&&(wt.lightProbeGrid=fe,dn=!0)}if(Ni||G!==v){y.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(U,"projectionMatrix",v.projectionMatrix),le.setValue(U,"viewMatrix",v.matrixWorldInverse);let pn=le.map.cameraPosition;pn!==void 0&&pn.setValue(U,Qt.setFromMatrixPosition(v.matrixWorld)),A.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&le.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),G!==v&&(G=v,dn=!0,Ts=!0)}if(wt.needsLights&&(Ye.state.sunShadowMap.length>0&&le.setValue(U,"sunShadowMap",Ye.state.sunShadowMap,it),Ye.state.directionalShadowMap.length>0&&le.setValue(U,"directionalShadowMap",Ye.state.directionalShadowMap,it),Ye.state.spotShadowMap.length>0&&le.setValue(U,"spotShadowMap",Ye.state.spotShadowMap,it),Ye.state.pointShadowMap.length>0&&le.setValue(U,"pointShadowMap",Ye.state.pointShadowMap,it)),$.isSkinnedMesh){le.setOptional(U,$,"bindMatrix"),le.setOptional(U,$,"bindMatrixInverse");let fe=$.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),le.setValue(U,"boneTexture",fe.boneTexture,it))}$.isBatchedMesh&&(le.setOptional(U,$,"batchingTexture"),le.setValue(U,"batchingTexture",$._matricesTexture,it),le.setOptional(U,$,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",$._indirectTexture,it),le.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",$._colorsTexture,it));let fn=tt.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&k.update($,tt,fi),(dn||wt.receiveShadow!==$.receiveShadow)&&(wt.receiveShadow=$.receiveShadow,le.setValue(U,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&N.environment!==null&&(we.envMapIntensity.value=N.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=Lv()),dn){if(le.setValue(U,"toneMappingExposure",B.toneMappingExposure),wt.needsLights&&zm(we,Ts),_t&&K.fog===!0&&It.refreshFogUniforms(we,_t),It.refreshMaterialUniforms(we,K,et,q,T.state.transmissionRenderTarget[v.id]),wt.needsLights&&wt.lightProbeGrid){let fe=wt.lightProbeGrid;we.probesSH.value=fe.texture,we.probesMin.value.copy(fe.boundingBox.min),we.probesMax.value.copy(fe.boundingBox.max),we.probesResolution.value.copy(fe.resolution)}Qs.upload(U,gd(wt),we,it)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Qs.upload(U,gd(wt),we,it),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&le.setValue(U,"center",$.center),le.setValue(U,"modelViewMatrix",$.modelViewMatrix),le.setValue(U,"normalMatrix",$.normalMatrix),le.setValue(U,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let fe=K.uniformsGroups;for(let pn=0,Es=fe.length;pn<Es;pn++){let _d=fe[pn];ot.update(_d,fi),ot.bind(_d,fi)}}return fi}function zm(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function Gm(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(v,N,tt){let K=J.get(v);K.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),J.get(v.texture).__webglTexture=N,J.get(v.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let tt=J.get(v);tt.__webglFramebuffer=N,tt.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,tt=0){O=v,C=N,P=tt;let K=null,$=!1,_t=!1;if(v){let yt=J.get(v);if(yt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),X.copy(v.viewport),E.copy(v.scissor),I=v.scissorTest,y.viewport(X),y.scissor(E),y.setScissorTest(I),F=-1;return}else if(yt.__webglFramebuffer===void 0)it.setupRenderTarget(v);else if(yt.__hasExternalTextures)it.rebindTextures(v,J.get(v.texture).__webglTexture,J.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Xt=v.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&J.has(Xt)&&(v.width!==Xt.image.width||v.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(v)}}let Et=v.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);let Rt=J.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?K=Rt[N][tt]:K=Rt[N],$=!0):v.samples>0&&it.useMultisampledRTT(v)===!1?K=J.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?K=Rt[tt]:K=Rt,X.copy(v.viewport),E.copy(v.scissor),I=v.scissorTest}else X.copy(ut).multiplyScalar(et).floor(),E.copy(Nt).multiplyScalar(et).floor(),I=Ht;if(tt!==0&&(K=Z),y.bindFramebuffer(U.FRAMEBUFFER,K)&&y.drawBuffers(v,K),y.viewport(X),y.scissor(E),y.setScissorTest(I),$){let yt=J.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,tt)}else if(_t){let yt=N;for(let Et=0;Et<v.textures.length;Et++){let Rt=J.get(v.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Rt.__webglTexture,tt,yt)}}else if(v!==null&&tt!==0){let yt=J.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,tt)}F=-1};function yd(v){let N=J.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=A.textureFormatReadable(v.format),N.__typeReadable=A.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,tt,K,$,_t,Mt,yt=0){if(!(v&&v.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=J.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){y.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Rt=v.textures[yt],Xt=Rt.format,Kt=Rt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let At=yd(Rt);if(At.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-K&&tt>=0&&tt<=v.height-$&&U.readPixels(N,tt,K,$,mt.convert(Xt),mt.convert(Kt),_t)}finally{let Rt=O!==null?J.get(O).__webglFramebuffer:null;y.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,N,tt,K,$,_t,Mt,yt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=J.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et)if(N>=0&&N<=v.width-K&&tt>=0&&tt<=v.height-$){y.bindFramebuffer(U.FRAMEBUFFER,Et);let Rt=v.textures[yt],Xt=Rt.format,Kt=Rt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let At=yd(Rt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,_t.byteLength,U.STREAM_READ),U.readPixels(N,tt,K,$,mt.convert(Xt),mt.convert(Kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ee=O!==null?J.get(O).__webglFramebuffer:null;y.bindFramebuffer(U.FRAMEBUFFER,Ee);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Uf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_t),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(se),U.deleteSync(me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,tt=0){let K=Math.pow(2,-tt),$=Math.floor(v.image.width*K),_t=Math.floor(v.image.height*K),Mt=N!==null?N.x:0,yt=N!==null?N.y:0;it.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,tt,0,0,Mt,yt,$,_t),y.unbindTexture()},this.copyTextureToTexture=function(v,N,tt=null,K=null,$=0,_t=0){let Mt,yt,Et,Rt,Xt,Kt,At,se,Ee,me=v.isCompressedTexture?v.mipmaps[_t]:v.image;if(tt!==null)Mt=tt.max.x-tt.min.x,yt=tt.max.y-tt.min.y,Et=tt.isBox3?tt.max.z-tt.min.z:1,Rt=tt.min.x,Xt=tt.min.y,Kt=tt.isBox3?tt.min.z:0;else{let we=Math.pow(2,-$);Mt=Math.floor(me.width*we),yt=Math.floor(me.height*we),v.isDataArrayTexture?Et=me.depth:v.isData3DTexture?Et=Math.floor(me.depth*we):Et=1,Rt=0,Xt=0,Kt=0}K!==null?(At=K.x,se=K.y,Ee=K.z):(At=0,se=0,Ee=0);let he=mt.convert(N.format),Ve=mt.convert(N.type),wt;N.isData3DTexture?(it.setTexture3D(N,0),wt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(it.setTexture2DArray(N,0),wt=U.TEXTURE_2D_ARRAY):(it.setTexture2D(N,0),wt=U.TEXTURE_2D),y.activeTexture(U.TEXTURE0),y.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),y.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),y.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Ye=y.getParameter(U.UNPACK_ROW_LENGTH),te=y.getParameter(U.UNPACK_IMAGE_HEIGHT),fi=y.getParameter(U.UNPACK_SKIP_PIXELS),Ni=y.getParameter(U.UNPACK_SKIP_ROWS),dn=y.getParameter(U.UNPACK_SKIP_IMAGES);y.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),y.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),y.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),y.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let Ts=v.isDataArrayTexture||v.isData3DTexture,le=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let we=J.get(v),fn=J.get(N),fe=J.get(we.__renderTarget),pn=J.get(fn.__renderTarget);y.bindFramebuffer(U.READ_FRAMEBUFFER,fe.__webglFramebuffer),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Es=0;Es<Et;Es++)Ts&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(v).__webglTexture,$,Kt+Es),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(N).__webglTexture,_t,Ee+Es)),U.blitFramebuffer(Rt,Xt,Mt,yt,At,se,Mt,yt,U.DEPTH_BUFFER_BIT,U.NEAREST);y.bindFramebuffer(U.READ_FRAMEBUFFER,null),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||v.isRenderTargetTexture||J.has(v)){let we=J.get(v),fn=J.get(N);y.bindFramebuffer(U.READ_FRAMEBUFFER,V),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,_);for(let fe=0;fe<Et;fe++)Ts?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.__webglTexture,$,Kt+fe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,$),le?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,_t,Ee+fe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,_t),$!==0?U.blitFramebuffer(Rt,Xt,Mt,yt,At,se,Mt,yt,U.COLOR_BUFFER_BIT,U.NEAREST):le?U.copyTexSubImage3D(wt,_t,At,se,Ee+fe,Rt,Xt,Mt,yt):U.copyTexSubImage2D(wt,_t,At,se,Rt,Xt,Mt,yt);y.bindFramebuffer(U.READ_FRAMEBUFFER,null),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else le?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(wt,_t,At,se,Ee,Mt,yt,Et,he,Ve,me.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,_t,At,se,Ee,Mt,yt,Et,he,me.data):U.texSubImage3D(wt,_t,At,se,Ee,Mt,yt,Et,he,Ve,me):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_t,At,se,Mt,yt,he,Ve,me.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_t,At,se,me.width,me.height,he,me.data):U.texSubImage2D(U.TEXTURE_2D,_t,At,se,Mt,yt,he,Ve,me);y.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),y.pixelStorei(U.UNPACK_SKIP_PIXELS,fi),y.pixelStorei(U.UNPACK_SKIP_ROWS,Ni),y.pixelStorei(U.UNPACK_SKIP_IMAGES,dn),_t===0&&N.generateMipmaps&&U.generateMipmap(wt),y.unbindTexture()},this.initRenderTarget=function(v){J.get(v).__webglFramebuffer===void 0&&it.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?it.setTextureCube(v,0):v.isData3DTexture?it.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?it.setTexture2DArray(v,0):it.setTexture2D(v,0),y.unbindTexture()},this.resetState=function(){C=0,P=0,O=null,y.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}});function Nv(s){let t=Math.round(Number(s)/ds)*ds;return Number.isFinite(t)?Math.min(ca,Math.max(la,t)):100}function er(s){return String(s/100).replace(".",",")+"\xD7"}function oc(){return(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?320:1024)*1024*1024}function fs(s){let t=s.get("touch");return t==="on"?!0:t==="off"?!1:typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0}function ha(){return document.fullscreenElement||document.webkitFullscreenElement||null}function xp(s){return s===0?{width:320,height:200}:s===1?{width:640,height:480}:null}function lc(s,t,e){return e>=4/3?{width:Math.round(s*.75*e),height:t}:{width:s,height:Math.round(t*(4/3)/e)}}var Fv,la,ca,ds,rc,ac,ps=Zt(()=>{xe();Fv={resolution:"auto",renderScale:100,msaa:0,volume:100,showFps:!1,fullscreen:!0,touch:"auto",deadzone:.18,showCog:!0},la=25,ca=500,ds=25,rc=[0,2,4,8];ac=class{constructor(){this.values={...Fv};try{Object.assign(this.values,JSON.parse(localStorage.getItem(Dt.settingsKey)||"{}")),this.values.renderScale=Nv(this.values.renderScale),rc.includes(this.values.msaa)||(this.values.msaa=0)}catch{}this.listeners=new Set}get(t){return this.values[t]}set(t,e){this.values[t]=e;try{localStorage.setItem(Dt.settingsKey,JSON.stringify(this.values))}catch{}for(let i of this.listeners)i(t,e)}renderSize(t,e,i,n=1/0,r=null,a={}){let o=this.values.resolution,l,c;o==="auto"&&r?(l=r.width,c=r.height):o==="auto"?(l=t*i,c=e*i):(c=Number(o),l=c*t/e);let h=this.values.renderScale/100,d=Math.min(h,n/l,n/c),u=d<h?"gpu":null,f=a.budget||1/0;l*d*c*d*8>f&&(d=Math.sqrt(f/(l*c*8)),u="memory");let p=Math.max(16,Math.round(l*d)),x=Math.max(16,Math.round(c*d)),m=this.values.msaa||0,g=m,w=null;for(g&&a.indexed&&(g=0,w="indexed"),g&&a.maxSamples!==void 0&&g>a.maxSamples&&(g=rc.filter(L=>L<=a.maxSamples).pop()||0,w="gpu");g&&p*x*(g*8+4)>f;)g=g>2?g/2:0,w="memory";return{width:p,height:x,limited:d<h,reason:u,scale:d,samples:g,askedSamples:m,samplesReason:w}}}});function Zv(s,t,e,i){let n=0;for(let r=0;r<12;r+=4){let a=Math.hypot(s[t+r],s[t+r+1],s[t+r+2]),o=Math.hypot(e[i+r],e[i+r+1],e[i+r+2]);if(!a||!o)return 1;n+=(s[t+r]*e[i+r]+s[t+r+1]*e[i+r+1]+s[t+r+2]*e[i+r+2])/(a*o)}return(n-1)/2}var Su,Uv,cc,kv,vu,sr,bu,yp,Ov,ir,Bv,Vv,_p,vp,Sp,zv,Gv,ve,bp,Mp,Hv,Wv,Xv,qv,wp,Yv,Kv,$v,nr,ua,hc,Tp=Zt(()=>{gp();ps();xe();Su=12e4,Uv=24e4,cc=Su+Uv,kv=512,vu=6e5,sr=4096,bu=2e5,yp=65535,Ov=6,ir=900,Bv=Math.cos(20*Math.PI/180),Vv=1e3/60,_p=[bt(7295120),bt(7316120)],vp=[bt(7094792),bt(7115792)],Sp=[bt(7115880),bt(7126760)],zv=5/6/Math.tan(33.75*Math.PI/180),Gv=3.75/6/Math.tan(33.75*Math.PI/180),ve={ZENABLE:7,ZWRITEENABLE:14,SRCBLEND:19,DESTBLEND:20,TEXTUREMAPBLEND:21,ALPHABLENDENABLE:27,FOGENABLE:28,FOGCOLOR:34,COLORKEYENABLE:41,ZBIAS:47,TEXTUREMAG:17,TEXTUREMIN:18},bp={1:qr,2:Yr,3:sl,4:rl,5:Kr,6:$r,7:al,8:ol,9:ll,10:cl,11:hl},Mp=`
precision highp float;
precision highp int;
in uvec4 aPos;
in uvec2 aColor;
in uvec2 aUV;
in uint aInfo;
uniform highp sampler2D uMatrices;
uniform mat4 uViewProj;
uniform mat4 uClipMap;
uniform mat4 uScreenMap;
out vec4 vColor;
out float vFog;
out vec2 vUV;
flat out uint vTex;
flat out uint vLayer;
const float BYTE = 1.0 / 255.0;
void main() {
  uint matrix = aInfo & 0xFFFu;
  bool screen = (aInfo & 0x1000u) != 0u;
  uint tex = aInfo >> 16;
  vTex = tex == 0xFFFFu ? 7u : tex >> 12;
  vLayer = tex & 0xFFFu;
  vec4 p = vec4(uintBitsToFloat(aPos.x), uintBitsToFloat(aPos.y), uintBitsToFloat(aPos.z), 1.0);
  if (screen) {
    // D3DTLVERTEX: x and y in pixels of the game's 640x480 mode.
    gl_Position = uScreenMap * p;
  } else {
    int row = int(matrix);
    mat4 world = mat4(
      texelFetch(uMatrices, ivec2(0, row), 0), texelFetch(uMatrices, ivec2(1, row), 0),
      texelFetch(uMatrices, ivec2(2, row), 0), texelFetch(uMatrices, ivec2(3, row), 0));
    gl_Position = uClipMap * uViewProj * world * p;
  }
  uint c = aColor.x;
  vColor = vec4(float((c >> 16) & 255u), float((c >> 8) & 255u), float(c & 255u), float(c >> 24)) * BYTE;
  vFog = float(aColor.y >> 24) * BYTE;
  vUV = vec2(uintBitsToFloat(aUV.x), uintBitsToFloat(aUV.y));
}`,Hv=`
precision highp float;
precision highp int;
precision highp sampler2DArray;
uniform sampler2DArray uTex0;
uniform sampler2DArray uTex1;
uniform sampler2DArray uTex2;
uniform sampler2DArray uTex3;
uniform sampler2DArray uTex4;
uniform sampler2DArray uTex5;
uniform int uMapBlend;
uniform int uFog;
uniform int uNearest;
uniform vec3 uFogColor;
in vec4 vColor;
in float vFog;
in vec2 vUV;
flat in uint vTex;
flat in uint vLayer;
out vec4 outColor;
// Filter is draw state in the game, not texture state: FUN_004bc200. The arrays stay linear and
// a draw with the filter off reads its texel directly, wrapping as the sampler would.
vec4 sampleTex(sampler2DArray s) {
  if (uNearest == 0) return texture(s, vec3(vUV, float(vLayer)));
  ivec2 size = textureSize(s, 0).xy;
  return texelFetch(s, ivec3(min(ivec2(fract(vUV) * vec2(size)), size - 1), int(vLayer)), 0);
}
void main() {
  vec4 c = vColor;
  if (vTex != 7u) {
    vec4 t;
    if (vTex == 0u) t = sampleTex(uTex0);
    else if (vTex == 1u) t = sampleTex(uTex1);
    else if (vTex == 2u) t = sampleTex(uTex2);
    else if (vTex == 3u) t = sampleTex(uTex3);
    else if (vTex == 4u) t = sampleTex(uTex4);
    else t = sampleTex(uTex5);
    // Colour-keyed texels are black with alpha 0, so dividing by the filtered alpha
    // recovers the real colour without dark edges.
    if (t.a < 0.5) discard;
    t.rgb /= t.a;
    if (uMapBlend == 2) c = vec4(t.rgb * vColor.rgb, vColor.a);
    else if (uMapBlend == 4) c = vec4(t.rgb * vColor.rgb, t.a * vColor.a);
    else c = vec4(t.rgb, 1.0);
  }
  if (uFog != 0) c.rgb = mix(uFogColor, c.rgb, vFog);
  outColor = c;
}`,Wv=254,Xv=Mp.replace("out vec4 vColor;",`out vec4 vColor;
flat out float vFlatAlpha;`).replace("  vFog = ",`  vFlatAlpha = float(c >> 24);
  vFog = `),qv=`
precision highp float;
precision highp int;
uniform highp sampler2D uPage;
uniform highp sampler2D uColors;
uniform int uDirect;
uniform vec4 uStipple;    // mode pixels per target pixel, and where the mode's first pixel lies
uniform float uTargetHeight;
in vec4 vColor;
flat in float vFlatAlpha;
in vec2 vUV;
flat in uint vTex;
out vec4 outColor;
// Measured on the Ramp device, not in its documents: docs/research/render-8bit.md.
const int STIPPLE[16] = int[16](0, 12, 3, 15, 8, 4, 11, 7, 2, 14, 1, 13, 10, 6, 9, 5);
void main() {
  float index;
  if (vTex != 7u) {
    ivec2 size = textureSize(uPage, 0);
    index = floor(texelFetch(uPage, min(ivec2(fract(vUV) * vec2(size)), size - 1), 0).r * 255.0 + 0.5);
    if (index == ${Wv}.0) discard;
  } else {
    // No texture, state 1 = 0. The blue byte picks a step of the material's ramp, 16 palette entries
    // from the top down, which the driver took while they were free. The game's palette then
    // replaced their colours. Vertex alpha screens the triangle, by its first vertex.
    index = 255.0 - floor(vColor.b * 15.0 + 0.001);
    ivec2 p = ivec2(floor(gl_FragCoord.x * uStipple.x), floor((uTargetHeight - gl_FragCoord.y) * uStipple.y)) - ivec2(uStipple.zw);
    if (float(STIPPLE[(p.y & 3) * 4 + (p.x & 3)]) * 16.0 >= vFlatAlpha) discard;
  }
  if (uDirect != 0) outColor = vec4(texelFetch(uColors, ivec2(int(index), 0), 0).rgb, 1.0);
  else outColor = vec4(index / 255.0, 0.0, 0.0, 1.0);
}`,wp="in vec3 position; out vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",Yv=`
precision highp float;
precision highp int;
uniform highp sampler2D uSky;
uniform vec2 uReach;      // xr, yr
uniform vec2 uMode;       // W, H
uniform float uClipY;
uniform float uStart;
uniform float uRows;
uniform float uSourceWidth;
in vec2 vNdc;
out vec4 outColor;
void main() {
  float x = floor((vNdc.x * uReach.x + 1.0) * uMode.x * 0.5);
  float y = floor((uClipY - vNdc.y * uReach.y) / (2.0 * uClipY) * uMode.y);
  if (y >= uRows) discard;
  float row = y < 0.0 ? mod(-y - 1.0, uRows) : y;
  outColor = vec4(texelFetch(uSky, ivec2(int(mod(x + uStart, uSourceWidth)), int(row)), 0).r, 0.0, 0.0, 1.0);
}`,Kv=`
precision highp float;
precision highp int;
uniform highp sampler2D uIndex;
uniform highp sampler2D uColors;
out vec4 outColor;
void main() {
  int index = int(texelFetch(uIndex, ivec2(gl_FragCoord.xy), 0).r * 255.0 + 0.5);
  outColor = vec4(texelFetch(uColors, ivec2(index, 0), 0).rgb, 1.0);
}`,$v=`
precision highp float;
uniform sampler2D uWorld;
uniform sampler2D uHud;
uniform vec2 uWorldSize;
uniform vec2 uHudSize;
uniform vec2 uOutSize;
in vec2 vUV;
out vec4 c;
vec2 sharp(vec2 size) {
  vec2 texel = vUV * size;
  vec2 scale = max(uOutSize / size, vec2(1.0));
  vec2 range = 0.5 - 0.5 / scale;
  vec2 d = fract(texel) - 0.5;
  return (floor(texel) + (d - clamp(d, -range, range)) * scale + 0.5) / size;
}
void main() {
  vec4 hud = texture(uHud, sharp(uHudSize));
  c = vec4(hud.rgb + texture(uWorld, sharp(uWorldSize)).rgb * (1.0 - hud.a), 1.0);
}`,nr=(s,t)=>-(s[12]*s[t]+s[13]*s[t+1]+s[14]*s[t+2]);ua=class{constructor(){this.matrices=new Float32Array(sr*16),this.matrices.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],0),this.matKeys=new Map,this.meshRows=new Map,this.prevRow=new Int32Array(sr),this.dynFloats=new Float32Array(bu),this.dynamic=new Map,this.dynPair=new Map,this.shadowPose=new Float32Array(16),this.shadowParts=[],this.view=new Float32Array(16),this.proj=new Float32Array(16),this.reset()}reset(){this.vertCount=0,this.indexCount=0,this.batches=[],this.matrixCount=1,this.lastKey=-1,this.lastBatch=null,this.matKeys.clear(),this.meshRows.clear(),this.dynamic.clear(),this.dynPair.clear(),this.dynUsed=0,this.hasShadowPose=!1,this.shadowParts.length=0,this.hasView=!1,this.full=!1,this.sky=null}},hc=class{constructor(t,e={}){this.canvas=t,this.useStatic=e.staticTrack!==!1;let i={alpha:!1,antialias:e.antialias===!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:e.preserve===!0};this.three=new ic({canvas:t,context:t.getContext("webgl2",i)||void 0,...i}),this.three.autoClear=!1,this.three.sortObjects=!1,this.three.setPixelRatio(1),this.three.outputColorSpace=Ei,this.three.toneMapping=ci,this.camera=new ls,this.sceneWorld=new En,this.sceneWorld.matrixWorldAutoUpdate=!1,this.sceneHud=new En,this.sceneHud.matrixWorldAutoUpdate=!1,this.m=null,this.state=new Int32Array(64),this.lightState=new Float64Array(16),this.materials=new Map,this.meshesWorld=[],this.meshesHud=[],this.stats={verts:0,indices:0,batches:0,matrices:0,ticksCaptured:0},this.view=new Float32Array(16),this.proj=new Float32Array(16),this.viewProjSceneA=new ee,this.sceneVP=new ee,this.clipMap=new ee,this.screenMap=new ee,this.hudClipMap=new ee,this.hudScreenMap=new ee,this.tmpV=new ee,this.shadowMove=new ee,this.shadowInverse=new ee,this.inPlayerShadow=!1,this.tmpP=new ee,this.hud=!1,this.noBlend=!1,this.screenFill=null,this.captureLevel=2,this.drawsThisFrame=0,this.viewW=640,this.viewH=480,this.area={x:0,y:0,w:640,h:480},this.xr=1,this.yr=.75,this.effective={width:640,height:480},this.renderTarget=null,this.setupGeometry(),this.setupTextures(),this.frameB=new ua,this.frameA=new ua,this.capturing=new ua,this.stateCapture(),this.blitSetup(),this.occ=new Map,this.staticMap=new Map,this.staticTop=cc,this.staticDirty=[],this.indexed=!1,this.clipY=.75,this.modeW=640,this.modeH=480,this.grid=null,this.colorQueue=[],this.colorVersion=0,this.colorVersionSeen=0,this.colorsShown=!1}stateCapture(){let t=this.state;t[ve.ZENABLE]=1,t[ve.ZWRITEENABLE]=1,t[ve.SRCBLEND]=2,t[ve.DESTBLEND]=1,t[ve.TEXTUREMAPBLEND]=1,t[ve.ALPHABLENDENABLE]=0,t[ve.COLORKEYENABLE]=1,t[ve.FOGENABLE]=0,t[ve.ZBIAS]=0,t[ve.FOGCOLOR]=16777215}resetForRace(){this.frameA.reset(),this.frameB.reset(),this.capturing.reset(),this.havePresented=!1,this.pendingUpload=!1;for(let t of this.arrays)t.next=0,t.free.length=0;this.state.fill(0),this.stateCapture(),this.worldDirty=!0,this.viewProjDirty=!0,this.hud=!1,this.noBlend=!1,this.screenFill=null,this.captureLevel=2,this.lastFull=null,this.staticMap.clear(),this.staticTop=cc,this.staticDirty.length=0,this.indexed=!1,this.vp=null,this.pageSurface=null,this.pageGeneration=-1,this.skySurface=null,this.colorQueue.length=0,this.colorVersionSeen=this.colorVersion,this.colorsShown=!1}attach(t,e){this.m=t,this.host=e,this.u32=t.u32,this.u16=t.u16,this.f32=t.f32,this.occ.clear();let i=t.thunkId(`hook!guard_${bt(4578528).toString(16).padStart(8,"0")}`),n=t.thunks[i];t.thunks[i]=(r,a,o,l)=>{this.noBlend=!0;try{return n(r,a,o,l)}finally{this.noBlend=!1}}}setupGeometry(){let t=new Uint32Array(cc*8),e=new Uint32Array(cc),i=new Uint32Array(vu);this.vertArray=t,this.vertFloats=new Float32Array(t.buffer),this.infoArray=e,this.indexArray=i,this.vertBuffer=new kr(t,8),this.vertBuffer.setUsage(sa),this.infoAttr=new Ne(e,1),this.infoAttr.setUsage(sa),this.indexAttr=new Ne(i,1),this.indexAttr.setUsage(sa),this.attrPos=new as(this.vertBuffer,4,0),this.attrColor=new as(this.vertBuffer,2,4),this.attrUV=new as(this.vertBuffer,2,6),this.boundingSphere=new Cn(new Q,1/0),this.palette=new Float32Array(sr*16),this.matrixTexture=new Rn(this.palette,4,sr,We,hi),this.matrixTexture.minFilter=ue,this.matrixTexture.magFilter=ue,this.matrixTexture.generateMipmaps=!1}makeGeometry(){let t=new je;return t.setAttribute("aPos",this.attrPos),t.setAttribute("aColor",this.attrColor),t.setAttribute("aUV",this.attrUV),t.setAttribute("aInfo",this.infoAttr),t.setIndex(this.indexAttr),t.boundingSphere=this.boundingSphere,t}get maxTextureSize(){return this.three.capabilities.maxTextureSize}setupTextures(){this.arrays=[];let t=new Mn(new Uint8Array(4),1,1,1);t.needsUpdate=!0,this.uniformsShared={uMatrices:{value:this.matrixTexture},uTex0:{value:t},uTex1:{value:t},uTex2:{value:t},uTex3:{value:t},uTex4:{value:t},uTex5:{value:t}}}arrayFor(t,e){let i=this.arrays.find(o=>o.w===t&&o.h===e);if(i)return i;if(this.arrays.length>=Ov)return this.arrays.reduce((o,l)=>Math.abs(l.w*l.h-t*e)<Math.abs(o.w*o.h-t*e)?l:o);let n=Math.max(8,Math.min(128,Math.ceil((16<<20)/(t*e*2)))),r=new Uint8Array(t*e*4*n),a=new Mn(r,t,e,n);return a.format=We,a.type=Oe,a.wrapS=rs,a.wrapT=rs,a.magFilter=ye,a.minFilter=ye,a.generateMipmaps=!1,a.needsUpdate=!0,i={w:t,h:e,tex:a,data:r,layers:n,next:0,free:[],index:this.arrays.length},this.arrays.push(i),this.uniformsShared["uTex"+i.index].value=a,i}freeTexture(t){if(t.ownsLayer&&t.textureId>=0){let e=this.arrays[t.textureId>>12];e&&e.free.push(t.textureId&4095)}t.ownsLayer=!1,t.textureId=-1}loadTexture(t,e){if(!e.ownsLayer||e.uploadedGeneration!==e.generation){let i=this.arrayFor(e.width,e.height);if(!e.ownsLayer){let n=i.free.length?i.free.pop():i.next<i.layers?i.next++:-1;n<0&&(n=i.layers-1),e.textureId=i.index<<12|n,e.ownsLayer=!0}this.uploadPixels(i,e.textureId&4095,e),e.uploadedGeneration=e.generation}t.textureId=e.textureId}uploadPixels(t,e,i){let n=this.m,r=i.memory(),a=t.data,o=i.colorKey===-1?0:i.colorKey&65535,l=!0,c=e*t.w*t.h*4,h=Math.min(i.width,t.w),d=Math.min(i.height,t.h),u=i.format.a===61440,f=n.u16;for(let p=0;p<d;p++){let x=r+p*i.pitch>>1,m=c+p*t.w*4;for(let g=0;g<h;g++,x++,m+=4){let w=f[x];u?(a[m]=(w>>8&15)*17,a[m+1]=(w>>4&15)*17,a[m+2]=(w&15)*17,a[m+3]=(w>>12&15)*17):l&&w===o?(a[m]=0,a[m+1]=0,a[m+2]=0,a[m+3]=0):(a[m]=(w>>11)*527+23>>6,a[m+1]=(w>>5&63)*259+33>>6,a[m+2]=(w&31)*527+23>>6,a[m+3]=255)}}t.tex.addLayerUpdate(e),t.tex.needsUpdate=!0}setRenderState(t,e){this.state[t]=e,t===1&&this.indexed&&e&&(this.pageSurface=this.host.renderState.texture)}setLightState(t,e){this.lightState[t]=e}setBackground(){}setViewport(t){this.vp=t,this.updateClipMap()}setTransform(t,e){let i=this.f32;t===1?(this.worldPtr=e,this.worldDirty=!0):t===2?(this.view.set(i.subarray(e>>2,(e>>2)+16)),this.viewProjDirty=!0):t===3&&(this.proj.set(i.subarray(e>>2,(e>>2)+16)),this.viewProjDirty=!0)}blends(t){return!this.hud&&!this.noBlend&&!(t>=_p[0]&&t<_p[1])&&!(t>=vp[0]&&t<vp[1])}scaleFlag(t,e){let i=Math.max(1,this.xr/zv,this.yr/Gv);for(let n=0;n<8;n++)t[e+n]*=i}worldIndex(t){let e=this.capturing;if(this.worldDirty){this.worldDirty=!1;let i=e.matrixCount;i>=sr?i=sr-1:e.matrixCount=i+1;let n=this.worldPtr>>2;if(e.matrices.set(this.f32.subarray(n,n+16),i*16),this.currentWorld=i,t>=Sp[0]&&t<Sp[1]&&this.scaleFlag(e.matrices,i*16),this.blends(t)){let r=this.occ.get(t)||0;this.occ.set(t,r+1),e.matKeys.set(t*64+r,i);let a=e.meshRows.get(t);a||e.meshRows.set(t,a=[]),a.push(i)}}return this.currentWorld}noteView(){let t=this.capturing;!this.hud&&!t.hasView&&(t.hasView=!0,t.view.set(this.view),t.proj.set(this.proj))}pipelineKey(t){let e=this.state,i=e[ve.ALPHABLENDENABLE]?1:0,n=i;i&&(n|=e[ve.SRCBLEND]<<1|e[ve.DESTBLEND]<<5),n|=(e[ve.ZENABLE]?1:0)<<9,n|=(e[ve.ZWRITEENABLE]?1:0)<<10,n|=(e[ve.ZBIAS]&3)<<11,n|=(e[ve.FOGENABLE]?1:0)<<13,n|=(t?e[ve.TEXTUREMAPBLEND]&7:0)<<14,n|=(this.hud?1:0)<<17;let r=e[ve.TEXTUREMAG];return n|=(t&&(r===1||r===3)?1:0)<<18,n|=(this.indexed?1:0)<<19,n}batch(t){let e=this.capturing,i=this.pipelineKey(t),n=this.hud;n&&this.viewProjDirty&&(this.viewProjDirty=!1,this.tmpP.fromArray(this.proj),this.tmpV.fromArray(this.view),this.hudVP=new ee().multiplyMatrices(this.tmpP,this.tmpV)),n||(this.viewProjDirty=!1);let r=e.lastBatch,a=n?this.hudVP:null;if(r&&e.lastKey===i&&r.vp===a&&r.fogColor===this.state[ve.FOGCOLOR])return r;let o={key:i,start:e.indexCount,count:0,vp:a,fogColor:this.state[ve.FOGCOLOR],hud:n};return e.batches.push(o),e.lastBatch=o,e.lastKey=i,o}texInfo(t){return this.indexed?t?0:yp:t&&t.textureId>=0?t.textureId:yp}noteMoving(t,e){let i=this.capturing,n=this.occ.get(-t)||0;if(this.occ.set(-t,n+1),i.dynUsed+e*3<=bu){let r=t>>2,a=i.dynFloats,o=this.f32,l=i.dynUsed;for(let c=0,h=r;c<e;c++,h+=8,l+=3)a[l]=o[h],a[l+1]=o[h+1],a[l+2]=o[h+2];i.dynamic.set(t*64+n,{offset:i.dynUsed,count:e,base:i.vertCount}),i.dynUsed=l}}beginPlayerShadow(t){let e=this.capturing;e.shadowPose.set(t),e.hasShadowPose=!0,this.inPlayerShadow=!0}endPlayerShadow(){this.inPlayerShadow=!1}noteShadow(t,e){let i=this.capturing;if(i.dynUsed+e*3>bu)return;let n=i.dynFloats,r=this.f32,a=i.dynUsed;for(let o=0,l=t>>2;o<e;o++,l+=8,a+=3)n[a]=r[l],n[a+1]=r[l+1],n[a+2]=r[l+2];i.shadowParts.push({offset:i.dynUsed,count:e,base:i.vertCount}),i.dynUsed=a}drawPrimitive(t,e,i,n){if(n<=0||(this.drawsThisFrame++,this.captureLevel===0))return;let r=this.capturing,a=e===3?0:this.worldIndex(i);if(this.noteView(),e!==3&&this.blends(i)&&(this.inPlayerShadow?this.noteShadow(i,n):this.noteMoving(i,n)),this.captureLevel===1)return;let o=this.host.renderState.texture,l=this.copyVerts(e,i,n,a,o);if(l<0)return;let c=this.indexArray,h=this.batch(o),d=r.indexCount;if(!(d+n*3>=vu)){if(t===4)for(let u=0;u<n;u++)c[d++]=l+u;else if(t===5&&this.indexed)for(let u=2;u<n;u++){let f=u&1;c[d++]=l+u-f,c[d++]=l+u-1+f,c[d++]=l+u-2}else if(t===6&&this.indexed)for(let u=2;u<n;u++)c[d++]=l+u-1,c[d++]=l+u,c[d++]=l;else if(t===5)for(let u=2;u<n;u++){let f=u&1;c[d++]=l+u-2+f,c[d++]=l+u-1-f,c[d++]=l+u}else if(t===6)for(let u=2;u<n;u++)c[d++]=l,c[d++]=l+u-1,c[d++]=l+u;else return;h.count+=d-r.indexCount,r.indexCount=d}}drawIndexed(t,e,i,n,r,a){if(a<=0||t!==4||(this.drawsThisFrame++,this.captureLevel===0))return;let o=this.worldIndex(i);if(this.noteView(),n===4&&this.state[ve.ZBIAS]&&this.blends(i)&&this.noteMoving(i,4),this.captureLevel===1)return;let l=this.capturing,c=this.host.renderState.texture,h=-1;if(this.useStatic&&e===2&&n>=kv&&!this.hud&&(h=this.staticVerts(i,n,c,o)),h<0&&(h=this.copyVerts(e,i,n,o,c)),h<0)return;let d=this.batch(c),u=this.indexArray,f=this.u16,p=l.indexCount;if(p+a>=vu)return;let x=r>>1;for(let m=0;m<a;m++)u[p++]=h+f[x+m];d.count+=a,l.indexCount=p}staticVerts(t,e,i,n){let a=this.capturing.matrices,o=n*16;if(a[o]!==1||a[o+5]!==1||a[o+10]!==1||a[o+15]!==1||a[o+1]!==0||a[o+2]!==0||a[o+12]!==0||a[o+13]!==0||a[o+14]!==0)return-1;let l=this.texInfo(i)<<16,c=t*65536+(l>>>16),h=this.staticMap.get(c);if(h!==void 0)return h;if(this.staticTop-e<Su)return-1;this.staticTop-=e,h=this.staticTop;let d=t>>2;return this.vertArray.set(this.u32.subarray(d,d+e*8),h*8),this.infoArray.fill(l,h,h+e),this.staticMap.set(c,h),this.staticDirty.push(h,e),h}copyVerts(t,e,i,n,r){let a=this.capturing,o=a.vertCount;if(o+i>Su)return-1;let l=this.texInfo(r)<<16|n|(t===3?4096:0),c=this.u32,h=e>>2;if(t===1){let d=this.vertArray;for(let u=0,f=h,p=o*8;u<i;u++,f+=8,p+=8)d[p]=c[f],d[p+1]=c[f+1],d[p+2]=c[f+2],d[p+3]=0,d[p+4]=4294967295,d[p+5]=4278190080,d[p+6]=c[f+6],d[p+7]=c[f+7]}else this.vertArray.set(c.subarray(h,h+i*8),o*8);return this.infoArray.fill(l,o,o+i),a.vertCount=o+i,o}beginScene(){}endScene(){}clear(){}fillScreen(t,e,i){if(!i)return;let n=(i>>11&31)*527+23>>6,r=(i>>5&63)*259+33>>6,a=(i&31)*527+23>>6,o=new $t().setRGB(n/255,r/255,a/255,Ei);this.screenFill={color:o,flips:0,shownAt:0}}blitToScreen(t,e,i,n){!this.indexed||i.isPrimary||i.backBuffer||i===this.host.bufferScreen||e.l===0&&(this.capturing.sky={surface:i,start:n.l,rows:e.b})}setPalette(t){this.colors||this.setupIndexed(),this.colorsNext.set(t),this.colorVersion++}endFrame(){if(this.screenFill&&this.screenFill.flips++,this.colorVersion!==this.colorVersionSeen&&(this.colorVersionSeen=this.colorVersion,this.colorQueue.push(this.colorsNext.slice())),!this.drawsThisFrame)return;this.drawsThisFrame=0;let t=this.capturing;if(t.full=this.captureLevel===2,this.stats.ticksCaptured++,this.captureLevel>=1){let e=this.frameB,i=t.prevRow;i.fill(-1,0,t.matrixCount);for(let[r,a]of t.matKeys){let o=e.matKeys.get(r);o!==void 0&&(i[a]=o)}this.pairMoving(t,e),this.pairMovingVerts(t,e);let n=this.frameA;this.frameA=this.frameB,this.frameB=t,this.capturing=n}t.full&&(this.lastFull=t,this.pendingUpload=!0,this.vertCountFull=t.vertCount,this.indexCountFull=t.indexCount,this.batchesFull=t.batches),this.capturing.reset(),this.occ.clear(),this.worldDirty=!0}materialFor(t){let e=this.materials.get(t);if(e)return e;let i=t&1,n=t>>17&1;if(t>>19&1)return e=this.indexedMaterial(t,n),this.materials.set(t,e),e;e=new rn({glslVersion:Bn,vertexShader:Mp,fragmentShader:Hv,uniforms:{uMatrices:this.uniformsShared.uMatrices,uViewProj:{value:this.sceneVP},uClipMap:{value:n?this.hudClipMap:this.clipMap},uScreenMap:{value:n?this.hudScreenMap:this.screenMap},uFogColor:{value:new $t},uFog:{value:t>>13&1},uMapBlend:{value:t>>14&7},uNearest:{value:t>>18&1},uTex0:this.uniformsShared.uTex0,uTex1:this.uniformsShared.uTex1,uTex2:this.uniformsShared.uTex2,uTex3:this.uniformsShared.uTex3,uTex4:this.uniformsShared.uTex4,uTex5:this.uniformsShared.uTex5},side:ke,depthTest:(t>>9&1)===1,depthWrite:(t>>10&1)===1,toneMapped:!1}),i?(e.blending=nl,e.blendEquation=an,e.blendSrc=bp[t>>1&15]||Yr,e.blendDst=bp[t>>5&15]||qr):e.blending=Qe;let r=t>>11&3;return r&&(e.polygonOffset=!0,e.polygonOffsetFactor=-r,e.polygonOffsetUnits=-r*2),this.materials.set(t,e),e}updateClipMap(){let t=this.area.w/this.area.h,e=this.vp?this.vp.clipY:.75,i=this.vp?this.vp.width:640,n=this.vp?this.vp.height:480,r=t>=4/3?.75*t:1,a=t>=4/3?e:e*(4/3)/t;this.xr=r,this.yr=a,this.clipY=e,this.modeW=i,this.modeH=n;let o=this.indexed?this.modeGrid():null,l=o?1/o.width:0,c=o?-1/o.height:0,h=(d,u)=>{d.set(1/r,0,0,l,0,1/a,0,c,0,0,2,-1,0,0,0,1),u.set(2/i/r,0,0,-1/r,0,-2*e/n/a,0,e/a,0,0,2,-1,0,0,0,1)};h(this.clipMap,this.screenMap),h(this.hudClipMap,this.hudScreenMap)}get maxSamples(){return this.three.capabilities.maxSamples||0}setRenderSize(t,e,i=null,n=null){if(this.viewW=t,this.viewH=e,this.area=i||{x:0,y:0,w:t,h:e},this.effective=n||{width:this.area.w,height:this.area.h},this.three.setSize(t,e,!1),this.indexed)return this.updateClipMap(),this.indexedTargets(),!0;let r=this.effective.samples||0,a=!r&&this.effective.width===this.area.w&&this.effective.height===this.area.h,o=!0;a?this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null):(!this.renderTarget||this.renderTarget.width!==this.effective.width||this.renderTarget.height!==this.effective.height||this.renderTarget.samples!==r)&&(this.renderTarget&&this.renderTarget.dispose(),this.renderTarget=new Ue(this.effective.width,this.effective.height,{minFilter:ye,magFilter:ye,depthBuffer:!0,stencilBuffer:!1,colorSpace:Ei,samples:r}),o=this.targetWorks(this.renderTarget),o||(this.renderTarget.dispose(),this.renderTarget=null),this.blitQuad.material.uniforms.map.value=this.renderTarget?this.renderTarget.texture:null);let l=this.blitQuad.material.uniforms,c=this.effective.width/this.area.w,h=this.effective.height/this.area.h;return l.taps.value=Math.max(1,Math.min(6,Math.ceil(Math.max(c,h)-.01))),l.footprint.value.set(c/this.effective.width,h/this.effective.height),this.updateClipMap(),o}targetWorks(t){let e=this.three,i=e.getContext();for(;i.getError()!==i.NO_ERROR;);try{e.initRenderTarget(t),e.setRenderTarget(t);let n=i.checkFramebufferStatus(i.FRAMEBUFFER);e.clear(!0,!0,!1);let r=i.getError();return e.setRenderTarget(null),n===i.FRAMEBUFFER_COMPLETE&&r!==i.OUT_OF_MEMORY&&!i.isContextLost()}catch{return e.setRenderTarget(null),!1}}blitSetup(){let t=new je;t.setAttribute("position",new Ne(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new rn({glslVersion:Bn,uniforms:{map:{value:null},taps:{value:1},footprint:{value:new Yt}},vertexShader:"in vec3 position; out vec2 vUV; void main() { vUV = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D map; uniform int taps; uniform vec2 footprint; in vec2 vUV; out vec4 c;
        void main() {
          if (taps <= 1) { c = texture(map, vUV); return; }
          vec4 sum = vec4(0.0);
          float n = float(taps);
          for (int j = 0; j < 6; j++) {
            if (j >= taps) break;
            for (int i = 0; i < 6; i++) {
              if (i >= taps) break;
              sum += texture(map, vUV + (vec2(float(i), float(j)) + 0.5 - n * 0.5) / n * footprint);
            }
          }
          c = sum / (n * n);
        }`,depthTest:!1,depthWrite:!1});this.blitQuad=new He(t,e),this.blitQuad.frustumCulled=!1,this.blitScene=new En,this.blitScene.add(this.blitQuad)}setIndexed(t){this.indexed=t,t&&!this.colors&&this.setupIndexed(),t||this.releaseIndexed()}releaseIndexed(){for(let t of[this.worldIndex8,this.worldColor8,this.hud8])t&&t.dispose();if(this.worldIndex8=null,this.worldColor8=null,this.hud8=null,this.pageTexture&&this.pageTexture.image.width>1){this.pageTexture.dispose(),this.pageTexture=this.redTexture(1,1);for(let t of this.materials.values())t.uniforms.uPage&&(t.uniforms.uPage.value=this.pageTexture)}}modeGrid(t=this.area){return lc(this.modeW,this.modeH,t.w/t.h)}setupIndexed(){let t=(r,a)=>{let o=new Rn(new Uint8Array(r*a),r,a,Zs,Oe);return o.internalFormat="R8",o.minFilter=ue,o.magFilter=ue,o.generateMipmaps=!1,o.unpackAlignment=1,o.colorSpace=xi,o};this.redTexture=t,this.colorsNext=new Uint8Array(1024),this.colors=new Rn(new Uint8Array(1024),256,1,We,Oe),this.colors.minFilter=ue,this.colors.magFilter=ue,this.colors.generateMipmaps=!1,this.colors.colorSpace=xi,this.pageTexture=t(1,1),this.skyTexture=t(1,1),this.stippleWorld=new pe(1,1,0,0),this.stippleHud=new pe(1,1,0,0),this.worldHeight={value:480},this.hudHeight={value:480};let e=new je;e.setAttribute("position",new Ne(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=(r,a,o)=>{let l=new He(e,new rn({glslVersion:Bn,uniforms:r,vertexShader:a,fragmentShader:o,depthTest:!1,depthWrite:!1,blending:Qe}));l.frustumCulled=!1;let c=new En;return c.add(l),{scene:c,uniforms:r}};this.skyPass=i({uSky:{value:this.skyTexture},uReach:{value:new Yt},uMode:{value:new Yt},uClipY:{value:.75},uStart:{value:0},uRows:{value:0},uSourceWidth:{value:1}},wp,Yv),this.colorPass=i({uIndex:{value:null},uColors:{value:this.colors}},wp,Kv);let n="in vec3 position; out vec2 vUV; void main() { vUV = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";this.screenPass=i({uWorld:{value:null},uHud:{value:null},uWorldSize:{value:new Yt},uHudSize:{value:new Yt},uOutSize:{value:new Yt}},n,$v)}indexedMaterial(t,e){let i=new rn({glslVersion:Bn,vertexShader:Xv,fragmentShader:qv,uniforms:{uMatrices:this.uniformsShared.uMatrices,uViewProj:{value:this.sceneVP},uClipMap:{value:e?this.hudClipMap:this.clipMap},uScreenMap:{value:e?this.hudScreenMap:this.screenMap},uFogColor:{value:new $t},uPage:{value:this.pageTexture},uColors:{value:this.colors},uDirect:{value:e},uStipple:{value:e?this.stippleHud:this.stippleWorld},uTargetHeight:e?this.hudHeight:this.worldHeight},side:ke,depthTest:(t>>9&1)===1,depthWrite:(t>>10&1)===1,blending:Qe,toneMapped:!1}),n=t>>11&3;return n&&(i.polygonOffset=!0,i.polygonOffsetFactor=-n,i.polygonOffsetUnits=-n*2),i}indexedTargets(){this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null);let{width:t,height:e}=this.effective;this.grid=this.modeGrid();let i=(l,c,h)=>new Ue(l,c,{minFilter:ye,magFilter:ye,depthBuffer:h,stencilBuffer:!1,colorSpace:Ei}),n=(l,c,h)=>l&&l.width===c&&l.height===h;n(this.worldIndex8,t,e)||(this.worldIndex8&&this.worldIndex8.dispose(),this.worldColor8&&this.worldColor8.dispose(),this.worldIndex8=new Ue(t,e,{format:Zs,type:Oe,internalFormat:"R8",minFilter:ue,magFilter:ue,depthBuffer:!0,stencilBuffer:!1}),this.worldColor8=i(t,e,!1),this.worldIndex8Fresh=!0),n(this.hud8,this.grid.width,this.grid.height)||(this.hud8&&this.hud8.dispose(),this.hud8=i(this.grid.width,this.grid.height,!0));let r=(this.grid.width-this.modeW)/2,a=(this.grid.height-this.modeH)/2;this.stippleWorld.set(this.grid.width/t,this.grid.height/e,r,a),this.stippleHud.set(1,1,r,a),this.worldHeight.value=e,this.hudHeight.value=this.grid.height;let o=this.screenPass.uniforms;o.uWorld.value=this.worldColor8.texture,o.uHud.value=this.hud8.texture,o.uWorldSize.value.set(t,e),o.uHudSize.value.set(this.grid.width,this.grid.height),o.uOutSize.value.set(this.area.w,this.area.h),this.colorPass.uniforms.uIndex.value=this.worldIndex8.texture}syncSurface(t,e,i){if(t.syncedTexture===e&&t.syncedGeneration===t.generation)return e;let n=t.memory(),r=this.m.u8.subarray(n,n+t.pitch*t.height),a=e;return(a.image.width!==t.pitch||a.image.height!==t.height)&&(a.dispose(),a=this.redTexture(t.pitch,t.height),i(a)),a.image.data.set(r),a.needsUpdate=!0,t.syncedTexture=a,t.syncedGeneration=t.generation,a}nextColors(){if(!this.colorQueue.length)return;let t=this.colorsShown?this.colorQueue.shift():this.colorQueue[this.colorQueue.length-1];this.colorsShown||(this.colorQueue.length=0),this.colorsShown=!0,this.colors.image.data.set(t),this.colors.needsUpdate=!0}presentIndexed(t){let{three:e,area:i}=this;if(this.worldIndex8||this.indexedTargets(),this.nextColors(),this.pageSurface&&(this.pageTexture=this.syncSurface(this.pageSurface,this.pageTexture,n=>{for(let r of this.materials.values())r.uniforms.uPage&&(r.uniforms.uPage.value=n)})),e.setRenderTarget(this.worldIndex8),this.worldIndex8Fresh?(this.worldIndex8Fresh=!1,e.setClearColor(0,1),e.clear(!0,!0,!1)):e.clear(!1,!0,!1),t.sky){let n=this.skyPass.uniforms;this.skyTexture=this.syncSurface(t.sky.surface,this.skyTexture,r=>{n.uSky.value=r}),n.uReach.value.set(this.xr,this.yr),n.uMode.value.set(this.modeW,this.modeH),n.uClipY.value=this.clipY,n.uStart.value=t.sky.start,n.uRows.value=t.sky.rows,n.uSourceWidth.value=t.sky.surface.width,e.render(this.skyPass.scene,this.camera)}e.render(this.sceneWorld,this.camera),e.setRenderTarget(this.worldColor8),e.render(this.colorPass.scene,this.camera),e.setRenderTarget(this.hud8),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(this.sceneHud,this.camera),e.setRenderTarget(null),e.setViewport(0,0,this.viewW,this.viewH),e.setScissorTest(!1),e.setClearColor(0,1),e.clear(!0,!0,!1),e.setViewport(i.x,this.viewH-i.y-i.h,i.w,i.h),e.render(this.screenPass.scene,this.camera)}pairMoving(t,e){let i=t.prevRow,n=t.matrices,r=e.matrices,a=(o,l)=>{let c=n[o+12]-r[l+12],h=n[o+13]-r[l+13],d=n[o+14]-r[l+14];return c*c+h*h+d*d};for(let[o,l]of t.meshRows){let c=e.meshRows.get(o);if(!c||l.length<2&&c.length<2)continue;let h=c.length!==l.length;for(let x=0;!h&&x<l.length;x++)h=a(l[x]*16,c[x]*16)>1e-6;if(!h||c.length*l.length>4e4)continue;let d=[];for(let x=0;x<l.length;x++)for(let m=0;m<c.length;m++){let g=a(l[x]*16,c[m]*16);g<=ir&&d.push(g,x,m)}let u=[];for(let x=0;x<d.length;x+=3)u.push(x);u.sort((x,m)=>d[x]-d[m]);for(let x of l)i[x]=-1;let f=new Uint8Array(c.length),p=new Uint8Array(l.length);for(let x of u){let m=d[x+1],g=d[x+2];p[m]||f[g]||(p[m]=1,f[g]=1,i[l[m]]=c[g])}}}pairMovingVerts(t,e){let i=new Map,n=new Map;for(let[a,o]of t.dynamic){let l=Math.floor(a/64),c=i.get(l);c||i.set(l,c=[]),c.push(a)}for(let[a,o]of e.dynamic){let l=Math.floor(a/64),c=n.get(l);c||n.set(l,c=[]),c.push(o)}let r=(a,o)=>{let l=0,c=0,h=0;for(let d=0,u=o.offset;d<o.count;d++,u+=3)l+=a[u],c+=a[u+1],h+=a[u+2];return[l/o.count,c/o.count,h/o.count]};for(let[a,o]of i){let l=n.get(a);if(!l)continue;if(o.length===1&&l.length===1){t.dynPair.set(o[0],l[0]);continue}if(o.length*l.length>4e4){for(let x of o){let m=e.dynamic.get(x);m&&t.dynPair.set(x,m)}continue}let c=o.map(x=>r(t.dynFloats,t.dynamic.get(x))),h=l.map(x=>r(e.dynFloats,x)),d=[];for(let x=0;x<o.length;x++){let m=t.dynamic.get(o[x]).count;for(let g=0;g<l.length;g++){if(l[g].count!==m)continue;let w=c[x][0]-h[g][0],L=c[x][1]-h[g][1],b=c[x][2]-h[g][2],M=w*w+L*L+b*b;M<=ir&&d.push(M,x,g)}}let u=[];for(let x=0;x<d.length;x+=3)u.push(x);u.sort((x,m)=>d[x]-d[m]);let f=new Uint8Array(l.length),p=new Uint8Array(o.length);for(let x of u){let m=d[x+1],g=d[x+2];p[m]||f[g]||(p[m]=1,f[g]=1,t.dynPair.set(o[m],l[g]))}}}blendPalette(t){let e=this.frameB,i=this.frameA,n=this.palette,r=e.matrices,a=i.matrices,o=e.prevRow,l=e.matrixCount;for(let c=0;c<l;c++){let h=o[c],d=c*16;if(h<0||t>=1){for(let m=0;m<16;m++)n[d+m]=r[d+m];continue}let u=h*16,f=r[d+12]-a[u+12],p=r[d+13]-a[u+13],x=r[d+14]-a[u+14];if(f*f+p*p+x*x>ir){for(let m=0;m<16;m++)n[d+m]=r[d+m];continue}if(Zv(a,u,r,d)<Bv){for(let m=0;m<16;m++)n[d+m]=r[d+m];n[d+12]=a[u+12]+f*t,n[d+13]=a[u+13]+p*t,n[d+14]=a[u+14]+x*t;continue}for(let m=0;m<16;m++)n[d+m]=a[u+m]+(r[d+m]-a[u+m])*t}if(this.matrixTexture.needsUpdate=!0,e.dynamic.size&&i.dynamic.size){let c=this.vertFloats,h=e.dynFloats,d=i.dynFloats;for(let[u,f]of e.dynamic){let p=e.dynPair.get(u);if(!p||p.count!==f.count)continue;let x=f.offset,m=p.offset,g=f.base*8,w=h[x]-d[m],L=h[x+1]-d[m+1],b=h[x+2]-d[m+2];if(!(w*w+L*L+b*b>ir))for(let M=0;M<f.count;M++,x+=3,m+=3,g+=8)c[g]=d[m]+(h[x]-d[m])*t,c[g+1]=d[m+1]+(h[x+1]-d[m+1])*t,c[g+2]=d[m+2]+(h[x+2]-d[m+2])*t}this.dynamicDirty=!0}if(e.shadowParts.length){let c=null;if(t<1&&e.hasShadowPose&&i.hasShadowPose){let u=e.shadowPose,f=i.shadowPose,p=u[12]-f[12],x=u[13]-f[13],m=u[14]-f[14];if(p*p+x*x+m*m<=ir){let g=this.shadowMove.elements;for(let w=0;w<16;w++)g[w]=f[w]+(u[w]-f[w])*t;this.shadowInverse.fromArray(u).invert(),c=this.shadowMove.multiply(this.shadowInverse).elements}}let h=this.vertFloats,d=e.dynFloats;for(let u of e.shadowParts){let f=u.offset,p=u.base*8;for(let x=0;x<u.count;x++,f+=3,p+=8){let m=d[f],g=d[f+1],w=d[f+2];c?(h[p]=c[0]*m+c[4]*g+c[8]*w+c[12],h[p+1]=c[1]*m+c[5]*g+c[9]*w+c[13],h[p+2]=c[2]*m+c[6]*g+c[10]*w+c[14]):(h[p]=m,h[p+1]=g,h[p+2]=w)}}this.dynamicDirty=!0}if(e.hasView&&i.hasView&&t<1){let c=i.view,h=e.view,d=this.tmpV.elements;for(let x=0;x<16;x++)d[x]=c[x]+(h[x]-c[x])*t;let u=nr(c,0)-nr(h,0),f=nr(c,4)-nr(h,4),p=nr(c,8)-nr(h,8);u*u+f*f+p*p>ir&&this.tmpV.fromArray(h)}else e.hasView&&this.tmpV.fromArray(e.view);this.tmpP.fromArray(e.proj),this.sceneVP.multiplyMatrices(this.tmpP,this.tmpV)}uploadStreams(){let t=this.vertBuffer;t.clearUpdateRanges(),t.addUpdateRange(0,this.vertCountFull*8);let e=this.infoAttr;e.clearUpdateRanges(),e.addUpdateRange(0,this.vertCountFull);let i=this.staticDirty;for(let r=0;r<i.length;r+=2)t.addUpdateRange(i[r]*8,i[r+1]*8),e.addUpdateRange(i[r],i[r+1]);i.length=0,t.needsUpdate=!0,e.needsUpdate=!0;let n=this.indexAttr;n.clearUpdateRanges(),n.addUpdateRange(0,this.indexCountFull),n.needsUpdate=!0}syncMeshes(t,e,i){for(;e.length<i.length;){let n=new He(this.makeGeometry());n.frustumCulled=!1,n.matrixAutoUpdate=!1,e.push(n),t.add(n)}for(let n=0;n<e.length;n++){let r=e[n];if(n>=i.length){r.visible=!1;continue}let a=i[n];r.visible=!0;let o=this.materialFor(a.key);a.vp&&(o.uniforms.uViewProj.value=a.vp);let l=a.fogColor;o.uniforms.uFogColor.value.setRGB((l>>16&255)/255,(l>>8&255)/255,(l&255)/255,Ei),r.material=o,r.geometry.setDrawRange(a.start,a.count)}}drawScreenFill(){let t=this.screenFill,e=performance.now();if(t.shownAt&&(t.flips>1||e-t.shownAt>=Vv)){this.screenFill=null;return}t.shownAt||(t.shownAt=e);let{three:i,area:n}=this;i.setScissor(n.x,this.viewH-n.y-n.h,n.w,n.h),i.setScissorTest(!0),i.setClearColor(t.color,1),i.clear(!0,!1,!1),i.setScissorTest(!1)}present(t=1){if(!this.lastFull)return;let e=this.three,i=this.lastFull;if(this.blendPalette(t),this.pendingUpload)this.pendingUpload=!1,this.uploadStreams();else if(this.dynamicDirty){let o=this.vertBuffer;o.clearUpdateRanges(),o.addUpdateRange(0,this.vertCountFull*8),o.needsUpdate=!0}this.dynamicDirty=!1;let n=[],r=[];for(let o of i.batches)(o.hud?r:n).push(o);if(this.syncMeshes(this.sceneWorld,this.meshesWorld,n),this.syncMeshes(this.sceneHud,this.meshesHud,r),this.indexed){this.presentIndexed(i),this.stats.verts=i.vertCount,this.stats.indices=i.indexCount,this.stats.batches=i.batches.length,this.stats.matrices=i.matrixCount,this.stats.calls=e.info.render.calls;return}let a=this.area;e.setClearColor(0,1),this.renderTarget?(e.setRenderTarget(this.renderTarget),e.clear(!0,!0,!1),e.render(this.sceneWorld,this.camera),e.setRenderTarget(null),e.setViewport(0,0,this.viewW,this.viewH),e.setScissorTest(!1),e.clear(!0,!0,!1),e.setViewport(a.x,this.viewH-a.y-a.h,a.w,a.h),e.render(this.blitScene,this.camera)):(e.setViewport(0,0,this.viewW,this.viewH),e.setScissorTest(!1),e.clear(!0,!0,!1),e.setViewport(a.x,this.viewH-a.y-a.h,a.w,a.h),e.render(this.sceneWorld,this.camera)),e.setViewport(a.x,this.viewH-a.y-a.h,a.w,a.h),e.clearDepth(),e.render(this.sceneHud,this.camera),this.screenFill&&this.drawScreenFill(),this.stats.verts=i.vertCount,this.stats.indices=i.indexCount,this.stats.batches=i.batches.length,this.stats.matrices=i.matrixCount,this.stats.calls=e.info.render.calls}}});var Jv,jv,Qv,tS,eS,wu,Ep,iS,nS,sS,Ap,uc,Cp=Zt(()=>{xe();Jv=bt(7415532),jv=bt(7415548),Qv=bt(7415676),tS=5,eS=1,wu=.1,Ep=-.4,iS=.99/320*25-1,nS=480,sS=1.35,Ap=4096,uc=class{constructor(t){this.m=t,this.found=!1,this.groups={right:[],left:[],rank:[],stats:[],topCentre:[],plates:[],bottomCentre:[],panels:[],text:[],players:[],finish:[]},this.dx=0,this.dy=0,this.saved=[],this.scale=1,this.tilt={rotation:0,y:1,z:1},this.insets={left:0,right:0,top:0,bottom:0},this.tall=!1,this.leftShift=0}nameOf(t){let e=this.m,i=e.u32[t+56>>2];if(i<4194304||i>=e.u8.length-64)return"";let n="";for(let r=0;r<40;r++){let a=e.u8[i+r];if(!a)return n;if(a<32||a>126)return"";n+=String.fromCharCode(a)}return""}children(t){let e=this.m,i=e.u8.length-16,n=e.u32[t+120>>2];if(n<4194304||n>=i||n&3)return[];let r=e.u32[n+4>>2],a=e.u32[n+8>>2];if(r<4194304||a>=i||a<r||a-r>4096||r&3||a-r&3)return[];let o=[];for(let l=r;l<a;l+=4){let c=e.u32[l>>2];c>=4194304&&c<i&&!(c&3)&&o.push(c)}return o}scan(){let t=this.m,e=t.u32[Jv>>2];if(!e)return!1;let i=this.groups,n=new Set,r=(o,l)=>{if(!o||n.has(o)||l>8)return;n.add(o);let h=this.nameOf(o).toUpperCase();h==="SPEEDOMETER"?(i.right.push(o),i.panels.push(o)):h==="COMMUNICATOR"?(this.communicator=o,i.left.push(o),i.panels.push(o)):h.startsWith("OVL_PORTRAITS_")?i.left.push(o):h==="PORTRAITS"?i.rank.push(o):h.startsWith("PLAYER_")?i.players.push(o):/^STRING_FINISH_POS_\d$/.test(h)?i.finish.push(o):h==="STRING_RACE_TIME_VALUE"||h==="STRING_CUR_LAP"||h==="STRING_CUR_POS"||h==="STRING_RACE_TIME"||h==="STRING_LAP"||h==="STRING_POS"?i.stats.push(o):h==="OVL_TURNAROUND_FRAME"||h.startsWith("OVL_DIRECTION_")?i.plates.push(o):h==="STRING_COUNTDOWN_TIMER"||h==="STRING_GAME_TEXT"?i.topCentre.push(o):(h==="STRING_FINISH_TEXT"||h==="OVL_PROGRESS_BAR")&&i.bottomCentre.push(o);for(let d of this.children(o))r(d,l+1)};r(e,0);let a=t.u32[jv>>2];if(a){let o=t.u32[a+4>>2],l=t.u32[a+8>>2];for(let c=o;c&&c<l;c+=4)r(t.u32[c>>2],7)}i.text.push(...i.stats);for(let o of i.panels)for(let l of this.children(o))this.nameOf(l).toUpperCase().startsWith("STRING_")&&i.text.push(l);return this.found=!0,this.names=[...n].map(o=>this.nameOf(o)),!0}setShape(t,e=this.insets,i=this.cssSize,n=.75){this.aspect=t,this.insets=e,this.cssSize=i;let r=4/3;this.xr=t>=r?.75*t:1,this.yr=t>=r?n:n*r/t,this.dx=this.xr-1,this.dy=this.yr-n,this.scale=t<1&&i?Math.min(Math.max(1,nS/i.w),sS):1;let a=this.dy-e.top*2*this.yr,o=Math.round(Math.atan(a)*Ap/(2*Math.PI)),l=o*2*Math.PI/Ap;this.tilt={rotation:o,y:1/(Math.cos(l)+(.5+a)*Math.sin(l)),z:1/Math.cos(l)}}apply(){let t=this.m;this.found||this.scan();let{dx:e,scale:i,saved:n,tilt:r}=this,a=this.dy/.75,o=this.insets,l=o.left*2*this.xr,c=o.right*2*this.xr,h=o.top*2*this.yr/.75,d=o.bottom*2*this.yr/.75;n.length=0;let u=t.f32,f=(L,b)=>{let M=L>>2;n.push(M,u[M]),u[M]=b},p=(L,b)=>f(L,u[L>>2]*b),x=(L,b,M)=>{if(!(!b&&!M))for(let T of L)f(T+4,u[T+4>>2]+b),f(T+8,u[T+8>>2]+M)},m=this.groups,g=t.u32[Qv>>2],w=this.communicator?Math.max(0,Math.min(1,(u[this.communicator+4>>2]+1)/1.011)):1;if(i!==1){let L=(b,M,T)=>{for(let D of b)f(D+4,u[D+4>>2]*i+M*(1-i)),f(D+8,u[D+8>>2]*i+T*(1-i)),p(D+16,i),p(D+20,i)};L(m.right,1,-1),L(m.left,-1,-1),L(m.stats,1,1);for(let b of m.panels)p(b+124,i),p(b+128,i);for(let b of m.text)p(b+124,i)}if(x(m.right,e-c,-a+d),x(m.left,-e+Math.max(l,this.leftShift*w),-a+d),x(m.stats,e-c,a-h),x(m.topCentre,0,a-h),x(m.plates,0,a-h),r.rotation)for(let L of m.plates)f(L+28,r.rotation),p(L+20,r.y),p(L+24,r.z);if(x(m.bottomCentre,0,-a+d),g!==tS)x(m.rank,-e+l,a-h);else{let L=this.xr-1;for(let b of m.finish){let M=u[b+4>>2];L&&M>wu&&f(b+4,M+(M-wu)/(eS-wu)*L)}for(let b of m.players){let M=(Ep-u[b+4>>2])/(Ep-iS),T=Math.max(0,Math.min(1,M));x([b],(-e+l)*T,(a-h)*T)}}}restore(){let t=this.m.f32,e=this.saved;for(let i=e.length-2;i>=0;i-=2)t[e[i]]=e[i+1];e.length=0}}});function rS(s,t,e){let i=Math.floor(e.size/((e.bits>>3)*e.channels));if(!i||!e.ptr)return null;let n=Math.max(8e3,Math.min(96e3,e.baseFrequency)),r=s.createBuffer(e.channels,i,n);for(let a=0;a<e.channels;a++){let o=r.getChannelData(a);if(e.bits===8){let l=t.u8,c=e.ptr+a;for(let h=0;h<i;h++,c+=e.channels)o[h]=(l[c]-128)/128}else{let l=t.view,c=e.ptr+a*2;for(let h=0;h<i;h++,c+=2*e.channels)o[h]=l.getInt16(c,!0)/32768}}return r}var dc,Rp=Zt(()=>{dc=class{constructor(t=null,e=null){this.ctx=t,this.output=e,this.master=null,this.musicGainValue=1,this.sfxGainValue=1,this.muted=!1,this.m=null,this.clock=null,this.voices=new Set}attach(t,e=null){this.m=t,this.clock=e}ensureContext(){if(!this.ctx){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.master||(this.master=this.ctx.createGain(),this.applyMaster(),this.master.connect(this.output||this.ctx.destination)),this.ctx}resume(){let t=this.ensureContext();t&&t.state==="suspended"&&t.resume()}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}setMasterGain(t){this.sfxGainValue=t,this.applyMaster()}applyMaster(){this.master&&(this.master.gain.value=this.muted?0:this.sfxGainValue)}now(){return this.clock?this.clock.seconds:performance.now()/1e3}bufferFilled(t){if(t.audioBuffer)return;let e=this.ensureContext();e&&(t.audioBuffer=rS(e,this.m,t))}duplicate(t,e){t.audioBuffer=e.audioBuffer,t.voice=null,t.position=0,t.split=t.left=t.right=t.merge=null}chain(t){let e=this.ctx;t.left||(t.split=e.createChannelSplitter(2),t.left=e.createGain(),t.right=e.createGain(),t.merge=e.createChannelMerger(2),t.left.connect(t.merge,0,0),t.right.connect(t.merge,0,1),t.merge.connect(this.master),this.applyGains(t))}applyGains(t){if(!t.left)return;let e=Math.pow(10,Math.min(0,t.volume||0)/2e3),i=t.pan||0;t.left.gain.value=e*(i>0?Math.pow(10,-i/2e3):1),t.right.gain.value=e*(i<0?Math.pow(10,i/2e3):1)}play(t,e){let i=this.ensureContext();if(!i||!t.audioBuffer)return;t.voice&&this.stopVoice(t),this.chain(t);let n=i.createBufferSource();n.buffer=t.audioBuffer,n.loop=e,n.playbackRate.value=(t.frequency||t.baseFrequency)/t.baseFrequency,t.audioBuffer.numberOfChannels===1?(n.connect(t.left),n.connect(t.right)):(n.connect(t.split),t.split.connect(t.left,0),t.split.connect(t.right,1));let r=t.position||0;n.start(0,r),t.voice={source:n,loop:e,started:this.now(),offset:r,rate:n.playbackRate.value},t.position=0,this.voices.add(t)}stopVoice(t){let e=t.voice;if(e){try{e.source.stop(),e.source.disconnect()}catch{}t.position=this.positionOf(t,e),t.voice=null,this.voices.delete(t)}}positionOf(t,e){let i=(this.now()-e.started)*e.rate+e.offset,n=t.audioBuffer.duration;return e.loop?i%n:Math.min(i,n)}stop(t){this.stopVoice(t)}setPosition(t,e){let i=(t.bits>>3)*t.channels;t.position=e/i/t.baseFrequency}isPlaying(t){let e=t.voice;return e?e.loop?!0:(this.now()-e.started)*e.rate+e.offset>=t.audioBuffer.duration?(this.stopVoice(t),t.position=0,!1):!0:!1}setVolume(t){this.applyGains(t)}setPan(t){this.applyGains(t)}setFrequency(t,e){let i=t.voice;if(!i)return;let n=e/t.baseFrequency;n!==i.rate&&(i.offset=(this.now()-i.started)*i.rate+i.offset,i.started=this.now(),i.rate=n,i.source.playbackRate.value=n)}releaseBuffer(t){t.voice&&this.stopVoice(t),t.merge&&t.merge.disconnect(),t.audioBuffer=null}pauseAll(){this.muted=!0,this.applyMaster()}resumeAll(){this.muted=!1,this.applyMaster()}stopAll(){for(let t of[...this.voices])this.stopVoice(t)}}});function da(s){if(s.startsWith("Key"))return s.charCodeAt(3);if(s.startsWith("Digit"))return s.charCodeAt(5);if(s.startsWith("Numpad")&&s.length===7)return 96+Number(s[6]);let t=/^F(\d+)$/.exec(s);return t?111+Number(t[1]):{Escape:27,Enter:13,NumpadEnter:13,Space:32,Tab:9,Backspace:8,ShiftLeft:16,ShiftRight:16,ControlLeft:17,ControlRight:17,AltLeft:18,AltRight:18,ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40,PageUp:33,PageDown:34,End:35,Home:36,Insert:45,Delete:46,NumpadMultiply:106,NumpadAdd:107,NumpadSubtract:109,NumpadDecimal:110,NumpadDivide:111,Minus:189,Equal:187,Comma:188,Period:190,Slash:191,Semicolon:186,Quote:222,BracketLeft:219,BracketRight:221,Backslash:220,Backquote:192,CapsLock:20,NumLock:144,ScrollLock:145,PrintScreen:44,MetaLeft:91,MetaRight:92,ContextMenu:93}[s]||0}function lS(s){return s.code==="F5"||s.code==="F11"||s.code==="F12"||s.metaKey||s.ctrlKey&&(s.code==="KeyR"||s.shiftKey)}function Ip(s,t){let e=n=>{let r=t();if(r){if(lS(n)||n.preventDefault(),n.code===r.ignoreCode){n.type==="keyup"&&(r.ignoreCode=null);return}n.repeat?r.repeatEvent(n.code):r.keyEvent(n.code,n.type==="keydown")}};s.addEventListener("keydown",e),s.addEventListener("keyup",e);let i=()=>{let n=t();n&&n.clear()};s.addEventListener("blur",i),s.addEventListener("pagehide",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i()})}var Mu,aS,oS,cS,hS,fc,Tu=Zt(()=>{xe();Mu={Escape:1,Digit1:2,Digit2:3,Digit3:4,Digit4:5,Digit5:6,Digit6:7,Digit7:8,Digit8:9,Digit9:10,Digit0:11,Minus:12,Equal:13,Backspace:14,Tab:15,KeyQ:16,KeyW:17,KeyE:18,KeyR:19,KeyT:20,KeyY:21,KeyU:22,KeyI:23,KeyO:24,KeyP:25,BracketLeft:26,BracketRight:27,Enter:28,ControlLeft:29,KeyA:30,KeyS:31,KeyD:32,KeyF:33,KeyG:34,KeyH:35,KeyJ:36,KeyK:37,KeyL:38,Semicolon:39,Quote:40,Backquote:41,ShiftLeft:42,Backslash:43,KeyZ:44,KeyX:45,KeyC:46,KeyV:47,KeyB:48,KeyN:49,KeyM:50,Comma:51,Period:52,Slash:53,ShiftRight:54,NumpadMultiply:55,AltLeft:56,Space:57,CapsLock:58,F1:59,F2:60,F3:61,F4:62,F5:63,F6:64,F7:65,F8:66,F9:67,F10:68,NumLock:69,ScrollLock:70,Numpad7:71,Numpad8:72,Numpad9:73,NumpadSubtract:74,Numpad4:75,Numpad5:76,Numpad6:77,NumpadAdd:78,Numpad1:79,Numpad2:80,Numpad3:81,Numpad0:82,NumpadDecimal:83,F11:87,F12:88,NumpadEnter:156,ControlRight:157,NumpadDivide:181,PrintScreen:183,AltRight:184,Home:199,ArrowUp:200,PageUp:201,ArrowLeft:203,ArrowRight:205,End:207,ArrowDown:208,PageDown:209,Insert:210,Delete:211,MetaLeft:219,MetaRight:220,ContextMenu:221};aS={49:2,50:3,51:4,52:5,53:6,54:7,55:8,56:9,57:10,48:11,80:25,27:1,13:28,74:36,78:49,68:32,84:20},oS=new Set(["F11","F10","F9"]);cS={37:100,39:102,38:104,40:98},hS=27,fc=class{constructor(t){this.m=t,this.vk=new Uint8Array(256),this.dik=new Uint8Array(256),this.mouseX=0,this.mouseY=0,this.steer=0,this.joyY=0,this.buttons=0,this.spinCount=new Uint16Array(256),this.latched=[],this.touch={steer:0,gas:!1,brake:!1,buttons:0},this.pad={active:!1,steer:0,y:0,gas:!1,brake:!1,turbo:!1,horn:!1,handbrake:!1},this.device=1,this.keys={left:37,right:39,up:38,down:40,extra1:17,extra2:18,extra3:32},this.rampLeft=0,this.rampRight=0,this.pulses=[],this.ignoreCode=null,this.onClear=null}pressHost(t,e=0){this.vk[t]=1,e&&(this.dik[e]=128)}releaseHost(t,e=0){this.latchedHost=this.latchedHost||[],this.latchedHost.push([t,e])}pulseVk(t){this.vk[t]=1;let e=aS[t];e&&(this.dik[e]=128),this.pulses.push({vk:t,dik:e,ticks:2})}nextCameraKey(){let t=this.m.i32[bt(5872768)>>2];return t===0?52:t===3?49:50}updateJoystick(t){let{vk:e,keys:i}=this,n=this.touch,r=this.pad,a=u=>e[u]!==0||e[cS[u]]===1,o=2*t;this.rampLeft=Math.max(0,Math.min(1,this.rampLeft+(a(i.left)?o:-o))),this.rampRight=Math.max(0,Math.min(1,this.rampRight+(a(i.right)?o:-o)));let l=this.rampRight-this.rampLeft;Math.abs(n.steer)>Math.abs(l)&&(l=n.steer),r.active&&Math.abs(r.steer)>Math.abs(l)&&(l=r.steer),this.steer=l;let c=n.gas||a(i.up),h=n.brake||a(i.down),d=n.buttons;if((r.turbo||a(i.extra1))&&(d|=1),(r.horn||a(i.extra3))&&(d|=2),this.device===2)(r.handbrake||a(i.extra2))&&(d|=8),(c||r.gas)&&(d|=4),this.joyY=h||r.brake?-1:0;else{(r.handbrake||a(i.extra2)||n.buttons&8)&&(d|=4),d&=-9;let u=(c?1:0)-(h?1:0);this.joyY=u!==0||!r.active?u:r.y}this.buttons=d}keyEvent(t,e){if(oS.has(t))return;let i=Mu[t],n=da(t);if(e){let r=this.latched.indexOf(t);r>=0&&this.latched.splice(r,1),n&&(this.vk[n]=1),i&&(this.dik[i]=128)}else this.latched.push(t)}repeatEvent(t){let e=Mu[t],i=da(t);(i&&!this.vk[i]||e&&!this.dik[e])&&this.keyEvent(t,!0)}endTick(){this.spinCount.fill(0);for(let t=this.pulses.length-1;t>=0;t--){let e=this.pulses[t];--e.ticks<=0&&(this.vk[e.vk]=0,e.dik&&(this.dik[e.dik]=0),this.pulses.splice(t,1))}if(this.latchedHost&&this.latchedHost.length){for(let[t,e]of this.latchedHost)this.vk[t]=0,e&&(this.dik[e]=0);this.latchedHost.length=0}if(this.latched.length){for(let t of this.latched){let e=Mu[t],i=da(t);i&&(this.vk[i]=0),e&&(this.dik[e]=0)}this.latched.length=0}}clear(){this.onClear&&this.onClear(),this.vk.fill(0),this.dik.fill(0),this.latched.length=0,this.pulses.length=0,this.latchedHost&&(this.latchedHost.length=0),this.steer=0,this.joyY=0,this.buttons=0,this.rampLeft=0,this.rampRight=0,this.ignoreCode=null,this.touch.steer=0,this.touch.gas=!1,this.touch.brake=!1,this.touch.buttons=0}keyDown(t){return this.vk[t]?t===16?!0:++this.spinCount[t]<=8:!1}fillDeviceState(t,e,i){let n=this.m;if(t==="keyboard"){n.u8.fill(0,e,e+i);for(let r=0,a=0;r<i&&a<hS;r++)this.dik[r]&&(n.u8[e+r]=this.dik[r],a++)}else if(t==="joystick"){n.u8.fill(0,e,e+i),n.i32[e>>2]=Math.round((this.steer+1)*32767),n.i32[e+4>>2]=Math.round((1-this.joyY)*32767);for(let r=0;r<32;r++)this.buttons&1<<r&&(n.u8[e+48+r]=128)}else n.u8.fill(0,e,e+i)}}});function on(s,t=.18){if(!Number.isFinite(s))return 0;let e=Math.min(1,Math.abs(s)),i=Math.min(.99,Math.max(0,t));return e<=i?0:Math.sign(s)*(e-i)/(1-i)}function uS(s,t,{left:e,top:i,width:n,height:r}){if(!(n>0&&r>0))return{steer:0,throttle:0,brake:0};let a=(c,h)=>Math.max(-1,Math.min(1,on(c,.1)/(1-h))),o=a((s-e)/n*2-1,.2),l=a(1-(t-i)/r*2,.65);return{steer:o,throttle:Math.max(0,l),brake:Math.max(0,-l)}}function rr(s,t){let e=0,i=n=>{n.timeStamp-e<400||(e=n.timeStamp,t(n))};s.addEventListener("click",i),s.addEventListener("pointerup",n=>{if(n.pointerType!=="touch"||n.isPrimary)return;let r=s.getBoundingClientRect();n.clientX>=r.left&&n.clientX<=r.right&&n.clientY>=r.top&&n.clientY<=r.bottom&&(n.preventDefault(),i(n))})}var pc,mc=Zt(()=>{pc=class{constructor(t,e){this.root=t,this.getInput=e,this.state={steer:0,throttle:0,brake:0},this.buttons=0,this.releases=new Map,this.pressed=new Map,this.wheel=t.querySelector("#touch-wheel"),this.bindWheel(this.wheel);for(let i of t.querySelectorAll("button[data-button]"))this.bindHold(i,Number(i.dataset.button));for(let i of t.querySelectorAll("button[data-vk]"))this.bindKey(i,Number(i.dataset.vk),i.dataset.dik?Number(i.dataset.dik):0);this.wheel.addEventListener("contextmenu",i=>i.preventDefault())}bindPress(t,e){let i=new Map;this.pressed.set(t,i),t.addEventListener("pointerdown",r=>{if(r.pointerType==="mouse"&&r.button!==0)return;r.preventDefault();let a=r.pointerId;if(i.has(a))return;let o=this.releases.get(a);o&&o();let l=()=>{i.delete(a)&&(this.releases.delete(a),t.classList.toggle("held",i.size>0),i.size||e(!1),t.hasPointerCapture(a)&&t.releasePointerCapture(a))};i.set(a,l),this.releases.set(a,l),t.setPointerCapture(a),t.classList.add("held"),i.size===1&&e(!0)});let n=r=>{let a=i.get(r.pointerId);a&&a()};for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,n);t.addEventListener("contextmenu",r=>r.preventDefault())}bindWheel(t){let e=null,i=null,n=({steer:a=0,throttle:o=0,brake:l=0}={})=>{t.dataset.steer=String(a),t.dataset.drive=o?"forward":l?"reverse":"neutral",t.style.setProperty("--steer-angle",`${a*90}deg`),t.classList.toggle("held",e!==null)},r=a=>{let o=uS(a.clientX,a.clientY,t.getBoundingClientRect());this.state=o,n(o),this.push()};t.addEventListener("pointerdown",a=>{if(a.pointerType==="mouse"&&a.button!==0||(a.preventDefault(),e!==null))return;let o=this.releases.get(a.pointerId);o&&o(),e=a.pointerId;let l=e;i=()=>{e===l&&(e=null,i=null,this.releases.delete(l),this.state={steer:0,throttle:0,brake:0},n(),this.push(),t.hasPointerCapture(l)&&t.releasePointerCapture(l))},this.releases.set(l,i),t.setPointerCapture(l),r(a)}),t.addEventListener("pointermove",a=>{a.pointerId===e&&(a.preventDefault(),r(a))});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,o=>{o.pointerId===e&&i&&i()});n()}bindHold(t,e){this.bindPress(t,i=>{i?this.buttons|=1<<e:this.buttons&=~(1<<e),this.push()})}bindKey(t,e,i){this.bindPress(t,n=>{let r=this.getInput();r&&(n?r.pressHost(e,i):r.releaseHost(e,i))})}push(){let t=this.getInput();t&&(t.touch.steer=this.state.steer,t.touch.gas=this.state.throttle>0,t.touch.brake=this.state.brake>0,t.touch.buttons=this.buttons)}releaseAll(){for(let t of[...this.releases.values()])t();this.buttons=0,this.state={steer:0,throttle:0,brake:0},this.push()}releaseControl(t){let e=this.pressed.get(t);if(e)for(let i of[...e.values()])i()}relayout(){let t=this.wheel.getBoundingClientRect(),e=this.wheelRect;this.wheelRect=t,e&&(Math.abs(e.left-t.left)>1||Math.abs(e.top-t.top)>1||Math.abs(e.width-t.width)>1)&&this.releaseAll()}setVisible(t){this.root.hidden=!t,t||this.releaseAll()}}});var Eu,ar,Au=Zt(()=>{mc();Eu={a:0,b:1,y:3,lb:4,back:8,start:9,reset:10,taunt:12},ar=class{constructor(t=()=>.18){this.last=new Map,this.deadzone=t,this.quiet=new Set,this.padIndex=null,this.lookingBack=!1,this.onFound=null,this.onSettings=null}pad(){let t;try{t=navigator.getGamepads?navigator.getGamepads():[]}catch{return null}for(let e of t)if(e&&e.connected&&e.mapping==="standard")return e;for(let e of t)if(e&&e.connected)return e;return null}connected(){return this.pad()!==null}edge(t,e){let i=this.last.get(t)||!1;return this.last.set(t,e),e&&!i}menuKeys(t){let e=a=>(t.buttons[a]?t.buttons[a].value:0)>.5,i=this.deadzone(),n=on(t.axes[1]||0,i),r=on(t.axes[0]||0,i);return{ArrowUp:e(12)||n<-.5,ArrowDown:e(13)||n>.5,ArrowLeft:e(14)||r<-.5,ArrowRight:e(15)||r>.5,Enter:e(0),Escape:e(1),Tab:e(5)}}pollMenu(t){let e=this.pad();if(e)for(let[i,n]of Object.entries(this.menuKeys(e))){let r=this.last.get("menu"+i)||!1;if(n!==r){if(this.last.set("menu"+i,n),!n&&this.quiet.delete(i))continue;t(i,n)}}}resync(){this.last.clear(),this.quiet.clear(),this.padIndex=null,this.lookingBack=!1;let t=this.pad();if(t){for(let[e,i]of Object.entries(this.menuKeys(t)))this.last.set("menu"+e,i),i&&this.quiet.add(e);for(let[e,i]of Object.entries(Eu))this.last.set(e,(t.buttons[i]?t.buttons[i].value:0)>.5)}}settle(){let t=this.pad();if(t)for(let[e,i]of Object.entries(Eu))this.last.set(e,(t.buttons[i]?t.buttons[i].value:0)>.5)}lost(t,e,i){Object.assign(t.pad,{active:!1,steer:0,y:0,gas:!1,brake:!1,turbo:!1,horn:!1,handbrake:!1}),this.lookingBack&&t.releaseHost(51,4),this.lookingBack=!1,this.last.clear(),this.padIndex=null,!e&&!i&&t.pulseVk(80)}pollRace(t,e,i){let n=this.pad(),r=t.pad;if(this.padIndex!==null&&(!n||n.index!==this.padIndex)&&this.lost(t,e,i),!n)return;this.padIndex===null&&(this.padIndex=n.index,this.onFound&&this.onFound()),r.active=!0;let a=f=>n.buttons[f]?n.buttons[f].value:0,o=f=>a(f)>.5,l=this.deadzone(),c=-on(n.axes[1]||0,l);r.steer=on(n.axes[0]||0,l);let h=n.mapping==="standard";if(h){o(14)&&(r.steer=-1),o(15)&&(r.steer=1);let f=Math.max(a(7),o(0)?1:0)-Math.max(a(6),o(1)||o(13)?1:0);r.y=Math.abs(c)>Math.abs(f)?c:f,r.gas=a(7)>.2||o(0),r.brake=a(6)>.2||o(1)||o(13)||c<-.5,r.turbo=o(2),r.horn=o(3),r.handbrake=o(5)}else{let f=t.device===2;r.y=c,r.gas=f&&o(2),r.brake=c<-.5,r.turbo=o(0),r.horn=o(1),r.handbrake=o(f?3:2)}let d={};for(let[f,p]of Object.entries(Eu))d[f]=this.edge(f,o(p));let u=h&&!e&&o(11);if(u!==this.lookingBack&&(this.lookingBack=u,u?t.pressHost(51,4):t.releaseHost(51,4)),e){d.a&&t.pulseVk(e===2?74:1),d.b&&t.pulseVk(e===2?78:1),d.start&&t.pulseVk(1),d.y&&this.onSettings&&this.onSettings();return}i&&d.a&&t.pulseVk(32),h&&(d.start&&t.pulseVk(80),d.back&&t.pulseVk(27),d.lb&&t.pulseVk(t.nextCameraKey()),d.reset&&t.pulseVk(13),d.taunt&&t.pulseVk(84))}}});var Vn,Pp,dS,gc,Lp=Zt(()=>{xe();Vn={UP:200,DOWN:208,LEFT:203,RIGHT:205},Pp=bt(7429816),dS=bt(4893728),gc=class{constructor(t,e){this.m=t.m,this.input=e,this.stuck=0,this.reversing=0,this.attempts=0,this.state=null}carState(){let{m:t}=this,e=t.view,i=t.i32[bt(7322200)>>2],n=t.u32[bt(7429712)>>2]+i*240,r=t.u32[bt(7581904)>>2]+e.getInt32(n+36,!0)*169,a=o=>e.getFloat32(r+o,!0);return{index:i,chunk:e.getInt32(n+52,!0),side:e.getInt32(n+80,!0),pos:[a(80),a(84),a(88)],right:[a(16),a(20),a(24)],forward:[a(48),a(52),a(56)],speed:e.getFloat32(n+196,!0)}}nextWaypoint(t){let{m:e}=this,i=e.u32[Pp>>2]+t*80;for(let n of[20,24,28]){let r=e.i32[i+n>>2];if(r>=0)return r}return-1}waypointPos(t){let e=this.m.view,i=this.m.u32[Pp>>2]+t*80+8;return[e.getFloat32(i,!0),e.getFloat32(i+4,!0),e.getFloat32(i+8,!0)]}angleTo(t,e){let i=e[0]-t.pos[0],n=e[2]-t.pos[2];return Math.atan2(i*t.right[0]+n*t.right[2],i*t.forward[0]+n*t.forward[2])*180/Math.PI}tick(){let t=this.carState();this.state=t;let{dik:e}=this.input,i=this.m.call(dS,[t.index,t.side===0||t.side===1?t.side:-1]);i<0&&(i=this.lastWaypoint??-1),this.lastWaypoint=i;let n=0,r=0;if(i>=0){let l=i;for(let c=0;c<2&&l>=0;c++)l=this.nextWaypoint(l);l>=0&&(n=this.angleTo(t,this.waypointPos(l)));for(let c=0;c<4&&l>=0;c++)l=this.nextWaypoint(l);l>=0&&(r=this.angleTo(t,this.waypointPos(l)))}if(Math.abs(t.speed)>3&&(this.moved=!0),Math.abs(t.speed)<1.5&&this.moved?this.stuck++:this.reversing||(this.stuck=0),this.reversing>0){this.reversing--,e[Vn.UP]=0,e[Vn.DOWN]=128,e[Vn.LEFT]=n>0?128:0,e[Vn.RIGHT]=n>0?0:128,this.reversing||(this.stuck=0);return}if(this.stuck>120){this.attempts++,this.attempts%3===0?(this.input.pulseVk(13),this.stuck=0):this.reversing=70;return}let a=Math.max(8,32-Math.abs(r)*.55),o=t.speed-a;e[Vn.UP]=o<0?128:0,e[Vn.DOWN]=o>2?128:0,e[Vn.LEFT]=n<-3?128:0,e[Vn.RIGHT]=n>3?128:0}}});function Ru(s,t){if(!s)return[];let e=s.samples?`MSAA ${s.samples}\xD7`:St("MSAA uit","MSAA aus"),i=[St(`3D-beeld: ${s.width} \xD7 ${s.height} pixels \xB7 schaal ${er(Math.round((s.scale||1)*100))} \xB7 ${e}`,`3D-Bild: ${s.width} \xD7 ${s.height} Pixel \xB7 Skalierung ${er(Math.round((s.scale||1)*100))} \xB7 ${e}`)];return s.reason==="gpu"&&i.push(St(`GPU-limiet: de videokaart tekent niet groter dan ${t} pixels breed of hoog.`,`GPU-Limit: Die Grafikkarte zeichnet nicht gr\xF6\xDFer als ${t} Pixel in Breite oder H\xF6he.`)),s.reason==="memory"&&i.push(St("Zo groot past niet in het videogeheugen: de schaal is verlaagd.","So gro\xDF passt nicht in den Grafikspeicher: Die Skalierung wurde verringert.")),s.samplesReason==="indexed"&&i.push(St("MSAA werkt niet in de 8-bit modi van het spel.","MSAA wirkt nicht in den 8-Bit-Modi des Spiels.")),s.samplesReason==="gpu"&&i.push(St(`Deze videokaart kan hooguit ${s.samples}\xD7 MSAA.`,`Diese Grafikkarte kann h\xF6chstens ${s.samples}\xD7 MSAA.`)),s.samplesReason==="memory"&&i.push(St(`${s.askedSamples}\xD7 MSAA past bij deze schaal niet in het videogeheugen: ${s.samples?s.samples+"\xD7":"uit"}.`,`${s.askedSamples}\xD7 MSAA passt bei dieser Skalierung nicht in den Grafikspeicher: ${s.samples?s.samples+"\xD7":"aus"}.`)),s.failed&&i.push(St(`${s.failed.width} \xD7 ${s.failed.height}${s.failed.samples?` met ${s.failed.samples}\xD7 MSAA`:""} lukte niet op deze videokaart. Het vorige beeld blijft.`,`${s.failed.width} \xD7 ${s.failed.height}${s.failed.samples?` mit ${s.failed.samples}\xD7 MSAA`:""} gelang auf dieser Grafikkarte nicht. Das vorige Bild bleibt.`)),i}var or,fS,Cu,xc,Iu=Zt(()=>{mc();xe();ps();or=[["auto",St("Automatisch (scherm)","Automatisch (Bildschirm)")],["360","360p"],["480","480p"],["600","600p"],["720","720p"],["900","900p"],["1080","1080p"],["1440","1440p"]],fS=[["auto","Automatisch"],["on",St("Aan","An")],["off",St("Uit","Aus")]],Cu=rc.map(s=>[String(s),s?s+"\xD7":St("Uit","Aus")]);xc=class{constructor(t,e,{onOpenChange:i,onReset:n,onStop:r,maxSize:a=()=>1/0}){this.root=t,this.settings=e,this.onOpenChange=i,this.maxSize=a,this.padLast={},this.padWait=!1;let o=h=>h.map(([d,u])=>`<option value="${d}">${u}</option>`).join("");t.innerHTML=`
      <h2>${St("Instellingen","Einstellungen")}</h2>
      <label>${St("3D-resolutie","3D-Aufl\xF6sung")} <select id="set-res">${o(or)}</select></label>
      <label>${St("Renderschaal","Renderskalierung")} <input id="set-scale" type="range" min="${la}" max="${ca}" step="${ds}"><output id="set-scale-out"></output></label>
      <label>${St("Anti-aliasing (MSAA)","Kantengl\xE4ttung (MSAA)")} <select id="set-msaa">${o(Cu)}</select></label>
      <p id="set-effective" aria-live="polite"></p>
      <label>${St("Volume","Lautst\xE4rke")} <input id="set-volume" type="range" min="0" max="100" step="1"><output id="set-volume-out"></output></label>
      <label>${St("Aanraakbediening","Touch-Steuerung")} <select id="set-touch">${o(fS)}</select></label>
      <label>${St("Deadzone gamepad","Totzone Gamepad")} <input id="set-dead" type="range" min="0" max="50" step="1"><output id="set-dead-out"></output></label>
      <label class="check"><input id="set-fps" type="checkbox"> ${St("Beeldjes per seconde tonen","Bilder pro Sekunde zeigen")}</label>
      <label class="check"><input id="set-full" type="checkbox"> ${St("Volledig scherm","Vollbild")}</label>
      <label class="check"><input id="set-cog" type="checkbox"> ${St("Tandwiel tonen (F9)","Zahnrad zeigen (F9)")}</label>
      <div id="set-race"><button id="set-reset">${St("Auto terugzetten","Auto zur\xFCcksetzen")}</button><button id="set-stop">${St("Race stoppen","Rennen beenden")}</button></div>
      <button id="set-close">${St("Sluiten","Schlie\xDFen")}</button>`;let l=h=>t.querySelector("#"+h);this.$=l,l("set-res").addEventListener("change",h=>this.apply("resolution",h.target.value)),l("set-scale").addEventListener("input",h=>this.apply("renderScale",Number(h.target.value))),l("set-msaa").addEventListener("change",h=>this.apply("msaa",Number(h.target.value))),l("set-volume").addEventListener("input",h=>this.apply("volume",Number(h.target.value))),l("set-touch").addEventListener("change",h=>this.apply("touch",h.target.value)),l("set-dead").addEventListener("input",h=>this.apply("deadzone",Number(h.target.value)/100)),l("set-fps").addEventListener("change",h=>this.apply("showFps",h.target.checked)),l("set-full").addEventListener("change",h=>this.apply("fullscreen",h.target.checked)),l("set-cog").addEventListener("change",h=>this.apply("showCog",h.target.checked));let c=document.documentElement;!c.requestFullscreen&&!c.webkitRequestFullscreen&&(l("set-full").closest("label").hidden=!0),rr(l("set-close"),()=>this.close()),rr(l("set-reset"),()=>{this.close(),n()}),rr(l("set-stop"),()=>{this.close(),r()});for(let h of["keydown","keyup"])t.addEventListener(h,d=>{t.hidden||(d.stopPropagation(),h==="keydown"&&(d.code==="Escape"?(d.preventDefault(),d.repeat||this.close(d.code)):d.code==="F9"&&(d.preventDefault(),d.repeat||this.apply("showCog",!this.settings.get("showCog")))))})}apply(t,e){this.settings.set(t,e),this.refresh()}refresh(t=this.effective){let e=this.settings,i=this.$;i("set-res").value=String(e.get("resolution")),i("set-scale").value=e.get("renderScale"),i("set-scale-out").textContent=er(e.get("renderScale")),i("set-msaa").value=String(e.get("msaa")),i("set-volume").value=e.get("volume"),i("set-volume-out").textContent=e.get("volume")+"%",i("set-touch").value=e.get("touch"),i("set-dead").value=Math.round(e.get("deadzone")*100),i("set-dead-out").textContent=Math.round(e.get("deadzone")*100)+"%",i("set-fps").checked=e.get("showFps"),i("set-full").checked=e.get("fullscreen"),i("set-cog").checked=e.get("showCog"),this.effective=t,t&&(i("set-effective").textContent=Ru(t,this.maxSize()).join(" "))}get isOpen(){return!this.root.hidden}open(t){this.refresh(t),this.root.hidden=!1,this.$("set-res").focus({preventScroll:!0}),this.padWait=!0,this.padLast={},this.onOpenChange&&this.onOpenChange(!0)}close(t=null){this.root.hidden||(this.root.hidden=!0,this.onOpenChange&&this.onOpenChange(!1,t))}pollPad(t,e=.18){if(!t||this.root.hidden)return;let i=d=>(t.buttons[d]?t.buttons[d].value:0)>.5,n=on(t.axes[1]||0,e),r=on(t.axes[0]||0,e),a={up:i(12)||n<-.5,down:i(13)||n>.5,left:i(14)||r<-.5,right:i(15)||r>.5,a:i(0),b:i(1)};if(this.padWait){this.padWait=Object.values(a).some(Boolean),this.padLast=a;return}let o={};for(let d of Object.keys(a))o[d]=a[d]&&!this.padLast[d];this.padLast=a;let l=[...this.root.querySelectorAll("select, input, button")].filter(d=>d.offsetParent!==null&&!d.disabled),c=Math.max(0,l.indexOf(document.activeElement)),h=l[c];if(o.b)return this.close();if(o.up||o.down)return l[(c+(o.down?1:-1)+l.length)%l.length].focus({preventScroll:!1});if(h){if(o.left||o.right){let d=o.right?1:-1;h.tagName==="SELECT"?(h.selectedIndex=Math.max(0,Math.min(h.options.length-1,h.selectedIndex+d)),h.dispatchEvent(new Event("change"))):h.type==="range"&&(d>0?h.stepUp():h.stepDown(),h.dispatchEvent(new Event("input")))}o.a&&(h.type==="checkbox"?(h.checked=!h.checked,h.dispatchEvent(new Event("change"))):h.tagName==="BUTTON"&&h.click())}}}});function yc(){if(typeof document>"u")return{top:0,right:0,bottom:0,left:0};fa||(fa=document.createElement("div"),fa.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0)",document.body.append(fa));let s=getComputedStyle(fa);return{top:parseFloat(s.paddingTop)||0,right:parseFloat(s.paddingRight)||0,bottom:parseFloat(s.paddingBottom)||0,left:parseFloat(s.paddingLeft)||0}}var fa,Pu=Zt(()=>{fa=null});var ms,pS,mS,gS,xS,yS,Dp,Fp,_c,Np=Zt(()=>{Wd();gn();Qa();Tp();Cp();Rp();Tu();mc();Au();Lp();Iu();Pu();ps();xe();ms=1/60,pS=6,mS=2500,gS=new Set([5,6,7,12]),xS=2e3,yS=5e3,Dp=1e4,Fp=11,_c=class{constructor(t){this.app=t,this.renderer=null,this.race=null,this.input=null,this.running=!1,this.lastFrame=0,this.acc=0,this.paused=!1,this.bound=!1,this.wasmModule=null,this.meta=null,this.pauseKind=0,this.resultScreen=!1}async loadCode(){if(this.meta||(this.meta=await(await Me(Dt.game+"spel.meta.json")).json()),!this.wasmModule){let t=await Me(Dt.game+"spel.wasm");try{this.wasmModule=await WebAssembly.compileStreaming(t)}catch{let e=t.bodyUsed?await Me(Dt.game+"spel.wasm"):t;this.wasmModule=await WebAssembly.compile(await e.arrayBuffer())}}}layout(){if(!this.renderer)return;let t=window.devicePixelRatio||1,e=this.app,i=document.documentElement,n=Math.max(1,Math.round(window.innerWidth*t)),r=Math.max(1,Math.round(window.innerHeight*t)),a=r>n*1.15;i.classList.toggle("race-portrait",a);let o={x:0,y:0,w:n,h:r},l=o.w/t,c=o.h/t,h=this.renderer.indexed?this.renderer.modeGrid(o):null,d={maxSamples:this.renderer.maxSamples,budget:oc(),indexed:this.renderer.indexed},u=e.settings.renderSize(l,c,t,this.renderer.maxTextureSize,h,d);if(this.renderer.setRenderSize(n,r,o,u))this.goodSize={width:u.width,height:u.height,samples:u.samples};else{let p=u,x=this.goodSize&&{...this.goodSize,scale:this.goodSize.width/o.w};u=x&&this.renderer.setRenderSize(n,r,o,x)?x:{width:o.w,height:o.h,scale:1,samples:0},u!==x&&this.renderer.setRenderSize(n,r,o,u),u={...u,failed:{width:p.width,height:p.height,samples:p.samples}}}this.effectiveSize=u,this.panel&&this.panel.isOpen&&this.panel.refresh(u);let f=.99*Math.min(l/640,c/480);if(this.host&&this.host.hudLayout){let p=this.host.hudLayout,x=yc(),m=x.bottom;if(this.useTouch&&a&&!this.resultScreen){let w=document.getElementById("touch-wheel").getBoundingClientRect();w.width>0&&(m=Math.max(m,window.innerHeight-w.top+6))}p.setShape(o.w/o.h,{left:x.left*t/o.w,right:x.right*t/o.w,top:x.top*t/o.h,bottom:m*t/o.h},{w:l,h:c},this.renderer.clipY),f*=p.scale||1,p.leftShift=0;let g=!1;if(this.useTouch&&!a){let w=document.getElementById("touch-wheel").getBoundingClientRect();if(w.width>0){p.leftShift=(w.right+8)/window.innerWidth*2*p.xr;let L=w.right+8+207.2*f,b=window.innerWidth-x.right-205*f,M=document.querySelector(".touch-actions").getBoundingClientRect();g=L+8+M.width+8>b}}i.classList.toggle("actions-lifted",g)}i.style.setProperty("--hud-unit",`${f}px`),this.touch&&this.touch.relayout()}async run(){let t=this.app;t.say(""),this.endWaitStart=0;let e;try{e=await this.load()}catch(i){console.error("Race not started:",i),i instanceof Ui||t.say(Dt.text.raceFailed+i.message,Dp),t.vfs.iniSet("game.ini","PLAYER","finished","0"),this.cleanup();return}this.bot=null,t.params.has("bot")&&(this.bot=new gc(e,this.input),window.__bot=this.bot),this.speed=Number(t.params.get("speed"))||1,window.__race=e,window.__renderer=this.renderer,this.acc=0,this.lastFrame=performance.now(),await new Promise(i=>{this.finish=i,requestAnimationFrame(n=>this.frame(n))}),this.cleanup()}async load(){let t=this.app,e=t.vfs.parsedIni("game.ini"),i=Number(e.get("ETAPPE","ETAPPE")||0),n=Number(e.get("PLAYER","CAR")||0),r=parseInt(t.vfs.parsedIni("raser.ini").get("PROGRAM","RESOLUTION"),10),a=r===0||r===1,o=document.getElementById("loading-art"),l=ii(`loading/e${String(i).padStart(2,"0")}${a?r===0?"-lo":"-8":""}.png`);br(o,l),document.getElementById("loading").style.setProperty("--loading-art",`url("${new URL(l,document.baseURI).href}")`),document.getElementById("loading-stage").classList.toggle("pixels",a),document.getElementById("loading-bar").removeAttribute("src"),document.getElementById("loading").hidden=!1,this.barFrames=this.barFrames||{},this.barFrames[a]=this.barFrames[a]||Array.from({length:Fp},(u,f)=>{let p=new Image;return p.onload=()=>this.showBar(this.barPercent),br(p,ii(`loading/bar${a?"8":""}-${String(f).padStart(2,"0")}.png`)),p}),this.barSet=this.barFrames[a],this.showBar(0),await this.loadCode(),await t.files.prepareRace(i,n,(u,f)=>this.showBar(u/f*90)),this.renderer||(this.renderer=new hc(t.canvasRace,{staticTrack:!t.params.has("nostatic")})),this.renderer.resetForRace();let c=new dc(t.getAudioContext(),t.getMasterOutput());this.audio=c;let h={vfs:t.vfs,render:this.renderer,audio:c,input:null,screen:{width:640,height:480},joystickPresent:!1,onFlip:()=>this.renderer.endFrame(),onMessageBox:(u,f)=>{console.error("Game message",u,f),t.say(`${u}: ${f}`)},onStdout:()=>{},onPauseChange:u=>{this.pauseKind=u,u||(this.dialogByPointer=!1),this.updateDialogKeys(),u?c.pauseAll():c.resumeAll()}};this.repeatable=t.params.has("bench"),this.repeatable&&(h.fixedDate=971434016e3,h.clockStart=1),this.host=h;let d=new ro(this.meta,h);return await d.instantiate(this.wasmModule),this.race=d,this.renderer.attach(d.m,h),c.attach(d.m,d.clock),h.hudLayout=new uc(d.m),this.input=new fc(d.m),h.input=this.input,this.bind(),this.input.onClear=()=>this.touch.releaseAll(),this.gamepad.resync(),this.chooseDevice(),this.updateCog(),document.getElementById("fps").hidden=!t.settings.get("showFps"),this.updateStop(),t.canvasRace.classList.add("no-pointer"),this.layout(),this.showBar(95),await new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0))),d.boot(),this.renderer.indexed&&this.layout(),document.getElementById("loading").hidden=!0,d}showBar(t){this.barPercent=t;let e=this.barSet[Math.min(Fp-1,Math.floor(11*t*.01))];e.complete&&e.naturalWidth&&(document.getElementById("loading-bar").src=e.src)}bind(){if(this.bound)return;this.bound=!0;let t=this.app;Ip(window,()=>this.panelOpen?null:this.input),this.touch=new pc(document.getElementById("touch-controls"),()=>this.input),this.gamepad=new ar(()=>t.settings.get("deadzone")),this.gamepad.onFound=()=>{this.input&&this.input.device===1&&!t.params.has("bot")&&t.say(Dt.text.padNextRace,4e3)},this.panel=new xc(document.getElementById("settings-panel"),t.settings,{maxSize:()=>this.renderer?this.renderer.maxTextureSize:1/0,onOpenChange:(n,r)=>{this.panelOpen=n,this.input?this.input.clear():this.touch&&this.touch.releaseAll(),n?this.audio&&this.audio.suspend():(this.input&&r&&(this.input.ignoreCode=r),this.gamepad&&this.gamepad.settle(),this.lastFrame=performance.now(),this.acc=0,this.audio&&!this.holdsSound()&&this.audio.resume())},onReset:()=>this.input&&this.input.pulseVk(13),onStop:()=>{this.input&&(this.dialogByPointer=!0,this.input.pulseVk(27))}});let e=()=>{this.panel.isOpen?this.panel.close():this.panel.open(this.effectiveSize)};rr(document.getElementById("race-settings"),e),this.gamepad.onSettings=()=>{this.panel.isOpen||this.panel.open(this.effectiveSize)},window.addEventListener("keydown",n=>{this.race&&(n.code==="F9"?(n.preventDefault(),n.stopImmediatePropagation(),n.repeat||t.settings.set("showCog",!t.settings.get("showCog"))):n.code==="Escape"&&this.panelOpen&&(n.preventDefault(),n.repeat||this.panel.close(n.code)))});for(let n of document.querySelectorAll("#dialog-keys button, #race-stop"))this.touch.bindKey(n,Number(n.dataset.vk),Number(n.dataset.dik)||0);document.getElementById("race-stop").addEventListener("pointerdown",()=>{this.dialogByPointer=!0});let i=t.canvasRace;i.addEventListener("pointerdown",n=>this.canvasPress(n)),i.addEventListener("contextmenu",n=>n.preventDefault());for(let n of["pointerup","pointercancel"])window.addEventListener(n,()=>this.canvasRelease());window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&this.race&&this.showPointer()}),t.settings.listeners.add(n=>this.settingChanged(n)),document.addEventListener("visibilitychange",()=>this.visibility()),window.addEventListener("blur",()=>this.setFocus(!1)),window.addEventListener("focus",()=>this.setFocus(!0))}cleanup(){let t=document.documentElement;this.audio&&this.audio.stopAll(),this.touch&&this.touch.setVisible(!1),this.panel&&this.panel.close();for(let i of["loading","dialog-keys","race-settings","race-stop","fps"])document.getElementById(i).hidden=!0;t.classList.remove("race-portrait","race-touch","race-results","actions-lifted"),this.app.canvasRace.classList.remove("no-pointer"),clearTimeout(this.pointerTimer),this.race=null,this.input=null,this.pauseKind=0,this.resultScreen=!1,this.dialogByPointer=!1,this.suspended=!1;let e=this.app.audioContext;e&&e.state==="suspended"&&!document.hidden&&e.resume()}chooseDevice(){let t=this.app,e=t.vfs.parsedIni("game.ini"),i=Number(e.get("INPUT","DEVICE")||1);this.useTouch=fs(t.settings);let n=this.gamepad&&this.gamepad.connected();(this.useTouch||n)&&i===1&&!t.params.has("bot")&&(i=2),i!==1&&(this.host.joystickPresent=!0,this.host.joystickCaps={devType:i===2?1540:516,axes:2,buttons:4}),this.input.device=i;let{keys:r}=this.input;for(let[l,c]of[["left","LEFT"],["right","RIGHT"],["up","UP"],["down","DOWN"],["extra1","EXTRA1"],["extra2","EXTRA2"],["extra3","EXTRA3"]])r[l]=Number(e.get("INPUT",c))||r[l];let a=t.vfs,o=a.onWrite;a.onWrite=null,a.iniSet("game.ini","INPUT","DEVICE",String(i)),a.onWrite=o,document.documentElement.classList.toggle("race-touch",this.useTouch),this.touch&&this.touch.setVisible(this.useTouch)}frame(t){let e=this.race;if(!e)return;if(e.ended){this.endWait(t);return}requestAnimationFrame(o=>this.frame(o)),this.panelOpen&&this.gamepad&&this.panel.pollPad(this.gamepad.pad(),this.app.settings.get("deadzone"));let i=window.__bench&&window.__bench.recording?window.__bench:null,n=this.speed||1,r=Math.min(.25,Math.max(0,(t-this.lastFrame)/1e3))*n;if(this.lastFrame=t,this.countFps(t),this.updateResults(),!this.suspended&&!this.panelOpen){this.acc+=r;let o=Math.min(pS*n,Math.floor(this.acc/ms));this.gamepad&&this.gamepad.pollRace(this.input,e.pause?e.pause.kind:0,this.resultScreen);let l=this.input.vk[80]||this.input.vk[27];for(let c=0;c<o;c++){this.renderer.captureLevel=l||c===o-1?2:c===o-2?1:0,this.acc-=ms,this.bot&&this.bot.tick(),this.input.device!==1&&!e.pause&&this.input.updateJoystick(ms);let h=i?performance.now():0,d;try{d=e.tick(ms)}catch(u){console.error("Race stopped:",u),this.app.say(Dt.text.raceError+u.message,Dp),e.ended=!0,d=!1}if(!d){this.acc=0;break}this.repeatable&&this.traceTick(e),i&&i.tick.push(performance.now()-h),this.input.endTick()}this.acc>ms&&(this.acc=this.acc%ms)}let a=i?performance.now():0;this.renderer.present(e.pause||e.ended?1:Math.min(1,this.acc/ms)),i&&i.present.push(performance.now()-a)}endWait(t){let{input:e}=this;if(e.endTick(),this.endWaitStart=this.endWaitStart||t,(e.vk[27]||e.vk[13]||e.vk[32])&&t-this.endWaitStart<yS){requestAnimationFrame(i=>this.frame(i)),this.renderer.present(1);return}this.finish()}updateResults(){let t=gS.has(this.race.overlayState);t!==this.resultScreen&&(this.resultScreen=t,document.documentElement.classList.toggle("race-results",t),t&&this.touch&&this.touch.releaseAll(),this.layout(),this.updateDialogKeys())}updateDialogKeys(){let t=this.pauseKind,e=this.resultScreen&&!t,i=document.getElementById("dialog-keys");if(i.hidden=!(t||e)||!(this.useTouch||this.dialogByPointer),i.hidden)for(let n of i.querySelectorAll("button"))this.touch.releaseControl(n);document.getElementById("dlg-yes").hidden=t!==2,document.getElementById("dlg-no").hidden=t!==2,document.getElementById("dlg-go").hidden=t!==1,document.getElementById("dlg-results").hidden=!e,this.updateCog()}updateCog(){this.race&&(document.getElementById("race-settings").hidden=!(this.app.settings.get("showCog")||this.pauseKind))}canvasPress(t){let{race:e}=this;!e||!e.pause||e.pause.kind!==1||this.panelOpen||(this.canvasVk=[1,4,2,5,6][t.button]||1,this.input.pressHost(this.canvasVk))}canvasRelease(){this.canvasVk&&this.input&&this.input.releaseHost(this.canvasVk),this.canvasVk=0}showPointer(){let t=this.app.canvasRace;t.classList.remove("no-pointer"),clearTimeout(this.pointerTimer),this.pointerTimer=setTimeout(()=>t.classList.add("no-pointer"),xS)}settingChanged(t){this.race&&(t==="resolution"||t==="renderScale"||t==="msaa"?this.layout():t==="touch"?this.touchSettingChanged():t==="showCog"?this.updateCog():t==="showFps"&&(document.getElementById("fps").hidden=!this.app.settings.get("showFps")),this.panel.isOpen&&this.panel.refresh(this.effectiveSize))}touchSettingChanged(){let t=fs(this.app.settings);if(t&&this.input.device===1){this.app.say(Dt.text.touchNextRace,4e3);return}this.useTouch=t,document.documentElement.classList.toggle("race-touch",t),this.touch.setVisible(t),this.updateDialogKeys(),this.updateStop(),this.layout()}updateStop(){document.getElementById("race-stop").hidden=!(this.race&&!this.useTouch&&ha())}leftFullscreen(){let{race:t}=this;!t||t.ended||t.pause||this.resultScreen||this.panelOpen||this.suspended||document.hidden||this.input.pulseVk(27)}traceTick(t){if(this.tickCount=(this.tickCount||0)+1,this.tickCount%60)return;let{m:e}=t,i=e.view,n=e.u32[bt(7429712)>>2],r=e.u32[bt(7581904)>>2],a=2166136261,o=0;for(let h=0;h<mS;h++){let d=n+h*240;if(!i.getUint32(d+16,!0))continue;o++;for(let f=d>>2,p=f+60;f<p;f++)a=Math.imul(a^e.u32[f],16777619);let u=r+i.getInt32(d+36,!0)*169;for(let f=u+16;f<u+96;f+=4)a=Math.imul(a^i.getUint32(f,!0),16777619)}let l=this.bot?this.bot.carState():null;(window.__trace||(window.__trace=[])).push({tick:this.tickCount,cars:(a>>>0).toString(16),bodies:o,chunk:l&&l.chunk,pos:l&&l.pos,speed:l&&l.speed})}countFps(t){if(this.fpsFrames=(this.fpsFrames||0)+1,t-(this.fpsStart||0)>=500){let e=this.fpsFrames*1e3/(t-(this.fpsStart||t-500));if(this.fpsFrames=0,this.fpsStart=t,this.app.settings.get("showFps")){let i=this.renderer.stats,n=this.effectiveSize;document.getElementById("fps").textContent=`${e.toFixed(0)} FPS  ${n.width}\xD7${n.height}  ${i.batches} batches`}}}visibility(){this.setFocus(!document.hidden)}holdsSound(){return!!(this.race&&(this.panelOpen||this.suspended))}setFocus(t){this.race&&(t?(this.suspended=!1,this.lastFrame=performance.now(),this.acc=0,this.audio&&!this.holdsSound()&&this.audio.resume()):(this.suspended=!0,this.touch&&this.touch.releaseAll(),this.input&&this.input.clear(),this.audio&&this.audio.suspend()))}}});function SS(s,t,e){let i=Nd(s,o=>{o.overrideMimeType("text/plain; charset=x-user-defined"),o.setRequestHeader("Range",`bytes=${t}-${t+e-1}`)}),n=i.responseText,r=i.status===206?0:t,a=new Uint8Array(Math.max(0,Math.min(e,n.length-r)));for(let o=0;o<a.length;o++)a[o]=n.charCodeAt(r+o)&255;return a}async function kp(s,t,e,i){let n=await Me(s,{headers:{Range:`bytes=${t}-${t+e-1}`}},i);return n.status===206?new Uint8Array(await n.arrayBuffer()):new Uint8Array(await n.arrayBuffer()).subarray(t,t+e)}function bS(s,t=vS){let e=[];for(let i of[...s].sort((n,r)=>n.file<r.file?-1:n.file>r.file?1:n.start-r.start)){let n=e[e.length-1];n&&n.file===i.file&&i.start-(n.start+n.len)<=t?n.len=Math.max(n.len,i.start+i.len-n.start):e.push({file:i.file,start:i.start,len:i.len})}return e}function wS(s,t){let e=new DataView(t.buffer,t.byteOffset,t.byteLength),[i,n]=/^rcs/i.test(s)?[24,20]:[4,0],r=[];for(let a=0,o=e.getUint16(0,!0);a<o;a++)r.push(e.getUint32(2+a*i+n,!0));return r}function MS(s,t){let e=wd(s);return e?e.segments.map(([i,n,r,a])=>({start:i,end:i+n,url:r,at:a})):[{start:0,end:t,url:pa(s),at:0}]}function Bp(s,t,e){let i=[];for(let n of s){let r=Math.max(t,n.start),a=Math.min(t+e,n.end);r<a&&i.push({url:n.url,from:n.at+r-n.start,length:a-r,to:r-t})}return i}async function Op(s,t,e,i){let n=Bp(s,t,e);if(n.length===1)return kp(n[0].url,n[0].from,e,i);let r=new Uint8Array(e);return await Promise.all(n.map(async a=>r.set(await kp(a.url,a.from,a.length,i),a.to))),r}function TS(s,t,e){let i=new Uint8Array(e),n=0;for(let r of Bp(s,t,e)){let a=SS(r.url,r.from,r.length);i.set(a,r.to),n=r.to+a.length}return n===e?i:i.subarray(0,n)}var pa,_S,vS,Up,Lu,vc,Vp=Zt(()=>{gn();xe();pa=s=>ii("game/"+s),_S=4096,vS=65536,Up=2<<20;Lu=class{constructor(t,e,i){this.segments=MS(t,e),this.size=e,this.starts=i,this.spans=[],this.misses=0}has(t,e){return this.spans.some(i=>i.start<=t&&i.end>=e)}addSpan(t,e){this.spans.push({start:t,end:t+e.length,bytes:e}),this.spans.sort((i,n)=>i.start-n.start)}memberEnd(t){let e=0,i=this.starts.length;for(;e<i;){let n=e+i>>1;this.starts[n]<=t?e=n+1:i=n}return e<this.starts.length?this.starts[e]:this.size}gaps(t,e){let i=[],n=t;for(let r of this.spans)if(!(r.end<=n)){if(r.start>=e)break;r.start>n&&i.push([n,r.start]),n=r.end}return n<e&&i.push([n,e]),i}read(t,e,i,n){let r=t+e,a=e>_S?r:Math.min(r,this.memberEnd(t));for(let[o,l]of this.gaps(t,a))this.misses++,this.addSpan(o,TS(this.segments,o,this.memberEnd(l-1)-o));i.fill(0,n,n+e);for(let o of this.spans){if(o.end<=t)continue;if(o.start>=r)break;let l=Math.max(t,o.start),c=Math.min(r,o.end);i.set(o.bytes.subarray(l-o.start,c-o.start),n+l-t)}}},vc=class{constructor(t){this.vfs=t,this.list=[],this.lists=null,this.sparse=new Map}async loadBase(t){this.list=await(await Me(pa("files.json"))).json();let e=this.list.filter(r=>!/^etappe\d\./i.test(r.name)&&!/^(rcs|rc)\.img$/i.test(r.name)),i=0,n=[...e];await Promise.all(Array.from({length:12},async()=>{for(;n.length;){let r=n.shift(),a=await Me(pa(r.name));this.vfs.add(r.name,new Uint8Array(await a.arrayBuffer())),t(++i,e.length)}}));for(let r of this.list)if(/^(rcs|rc)\.img$/i.test(r.name)){let a=this.vfs.read(r.name.replace(/img$/i,"ind")),o=new Lu(r.name,r.size,wS(r.name,a));this.sparse.set(r.name.toLowerCase(),o),this.vfs.files.set(r.name.toLowerCase(),{name:r.name,data:null,size:r.size,rangeRead:(l,c,h,d)=>o.read(l,c,h,d)})}try{this.lists=await(await Me(pa("race-files.json"))).json()}catch{this.lists=null}}raceMusic(){let t=this.vfs.parsedIni("raser.ini"),e=n=>parseInt(t.get("MUSIC",n),10)||0,i=e("LAST")+1;return t.get("MUSIC",String(i>=0&&i<e("COUNT")?i:0))}async prepareRace(t,e,i){let n=this.list.filter(f=>new RegExp(`^etappe${t}\\.`,"i").test(f.name)&&!this.vfs.stat(f.name)?.data),r=n.reduce((f,p)=>f+p.size,0),a=0,o=f=>{a+=f,i&&i(a,r)},l=n.map(async f=>{let p=await Me(pa(f.name));this.vfs.add(f.name,new Uint8Array(await p.arrayBuffer())),o(f.size)}),c=[];if(this.lists){let f=(m,g)=>{for(let[w,L]of g||[])c.push({file:m,start:w,len:L})},p=String(parseInt(this.vfs.parsedIni("raser.ini").get("PROGRAM","RESOLUTION"),10)),x=this.lists.soft&&this.lists.soft[p];for(let[m,g]of Object.entries(this.lists.files)){let w=x?x[m]:g;f(m,w.common),f(m,w.etappe[t]),f(m,g.car[e]),f(m,g.pair[`${t}/${e}`])}f("rcs.img",this.lists.music?.[this.raceMusic()])}else for(let[f,p]of this.sparse)c.push({file:f,start:0,len:p.size});let h=bS(c.filter(f=>!this.sparse.get(f.file).has(f.start,f.start+f.len)));r+=h.reduce((f,p)=>f+p.len,0);let d=[...h],u=Array.from({length:8},async()=>{for(;d.length;){let f=d.shift(),p=this.sparse.get(f.file);p.addSpan(f.start,await Op(p.segments,f.start,f.len)),o(f.len)}});return await Promise.all([...l,...u]),this.fetchLate(),{misses:0}}async fetchLate(){if(!(!this.lists||this.lateStarted)){this.lateStarted=!0;for(let[t,e]of Object.entries(this.lists.late||{})){let i=this.sparse.get(t),n=[];for(let[r,a]of e)for(let o=r;o<r+a;o+=Up){let l=Math.min(Up,r+a-o);i.has(o,o+l)||n.push([o,l])}await Promise.all(Array.from({length:2},async()=>{for(;n.length;){let[r,a]=n.shift();try{i.addSpan(r,await Op(i.segments,r,a,{quiet:!0}))}catch{this.lateStarted=!1;return}}}))}}}}});function zp(s,{etappe:t=0,car:e=0,laps:i=2,resolution:n=null,chunks:r=null}={}){let a=(l,c,h)=>s.iniSet("game.ini",l,c,String(h)),o=n??Dt.pinResolution;o!==null&&s.iniSet("raser.ini","PROGRAM","RESOLUTION",String(o)),r!==null&&s.iniSet("game.ini","OPTIONS","VISIBLECHUNKS",String(r)),a("ETAPPE","ETAPPE",t),a("ETAPPE","BRITISH",t===9?1:0),a("OPTIONS","NRLAPS",i),a("PLAYER","CAR",e),a("PLAYER","MONEY",0);for(let l of["MOTOR","BANDEN","ABS","VERSNELLINGSBAK"])a("PLAYER",l,0)}var Gp=Zt(()=>{xe()});function hr(s,t,e){let i=[];for(let n of t.split(/\r?\n/)){let r="";for(let a of n.split(/\s+/)){let o=r?r+" "+a:a;s.measureText(o).width>e&&r?(i.push(r),r=a):r=o}i.push(r)}return i}var zn,gs,Sc,Hp,Du,Wp,Xp,bc,wc,Be,qi,qp,Le,Te,lr,cr,ma,ln,ui,Mc,cn=Zt(()=>{Pu();gn();xe();zn=800,gs=600,Sc=0,Hp=1,Du=2,Wp=3,Xp=4,bc=class{constructor(t="menu/"){this.base=t,this.images=new Map,this.regions=new Map,this.index=null}async init(){this.index=await(await Me(ii(this.base+"index.json"))).json()}has(t){return Object.prototype.hasOwnProperty.call(this.index,t.toLowerCase())}image(t){let e=t.toLowerCase(),i=this.images.get(e);if(i)return i;let n=this.index[e];return n?(i=new Promise(r=>{let a=new Image;a.onload=()=>r(a),br(a,ii(this.base+n),()=>r(null))}),this.images.set(e,i),i):Promise.resolve(null)}async region(t){let e=t.toLowerCase();if(this.regions.has(e))return this.regions.get(e);let i=await this.image(e),n=null;if(i){let r=document.createElement("canvas");r.width=i.width,r.height=i.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);let o=a.getImageData(0,0,i.width,i.height).data,l=i.width,c=i.height,h=(c-1)*l*4,d=o[h]<<16|o[h+1]<<8|o[h+2],u=new Uint8Array(l*c);for(let f=0;f<l*c;f++)u[f]=(o[f*4]<<16|o[f*4+1]<<8|o[f*4+2])!==d?1:0;n={w:l,h:c,mask:u}}return this.regions.set(e,n),n}},wc=class s{static async load(t,e,i={}){let n=new s;n.stem=e,n.factor=i.factor??255,n.onState=i.onState||null;let r=[["up",Sc],["do",Hp],["hi",Wp],["di",Xp],["fo",Du]],a=await Promise.all(r.map(([l])=>t.image(`${e}_${l}.tga`)));n.images=[];let o=null;return r.forEach(([,l],c)=>{a[c]&&(o=a[c]),n.images[l]=o}),n.width=a[0]?a[0].width:0,n.height=a[0]?a[0].height:0,n.region=await t.region(`${e}_re.bmp`),n}},Be=class{constructor(t=0,e=0,i=0,n=0){this.x=t,this.y=e,this.w=i,this.h=n,this.visible=!0,this.enabled=!0,this.parent=null,this.tabStop=!1,this.tabOrder=1e3,this.hint=""}hit(t,e){return t>=this.x&&e>=this.y&&t<this.x+this.w&&e<this.y+this.h}invalidate(){this.parent&&this.parent.invalidate()}draw(){}pointerDown(){}pointerUp(){}pointerMove(){}pointerCancel(){}keyDown(){return!1}keyUp(){return!1}},qi=class extends Be{constructor(t,e,i=null,n={}){super(t,e,i?i.width:n.w||0,i?i.height:n.h||0),this.image=i,this.factor=n.factor??255,this.stretch=n.stretch??!1,this.onClick=n.onClick||null}setImage(t){this.image=t,this.stretch||(this.w=t?t.width:0,this.h=t?t.height:0),this.invalidate()}draw(t){this.image&&(t.globalAlpha=this.factor/255,this.stretch?t.drawImage(this.image,this.x,this.y,this.w,this.h):t.drawImage(this.image,this.x,this.y),t.globalAlpha=1)}pointerUp(t,e){this.onClick&&this.hit(t,e)&&this.onClick(this)}},qp={name:"Arial, Helvetica, sans-serif",size:16,color:"#F1D240",bold:!0},Le=class extends Be{constructor(t,e,i,n,r="",a={},o={}){super(t,e,i,n),this.text=r,this.font={...qp,...a},this.wordWrap=o.wordWrap??!1,this.align=o.align||"left",this.layout=o.layout||"top",this.autoSize=o.autoSize??!1,this.onClick=o.onClick||null}pointerUp(t,e){this.onClick&&this.hit(t,e)&&this.onClick(this)}setText(t){this.text!==t&&(this.text=t,this.invalidate())}draw(t){if(!this.text)return;let e=this.font;t.font=`${e.bold?"bold ":""}${e.size}px ${e.name}`,t.fillStyle=e.color,t.textBaseline="top",t.textAlign=this.align;let i=this.align==="center"?this.x+this.w/2:this.align==="right"?this.x+this.w:this.x,n=this.wordWrap?hr(t,String(this.text),this.w):String(this.text).split(`
`),r=Math.round(e.size*1.2),a=this.y;this.layout==="center"&&(a=this.y+(this.h-n.length*r)/2),t.save(),!this.autoSize&&this.w>0&&this.h>0&&(t.beginPath(),t.rect(this.x,this.y,this.w,this.h),t.clip());for(let o of n)t.fillText(o,i,a),a+=r;t.restore(),t.textAlign="left"}};Te=class extends Be{constructor(t,e,i,n={}){super(e,i,t?t.width:0,t?t.height:0),this.def=t,this.tabStop=n.tabStop??!0,this.tabOrder=n.tabOrder??1e3,this.onClick=n.onClick||null,this.modalResult=n.modalResult||0,this.isDefault=n.default||!1,this.isCancel=n.cancel||!1,this.pressed=!1,this.armed=!1,this.hovered=!1,this.checked=!1,this.lastState=Sc,this.caption=n.caption||"",this.captionFont=n.font||null}state(){return this.enabled?this.pressed||this.checked?Hp:this.hovered?Wp:this.parent&&this.parent.focus===this||this.isDefault&&this.parent&&!this.parent.focus?Du:Sc:Xp}setDef(t){this.def=t,this.w=t?t.width:0,this.h=t?t.height:0,this.invalidate()}hit(t,e){if(!this.visible||!this.def)return!1;let i=t-this.x,n=e-this.y;if(i<0||n<0)return!1;let r=this.def.region;return r?i>=r.w||n>=r.h?!1:r.mask[Math.floor(n)*r.w+Math.floor(i)]===1:i<this.w&&n<this.h}draw(t){if(!this.def)return;let e=this.state();e!==this.lastState&&this.stateChanged(e);let i=this.def.images[e]||this.def.images[Sc];if(i&&(t.globalAlpha=this.def.factor/255,t.drawImage(i,this.x,this.y),t.globalAlpha=1),this.caption){let n=this.captionFont||{size:15,color:"#62280E",bold:!0};t.font=`${n.bold?"bold ":""}${n.size}px ${qp.name}`,t.fillStyle=this.enabled?n.color:"#63614B",t.textAlign="center",t.textBaseline="middle";let r=this.captionRect||[0,0,this.w,this.h];t.fillText(this.caption,this.x+(r[0]+r[2])/2,this.y+(r[1]+r[3])/2),t.textAlign="left"}}stateChanged(t){let e=this.lastState;this.lastState=t,this.def&&this.def.onState&&this.def.onState(this,t,e)}click(){if(!this.enabled||!this.visible)return;let t=this.parent;this.modalResult&&t&&(t.modalResult=this.modalResult),this.onClick&&this.onClick(this),this.modalResult&&t&&t.finishModal&&t.finishModal()}pointerDown(){this.pressed=!0,this.armed=!0,this.parent&&this.parent.setFocus(this),this.invalidate()}pointerMove(t,e){if(this.armed){let i=this.hit(t,e);i!==this.pressed&&(this.pressed=i,this.invalidate())}}pointerUp(t,e){let i=this.armed&&this.hit(t,e);this.armed=!1,this.pressed=!1,this.invalidate(),i&&this.click()}pointerCancel(){this.armed=!1,this.pressed=!1,this.invalidate()}keyDown(t){return t==="Space"?(this.pressed=!0,this.invalidate(),!0):!1}keyUp(t){return t==="Space"&&this.pressed?(this.pressed=!1,this.invalidate(),this.click(),!0):!1}},lr=class extends Te{click(){!this.enabled||!this.visible||(this.checked=!this.checked,super.click())}},cr=class s extends Te{constructor(t,e,i,n={}){super(t,e,i,n),this.group=n.group||null,this.tabStop=!1}setChecked(t){if(this.checked=t,this.tabStop=t,t&&this.parent)for(let e of this.parent.components)e!==this&&e instanceof s&&e.group===this.group&&(e.checked=!1,e.tabStop=!1);this.invalidate()}click(){!this.enabled||!this.visible||(this.setChecked(!0),super.click())}},ma=class extends Be{constructor(t,e,i,n,r={}){super(t,e,r.w||(i?i.width:100),r.h||(i?i.height:15)),this.background=i,this.needle=n,this.min=r.min??0,this.max=r.max??100,this.position=r.position??this.min,this.largeStep=r.largeStep??5,this.onChange=r.onChange||null,this.tabStop=r.tabStop??!0,this.tabOrder=r.tabOrder??1e3,this.drag=!1}range(){return this.w-(this.needle?this.needle.width:6)}setPosition(t,e=!0){let i=Math.max(this.min,Math.min(this.max,Math.round(t)));i!==this.position&&(this.position=i,this.invalidate(),e&&this.onChange&&this.onChange(i))}draw(t){this.background&&t.drawImage(this.background,this.x,this.y),this.needle&&t.drawImage(this.needle,this.needleX(),this.y),this.parent&&this.parent.focus===this&&(t.strokeStyle="#F1D240",t.lineWidth=1,t.strokeRect(this.x-1.5,this.y-1.5,this.w+3,this.h+3))}needleX(){return this.x+Math.trunc(this.range()*(this.position-this.min)/(this.max-this.min))}touchMargin(t){return this.parent&&this.parent.rt.touchInput?t:0}hit(t,e){let i=this.touchMargin(12);return t>=this.x&&t<this.x+this.w&&e>=this.y-i&&e<this.y+this.h+i}onNeedle(t){let e=this.touchMargin(10),i=this.needleX();return t>=i-e&&t<i+this.w-this.range()+e}pageTowards(t){let e=this.x+Math.trunc(this.w*(this.position-this.min)/(this.max-this.min));this.setPosition(this.position+(t<e?-this.largeStep:this.largeStep))}repeatStep(){this.onNeedle(this.pointerX)?this.parent.clearTimer(this.repeat):this.pageTowards(this.pointerX)}pointerDown(t){let e=this.parent;if(e&&e.setFocus(this),this.onNeedle(t)){this.drag=!0,this.grab=t-this.needleX();return}this.pointerX=t,this.pageTowards(t),this.repeat=e.setTimer(250,()=>{this.repeat=e.setTimer(50,()=>this.repeatStep(),!0),this.repeatStep()})}pointerMove(t){if(this.pointerX=t,!this.drag)return;let e=Math.max(0,Math.min(this.range(),t-this.grab-this.x));this.setPosition(this.min+Math.trunc(e*(this.max-this.min)/this.range()))}pointerUp(){this.drag=!1,this.parent&&this.parent.clearTimer(this.repeat),this.repeat=null}pointerCancel(){this.pointerUp()}keyDown(t){switch(t){case"PageUp":return this.setPosition(this.position+this.largeStep),!0;case"PageDown":return this.setPosition(this.position-this.largeStep),!0;case"End":return this.setPosition(this.min),!0;case"Home":return this.setPosition(this.max),!0;case"ArrowLeft":case"ArrowDown":return this.setPosition(this.position-1),!0;case"ArrowUp":case"ArrowRight":return this.setPosition(this.position+1),!0;default:return!1}}},ln=class extends Be{constructor(t,e,i,n,r={}){super(t,e,i,n),this.text=r.text||"",this.maxLength=r.maxLength??255,this.onEnter=r.onEnter||null,this.onChange=r.onChange||null,this.tabStop=!0,this.tabOrder=r.tabOrder??1e3,this.font={size:16,color:"#000000",...r.font},this.background=r.background??"#FFFFFF",this.element=null}draw(t){}attach(t){if(this.element)return;let e=document.createElement("input");e.type="text",e.maxLength=this.maxLength,e.value=this.text,e.autocomplete="off",e.spellcheck=!1,e.className="menu-edit",e.addEventListener("input",()=>{this.text=e.value,this.onChange&&this.onChange(this.text)}),e.addEventListener("keydown",i=>{if(i.stopPropagation(),t.lastInputPad=!1,t.staleRepeat(i)){i.preventDefault();return}i.key==="Enter"?(i.preventDefault(),this.onEnter&&this.onEnter()):i.key==="Escape"&&t.key("Escape",!0)}),e.addEventListener("keyup",i=>i.stopPropagation()),t.overlay.appendChild(e),this.element=e,this.place(t)}place(t){let e=this.element;if(!e)return;let i=t.toScreenRect(this.parent,this.x,this.y,this.w,this.h);e.style.left=i.x+"px",e.style.top=i.y+"px",e.style.width=i.w+"px",e.style.height=i.h+"px",e.style.fontSize=Math.max(14,this.font.size*i.scale)+"px",e.style.color=this.font.color,e.style.background=this.background}detach(){this.element&&this.element.remove(),this.element=null}setText(t){this.text=t,this.element&&(this.element.value=t)}focusElement(){this.element&&this.element.focus()}},ui=class{constructor(t,e={}){this.rt=t,this.args=e,this.components=[],this.focus=null,this.width=zn,this.height=gs,this.x=0,this.y=0,this.modalResult=0,this.capture=null,this.timers=new Set,this.background=null,this.keyPreview=null}portraitZones(){return null}async create(){}onShow(){}onClose(){}add(t,e){return t.parent=this,e===void 0?this.components.push(t):this.components.splice(e,0,t),t}remove(t){let e=this.components.indexOf(t);e>=0&&this.components.splice(e,1),this.focus===t&&(this.focus=null)}bringToFront(t){let e=this.components.indexOf(t);e>=0&&e!==this.components.length-1&&(this.components.splice(e,1),this.components.push(t)),this.invalidate()}invalidate(){this.rt.invalidate()}setFocus(t){this.focus!==t&&(this.focus=t,t instanceof ln?t.focusElement():document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains("menu-edit")&&document.activeElement.blur(),this.invalidate())}setTimer(t,e,i=!1){let n={id:0},r=()=>{i||this.timers.delete(n),e()};return n.id=i?setInterval(r,t):setTimeout(r,t),n.repeat=i,this.timers.add(n),n}clearTimer(t){t&&(t.repeat?clearInterval(t.id):clearTimeout(t.id),this.timers.delete(t))}clearTimers(){for(let t of this.timers)t.repeat?clearInterval(t.id):clearTimeout(t.id);this.timers.clear()}draw(t){this.background&&t.drawImage(this.background,0,0);for(let e of this.components)e.visible&&e.draw(t)}topAt(t,e){for(let i=this.components.length-1;i>=0;i--){let n=this.components[i];if(n.visible&&n.enabled&&n.hit(t,e))return n}return null}pointerDown(t,e){let i=this.topAt(t,e);this.capture=i,i?i.pointerDown(t,e):this.onBackgroundClick&&this.onBackgroundClick(t,e)}pointerMove(t,e){this.capture&&this.capture.pointerMove(t,e);let i=this.topAt(t,e);for(let n of this.components)if(n instanceof Te){let r=n===i&&!this.rt.touchInput;n.hovered!==r&&(n.hovered=r,this.invalidate())}}pointerUp(t,e){let i=this.capture;this.capture=null,i&&i.pointerUp(t,e)}pointerCancel(){let t=this.capture;this.capture=null,t&&t.pointerCancel()}focusables(t=!1){return this.components.filter(e=>e.visible&&e.enabled&&(e.tabStop||t&&(e instanceof Te||e instanceof ma||e instanceof ln))).sort((e,i)=>e.tabOrder-i.tabOrder)}moveFocus(t,e=!1){let i=this.focusables(e);if(!i.length)return;let n=i.indexOf(this.focus);n=n<0?t>0?0:i.length-1:(n+t+i.length)%i.length,this.setFocus(i[n])}keyDown(t,e){if(this.keyPreview&&this.keyPreview(t))return;let i=this.focus;if(!(i&&i.keyDown(t)))switch(t){case"Tab":this.moveFocus(e?-1:1);break;case"ArrowRight":case"ArrowDown":this.moveFocus(1,!0);break;case"ArrowLeft":case"ArrowUp":this.moveFocus(-1,!0);break;case"Enter":{if(i instanceof Te){i.click();break}let n=this.components.find(r=>r instanceof Te&&r.isDefault&&r.visible&&r.enabled);n&&n.click();break}case"Escape":{let n=this.components.find(r=>r instanceof Te&&r.isCancel&&r.visible&&r.enabled);n&&n.click();break}default:break}}keyUp(t){this.focus&&this.focus.keyUp(t)}finishModal(){this.resolveModal&&this.rt.closeModal(this,this.modalResult)}},Mc=class{constructor({canvas:t,overlay:e,assets:i,data:n,sound:r}){this.canvas=t,this.overlay=e,this.assets=i,this.data=n,this.sound=r,this.g=t.getContext("2d"),this.screen=null,this.modals=[],this.dirty=!0,this.active=!1,this.layout={zones:[],scale:1},this.touchInput=!1,this.buffer=document.createElement("canvas"),this.bufferG=null,this.bufferScale=1,this.video=null,this.onExitMenu=null,this.keysDown=new Set,this.press=null,this.lastInputPad=!1,this.ignoreRepeat=!1,this.bind()}bind(){let t=this.canvas;t.addEventListener("pointerdown",n=>{if(!this.active||(n.preventDefault(),this.press))return;this.lastInputPad=!1,this.touchInput=n.pointerType==="touch";let r=this.eventToForm(n);r&&(this.press={id:n.pointerId,form:r.form},r.form.pointerDown(r.x,r.y),t.setPointerCapture?.(n.pointerId))}),t.addEventListener("pointermove",n=>{if(!this.active||(this.press?n.pointerId!==this.press.id:n.pointerType==="touch"))return;let r=this.eventToForm(n,this.press?.form);r&&r.form.pointerMove(r.x,r.y)});let e=(n,r)=>{if(!this.press||n.pointerId!==this.press.id)return;let{form:a}=this.press;if(this.press=null,r){a.pointerCancel();return}let o=this.eventToForm(n,a);a.pointerUp(o.x,o.y)};t.addEventListener("pointerup",n=>e(n,!1)),t.addEventListener("pointercancel",n=>e(n,!0)),t.addEventListener("lostpointercapture",n=>e(n,!0)),window.addEventListener("keydown",n=>{this.active&&(this.lastInputPad=!1,this.staleRepeat(n)||this.key(n.code,!0,n.shiftKey),["Tab","Space","Enter","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault())}),window.addEventListener("keyup",n=>{this.active&&this.key(n.code,!1,n.shiftKey)});let i=n=>{this.active&&this.data.flow.unexpectedError(this,n)};window.addEventListener("error",n=>{n.error&&i(n.error)}),window.addEventListener("unhandledrejection",n=>{n.reason?.name!=="NotAllowedError"&&n.reason?.name!=="AbortError"&&i(n.reason)})}staleRepeat(t){return this.ignoreRepeat?t.repeat?!0:(this.ignoreRepeat=!1,!1):!1}key(t,e,i=!1){let n=this.top();n&&(e?n.keyDown(t,i):n.keyUp(t),this.invalidate())}top(){return this.modals.length?this.modals[this.modals.length-1]:this.screen}invalidate(){this.dirty=!0}async goTo(t,e={}){let i=new t(this,e);return i.prevClass=this.screen?this.screen.constructor:null,await i.create(),this.screen&&this.closeForm(this.screen),this.screen=i,this.attachEdits(i),i.onShow(),this.relayout(),this.invalidate(),i}closeForm(t){this.press?.form===t&&(this.press=null),t.clearTimers(),t.onClose();for(let e of t.components)e instanceof ln&&e.detach()}async showModal(t,e={}){let i=new t(this,e);return await i.create(),i.isDialog=!0,i.x=Math.round((zn-i.width)/2),i.y=Math.round((gs-i.height)/2),new Promise(n=>{i.resolveModal=n,this.modals.push(i),this.attachEdits(i),i.onShow(),this.relayout(),this.invalidate()})}closeModal(t,e){let i=this.modals.indexOf(t);if(i<0)return;this.modals.splice(i,1),this.closeForm(t);let n=t.resolveModal;t.resolveModal=null,this.relayout(),this.invalidate(),n(e)}attachEdits(t){for(let e of t.components)e instanceof ln&&e.attach(this)}hideAll(){this.screen&&this.closeForm(this.screen);for(let t of this.modals)this.closeForm(t);this.screen=null,this.modals=[],this.stopVideo()}relayout(){let t=this.canvas.width,e=this.canvas.height;if(!t||!e)return;let i=this.screen,n=e>t*1.1,r=this.safeRect(),a=null;if(n&&i&&(a=i.portraitZones()),a&&a.length){let l=Math.max(...a.map(u=>u[2])),c=Math.min(r.w/l,r.h/a.reduce((u,f)=>u+f[3],0)),h=a.reduce((u,f)=>u+f[3]*c,0),d=r.y+(r.h-h)/2;this.layout.zones=a.map(([u,f,p,x])=>{let m={sx:u,sy:f,sw:p,sh:x,dx:r.x+(r.w-p*c)/2,dy:d,dw:p*c,dh:x*c};return d+=x*c,m}),this.layout.scale=c}else{let l=Math.min(r.w/zn,r.h/gs),c=zn*l,h=gs*l;this.layout.zones=[{sx:0,sy:0,sw:zn,sh:gs,dx:r.x+(r.w-c)/2,dy:r.y+(r.h-h)/2,dw:c,dh:h}],this.layout.scale=l}let o=Math.max(1,Math.min(2,Math.ceil(this.layout.scale)));(this.bufferScale!==o||this.buffer.width!==zn*o)&&(this.bufferScale=o,this.buffer.width=zn*o,this.buffer.height=gs*o,this.bufferG=this.buffer.getContext("2d"));for(let l of[this.screen,...this.modals])if(l)for(let c of l.components)c instanceof ln&&c.place(this);this.placeVideo(),this.invalidate()}safeRect(){let t=yc(),e=this.canvas.width/(this.canvas.getBoundingClientRect().width||this.canvas.width);return{x:t.left*e,y:t.top*e,w:Math.max(1,this.canvas.width-(t.left+t.right)*e),h:Math.max(1,this.canvas.height-(t.top+t.bottom)*e)}}mapPoint(t,e){for(let i of this.layout.zones)if(t>=i.sx&&e>=i.sy&&t<=i.sx+i.sw&&e<=i.sy+i.sh){let n=i.dw/i.sw;return{x:i.dx+(t-i.sx)*n,y:i.dy+(e-i.sy)*n,k:n}}return null}dialogRect(t){if(t.canvasRect)return t.canvasRect();let e=this.safeRect(),i=Math.min(e.w/t.width,e.h/t.height,Math.max(this.layout.scale,Math.min(e.w/t.width,1))),n=t.width*i,r=t.height*i;return{x:e.x+(e.w-n)/2,y:e.y+(e.h-r)/2,w:n,h:r,scale:i}}toScreenRect(t,e,i,n,r){let a=this.canvas.getBoundingClientRect(),o=a.width/this.canvas.width;if(t&&t.isDialog){let c=this.dialogRect(t);return{x:a.left+(c.x+e*c.scale)*o,y:a.top+(c.y+i*c.scale)*o,w:n*c.scale*o,h:r*c.scale*o,scale:c.scale*o}}let l=this.mapPoint(e,i)||{x:0,y:0,k:this.layout.scale};return{x:a.left+l.x*o,y:a.top+l.y*o,w:n*l.k*o,h:r*l.k*o,scale:l.k*o}}eventToForm(t,e=null){let i=this.canvas.getBoundingClientRect(),n=(t.clientX-i.left)*this.canvas.width/i.width,r=(t.clientY-i.top)*this.canvas.height/i.height;if(e)return this.canvasToForm(e,n,r);for(let a=this.modals.length-1;a>=0;a--){let o=this.modals[a],l=this.canvasToForm(o,n,r);if(!o.passesPointer||!o.passesPointer(l.x,l.y))return l}return this.screen?this.canvasToForm(this.screen,n,r):null}canvasToForm(t,e,i){if(t.isDialog){let n=this.dialogRect(t);return{form:t,x:(e-n.x)/n.scale,y:(i-n.y)/n.scale}}for(let n of this.layout.zones)if(e>=n.dx&&i>=n.dy&&e<=n.dx+n.dw&&i<=n.dy+n.dh){let r=n.sw/n.dw;return{form:t,x:n.sx+(e-n.dx)*r,y:n.sy+(i-n.dy)*r}}return{form:t,x:-1,y:-1}}render(){if(!this.active||!this.dirty)return;this.dirty=!1;let t=this.g,e=this.canvas.width,i=this.canvas.height;if(t.setTransform(1,0,0,1,0,0),t.fillStyle="#000",t.fillRect(0,0,e,i),this.screen){let n=this.bufferG,r=this.bufferScale;n.setTransform(r,0,0,r,0,0),n.clearRect(0,0,zn,gs),this.screen.draw(n),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.fill||(this.fill=document.createElement("canvas"),this.fill.width=32,this.fill.height=24,this.fillG=this.fill.getContext("2d")),this.fillG.clearRect(0,0,32,24),this.fillG.drawImage(this.buffer,0,0,32,24),t.drawImage(this.fill,2,2,28,20,0,0,e,i),t.fillStyle="rgba(0,0,0,.45)",t.fillRect(0,0,e,i);for(let a of this.layout.zones)t.drawImage(this.buffer,a.sx*r,a.sy*r,a.sw*r,a.sh*r,a.dx,a.dy,a.dw,a.dh)}for(let n of this.modals){let r=this.dialogRect(n);t.setTransform(r.scale,0,0,r.scale,r.x,r.y),n.draw(t)}t.setTransform(1,0,0,1,0,0)}playVideo(t,e,i,n,r,a,o={}){this.stopVideo();let l=document.createElement("video");return l.src=ii("media/"+t),l.playsInline=!0,l.className="menu-video",l.muted=o.muted??!1,l.loop=o.loop??!1,l.volume=(this.data.app?.settings.get("volume")??100)/100,this.overlay.appendChild(l),this.video={el:l,form:e,x:i,y:n,w:r,h:a},this.placeVideo(),new Promise(c=>{this.video.resolve=c,l.onended=()=>{l.loop||this.stopVideo()},l.onerror=()=>this.stopVideo();let h=l.play();h&&h.catch(d=>{!this.video||this.video.el!==l||d&&d.name!=="NotAllowedError"||(l.muted=!0,l.play().catch(()=>this.stopVideo()),o.onMuted&&o.onMuted())})})}placeVideo(){if(!this.video)return;let{el:t,form:e,x:i,y:n,w:r,h:a}=this.video,o=this.toScreenRect(e,i,n,r,a);t.style.left=o.x+"px",t.style.top=o.y+"px",t.style.width=o.w+"px",t.style.height=o.h+"px"}stopVideo(){if(!this.video)return;let{el:t,resolve:e}=this.video;this.video=null,t.pause(),t.remove(),e&&e()}}});var Tc,Yp=Zt(()=>{gn();xe();Tc=class{constructor(t,e=null,i="menu/"){this.getContext=t,this.getOutput=e,this.base=i,this.buffers=new Map,this.music=null,this.musicGain=null,this.voice=null,this.volumes={music:1,fx:1,voice:1},this.musicOn=!0,this.fxOn=!0}gainFor(t){return Math.max(0,Math.min(1,t/100))}setVolumes({music:t,fx:e,voice:i,musicOn:n,fxOn:r}){t!==void 0&&(this.volumes.music=this.gainFor(t)),e!==void 0&&(this.volumes.fx=this.gainFor(e)),i!==void 0&&(this.volumes.voice=this.gainFor(i)),n!==void 0&&(this.musicOn=n),r!==void 0&&(this.fxOn=r),this.musicGain&&(this.musicGain.gain.value=this.musicOn?this.volumes.music:0)}async load(t,e=this.base){let i=t.toLowerCase(),n=this.buffers.get(i);return n||(n=(async()=>{let r=this.getContext();if(!r)return null;let o=await(await Me(ii(e+i+".wav"))).arrayBuffer(),l=o.byteLength;return{audio:await r.decodeAudioData(o),bytes:l}})().catch(()=>null),this.buffers.set(i,n)),n}output(){let t=this.getContext();return this.getOutput&&this.getOutput()||t&&t.destination}async start(t,e,i=!1,n,r=null){let a=this.getContext(),o=await this.load(t,n);if(!a||!o||r&&!r())return null;let l=a.createBufferSource();l.buffer=o.audio,l.loop=i;let c=a.createGain();return c.gain.value=e,l.connect(c),c.connect(this.output()),l.start(),{source:l,gain:c}}async startMusic(){if(this.music)return;let t={};this.music=t;let e=this.musicOn?this.volumes.music:0,i=await this.start("menumsc",e,!0,"media/",()=>this.music===t);if(this.music!==t){i&&i.source.stop();return}this.music=i,i&&(this.musicGain=i.gain)}stopMusic(){this.music&&this.music.source&&this.music.source.stop(),this.music=null,this.musicGain=null}async playVoice(t){this.stopVoice();let e={};this.voiceToken=e;let i=await this.start(t,this.volumes.voice);if(this.voiceToken!==e){i&&i.source.stop();return}this.voice=i}stopVoice(){if(this.voiceToken=null,this.voice)try{this.voice.source.stop()}catch{}this.voice=null}async playFx(t){this.fxOn&&await this.start(t,this.volumes.fx)}async durationSeconds(t,e=25){let i=await this.load(t);return i?Math.trunc(i.bytes*e/1e6):0}stopAll(){this.stopVoice(),this.stopMusic()}}});async function Ce(s,t){let e=t.replace(/^Data\./,"");if(Fu.has(e))return Fu.get(e);let i=ES[e]||e,n=e==="gdfRadioBtn"||e==="gdfCheckBox",r=await wc.load(s.assets,i,{factor:n?150:255,onState:n?AS:CS});return Fu.set(e,r),r}function AS(s,t){t===1&&s.parent?.rt.sound.playFx("start")}function CS(s,t){(t===1||t===2)&&s.parent?.bringToFront(s),t===1&&s.parent?.rt.sound.playFx("start")}function ur(s){let t={clWhite:"#FFFFFF",clBlack:"#000000",clYellow:"#FFFF00",clRed:"#FF0000",clLime:"#00FF00",clBlue:"#0000FF",clMaroon:"#800000",clNavy:"#000080",clGray:"#808080",clSilver:"#C0C0C0",clWindowText:"#000000",clBtnFace:"#D4D0C8"};return typeof s=="string"&&t[s]?t[s]:RS(s)}async function Hn(s,t){let e=s.rt,i=e.forms[t];if(!i)throw new Error("No DFM "+t);s.dfmClass=i.class;let n=async(r,a,o,l)=>{for(let c of r.children){let h=c.props,d=s[c.name],u=(h.Left??(d?d.x-a:0))+a,f=(h.Top??(d?d.y-o:0))+o,p=c.class;if(!(p==="TGDIButtonDefinition"||p==="TDaviWave"||p==="TPopupMenu"||p==="TMenuItem")){if(p==="TTimer"){s[c.name]={interval:h.Interval??1e3,enabled:h.Enabled!==!1,handler:h.OnTimer,name:c.name};continue}if(c.name!=="imgBackGround"){if(p==="TGDIButton"||p==="TGDICheckBox"||p==="TGDIRadioButton"){let x=p==="TGDICheckBox"?lr:p==="TGDIRadioButton"?cr:Te;if(d)h.Definition&&d.setDef(await Ce(e,String(h.Definition))),h.Left!==void 0&&(d.x=u),h.Top!==void 0&&(d.y=f);else{let m=h.Definition?await Ce(e,String(h.Definition)):null;d=new x(m,u,f),d.tabStop=!1,s.add(d)}h.TabOrder!==void 0&&(d.tabOrder=h.TabOrder),h.TabStop!==void 0&&(d.tabStop=h.TabStop),h.Default!==void 0&&(d.isDefault=h.Default),h.Cancel!==void 0&&(d.isCancel=h.Cancel),h.ModalResult&&(d.modalResult=h.ModalResult),h.Enabled!==void 0&&(d.enabled=h.Enabled),h.Visible!==void 0&&(d.visible=h.Visible),h.Checked!==void 0&&(d.checked=h.Checked),h.OnClick&&Nu(s,d,"onClick",h.OnClick)}else if(p==="TLabel")d?(h.Left!==void 0&&(d.x=u),h.Top!==void 0&&(d.y=f)):(d=new Le(u,f,h.Width??0,h.Height??0,"",{},{wordWrap:h.WordWrap===!0,align:IS(h.Alignment),layout:h.Layout==="tlCenter"?"center":"top",autoSize:h.AutoSize!==!1}),s.add(d)),h.Visible!==void 0&&(d.visible=h.Visible),h.OnClick&&Nu(s,d,"onClick",h.OnClick);else if(p==="TGDIGraphic"||p==="TImage")d||(d=new qi(u,f,null,{w:h.Width??0,h:h.Height??0,stretch:h.Stretch===!0}),s.add(d)),h.Visible!==void 0&&(d.visible=h.Visible),h.OnClick&&Nu(s,d,"onClick",h.OnClick);else if(p==="TDaviGraphicSlider"){if(!d){let x=await e.assets.image("slider.bmp");d=new ma(u,f,null,x,{w:h.Width??111,h:h.Height??15,min:h.Min??0,max:h.Max??100,position:h.Position??0,largeStep:h.LargeStep??5,tabOrder:h.TabOrder}),s.add(d)}if(h.OnChange){let x=h.OnChange;d.onChange=m=>s[x]&&s[x](d,m)}}else if(p==="TEdit")d||(d=new ln(u,f,h.Width??100,h.Height??24,{maxLength:h.MaxLength||255,tabOrder:h.TabOrder}),s.add(d));else if(p==="TPanel"||p==="TGroupBox"||p==="TPageControl"||p==="TTabSheet"){await n(c,u,f,l);continue}else{s[c.name]=s[c.name]||{name:c.name,class:p,props:h,x:u,y:f,w:h.Width,h:h.Height};continue}d.name=c.name,s[c.name]=d,c.children.length&&await n(c,u,f,l)}}}};await n(i,0,0,!0),Uu(s,i.class)}function IS(s){return s==="taCenter"?"center":s==="taRightJustify"?"right":"left"}function Nu(s,t,e,i){t[e]=(...n)=>{if(s[i])return s[i](t,...n);console.warn("Missing handler",i,"on",s.constructor.name)}}function Uu(s,t){let i=s.rt.data.vfs.parsedIni("menucaps.ini"),n=(l,c)=>{let h=i.get(t,l);return h===null?c:h},r=(l,c)=>{let h=i.get("DEFAULT",l);return h===null?c:h},a=Number(r("FontSize",12)),o=r("FontColor","0x0040D2F1");for(let l of s.components){if(!l.name)continue;let c=n(l.name+".Left",null),h=n(l.name+".Top",null);if(c!==null&&(l.x=Number(c)),h!==null&&(l.y=Number(h)),l instanceof Le){l.text=n(l.name+".Caption","");let d=Number(n(l.name+".FontSize",a));l.font.size=Math.round(d*96/72),l.font.color=ur(n(l.name+".FontColor",o)),l.font.bold=t!=="TfrmDisplaySettings"}l instanceof Te&&(l.caption="")}}var ES,Fu,RS,ga,Gn,Yi,Se,Wn=Zt(()=>{cn();ES={gdfBtnHelp:"helpm",gdfBtnClose:"end",gdfBtnNext:"nextm",gdfBtnNextSingle:"nexts",gdfBtnPrevious:"backm",gdfBtnOkDlg:"okay",gdfBtnOkSingleDlg:"okas",gdfBtnCancelDlg:"cance",gdfBtnCloseDlg:"cross",gdfBtnYesDlg:"ryes",gdfBtnNoDlg:"lno",gdfBtnNextItem:"next2",gdfBtnPreviousItem:"back2",gdfRadioBtn:"radio",gdfCheckBox:"check",gdfBtnTour:"tour",gdfBtnQR:"quick",gdfBtnInternet:"inter",gdfBtnPlayer:"playe",gdfBtnOptions:"optio",gdfBtnEasy:"easy",gdfBtnMedium:"norma",gdfBtnHard:"hard",gdfBtnChoose:"newch",gdfBtnPrevious3:"back3",gdfBtnNext3:"next3",gdfBtnBuyTU:"buy",gdfBtnAdvVideo:"advan",gdfBtnCtrlSettings:"setti",gdfBtnDefault:"defau",gdfBtnKey:"key",gdfBtnDeletePlayer:"delet",defEmpty:"butp1",gdfBigRadioBtnMain:"radhm",gdfRadioBtnExit:"radex"},Fu=new Map;RS=s=>{let t=typeof s=="number"?s:parseInt(String(s).replace(/^\$|^0x/i,""),16);return`rgb(${t&255},${t>>8&255},${t>>16&255})`};ga=class extends ui{backgroundName(){return this.constructor.className.slice(4,12).toLowerCase()+".bmp"}async create(){let t=this.rt;this.background=await t.assets.image(this.backgroundName())||await t.assets.image("currentc.bmp"),this.btnHelp=this.add(new Te(await Ce(t,"gdfBtnHelp"),609,7,{tabOrder:0,onClick:()=>this.helpClick()})),this.btnHelp.name="btnHelp",this.btnClose=this.add(new Te(await Ce(t,"gdfBtnClose"),685,7,{tabOrder:this.btnPrevious?3:1,cancel:!0,onClick:()=>this.closeClick()})),this.btnClose.name="btnClose",this.constructor.dfm&&await Hn(this,this.constructor.dfm)}onShow(){this.rt.sound.stopVoice()}helpClick(){this.rt.data.flow.helpRequested(this.rt,this)}closeClick(){this.rt.data.flow.closeRequested(this.rt)}},Gn=class extends ga{async create(){let t=this.rt;this.btnNext=this.add(new Te(await Ce(t,"gdfBtnNextSingle"),649,518,{tabOrder:2,default:!0,onClick:()=>this.next()})),this.btnNext.name="btnNext",await super.create()}onShow(){super.onShow(),this.setFocus(this.btnNext)}next(){}},Yi=class extends Gn{async create(){let t=this.rt;this.btnPrevious=this.add(new Te(await Ce(t,"gdfBtnPrevious"),581,552,{tabOrder:1,onClick:()=>this.previous()})),this.btnPrevious.name="btnPrevious",await super.create(),this.btnNext.setDef(await Ce(t,"gdfBtnNext"))}previous(){}},Se=class extends ui{backgroundName(){return this.constructor.className.slice(4,12).toLowerCase()+".tga"}async create(){let t=this.rt,e=await t.assets.image(this.backgroundName());this.background=e,e&&(this.width=e.width,this.height=e.height),this.btnOk1=this.add(new Te(await Ce(t,"gdfBtnOkDlg"),0,0,{default:!0,modalResult:1,tabOrder:0})),this.btnOk1.name="btnOk1",this.btnClose=this.add(new Te(await Ce(t,"gdfBtnCloseDlg"),0,0,{cancel:!0,modalResult:2,tabOrder:2})),this.btnClose.name="btnClose",this.btnHelp=this.add(new Te(await Ce(t,"gdfBtnHelp"),0,0,{tabOrder:1,onClick:()=>t.data.flow.helpRequested(t,this)})),this.btnHelp.name="btnHelp",this.constructor.dfm&&await Hn(this,this.constructor.dfm)}onShow(){this.setFocus(this.btnOk1)}}});async function De(s,t,e){t.wanted=e;let i=await s.rt.assets.image(e+".tga");t.wanted===e&&t.setImage(i)}async function ku(s){let t=await s.rt.assets.image("butbigci.tga"),e=s.lblAncTrackInd00,i=s.rt.data.static.tour.trackCount;return new Ec(s,t,i,e.x,e.y,s.lblAncTrackInd01.x-e.x)}var Ri,Ec,Ac,Cc,xa,PS,Ii,xs,Ki,ys,Xn,ti,_s,Kp=Zt(()=>{Wn();cn();dr();xe();Ri=s=>String(s).padStart(2,"0");Ec=class{constructor(t,e,i,n,r,a){this.pips=[];for(let o=0;o<i;o++){let l=t.add(new qi(n+a*o,r,e));l.visible=!1,this.pips.push(l)}}show(t){this.pips.forEach((e,i)=>{e.visible=i<t}),this.pips[0]?.invalidate()}};Ac=class s{static async create(t){let e=await t.rt.assets.image("klrondje.tga"),i=t.lblAncInd00,n=t.lblAncInd01.x-i.x,r=t.lblAncInd10.y-i.y,a=l=>new Ec(t,e,9,i.x,i.y+r*l,n),o=new s;return o.speed=a(0),o.accell=a(1),o.handling=a(2),o.brakes=a(3),o}show(t){this.speed.show(t.speed),this.accell.show(t.accell),this.handling.show(t.handling),this.brakes.show(t.brakes)}},Cc=class{constructor(t,e,i){this.form=t,this.prefix=e,this.currentTrack=i,this.timer=null,this.run=0}async restart(){let{imgTrack1:t,imgTrack2:e}=this.form;this.frame=5,this.loadIntoFirst=!0,this.run++,t.visible=!1,e.visible=!0,this.stop(),this.start(),await this.step()}start(){this.timer=this.form.setTimer(this.form.timCycler.interval,()=>this.step(),!0)}stop(){this.form.clearTimer(this.timer),this.timer=null}async step(){let{form:t}=this,{imgTrack1:e,imgTrack2:i}=t,n=this.run;this.frame=this.frame===5?0:this.frame+1;let r=this.loadIntoFirst?e:i;this.loadIntoFirst=!this.loadIntoFirst;let a=`${this.prefix}${this.currentTrack().indexInGame}_${Ri(this.frame)}.tga`,o=await t.rt.assets.image(a);n===this.run&&(r.setImage(o),e.visible=!e.visible,i.visible=!i.visible,t.invalidate())}},xa=class extends ui{static className="TfrmIntro";static dfm="TFRMINTRO";async create(){await Hn(this,this.constructor.dfm);let{ClientWidth:t,ClientHeight:e}=this.rt.forms[this.constructor.dfm].props;this.width=t,this.height=e}onShow(){this.keyPreview=t=>(this.userAction(t),!0),this.onPointer=()=>this.userAction(null),window.addEventListener("pointerdown",this.onPointer,!0),this.rt.playVideo("intro1.mp4",this,0,0,this.width,this.height,{onMuted:()=>this.showSoundNote()}).then(()=>this.finishModal())}userAction(t){if(this.soundNote){this.soundNote.remove(),this.soundNote=null;let e=this.rt.video?.el;e&&(e.muted=!1);return}t!=="Space"&&this.rt.stopVideo()}showSoundNote(){let t=document.createElement("div");t.textContent=Dt.text.soundNote,t.style.cssText="position:fixed;left:50%;bottom:max(4px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:2px 8px;background:#000;font-size:14px;white-space:nowrap;pointer-events:none",this.rt.overlay.appendChild(t),this.soundNote=t}onClose(){window.removeEventListener("pointerdown",this.onPointer,!0),this.soundNote?.remove(),this.rt.stopVideo()}},PS=Dt.text.noInternet,Ii=class extends Gn{static className="TfrmMainScreen";static dfm="TFRMMAINSCREEN";async create(){await super.create(),this.btnInternet.enabled=!1,this.showTitle();let t=this.rt.data.raceMode===1;(t?this.optQuickRace:this.optTour).setChecked(!0),await De(this,this.imgItem,t?"quick":"tour")}showTitle(){this.lblTitle.setText(this.rt.data.menuFormat(9,this.rt.data.player.name))}optTourClick(){return De(this,this.imgItem,"tour")}optQuickRaceClick(){return De(this,this.imgItem,"quick")}btnOptionsClick(){return this.rt.showModal(Sa)}async btnPlayerClick(){await this.rt.showModal(va),this.showTitle()}onBackgroundClick(t,e){this.btnInternet.hit(t,e)&&this.rt.data.notApplicable(PS)}next(){return this.rt.data.raceMode=this.optTour.checked?2:1,this.rt.goTo(xs)}closeClick(){return this.rt.data.raceMode=0,this.rt.data.doExit()}portraitZones(){return[[392,0,408,400],[0,20,392,478],[25,545,355,50],[640,515,160,80]]}},xs=class extends Yi{static className="TfrmDifficulty";static dfm="TFRMDIFFICULTY";backgroundName(){return this.rt.data.raceMode===1?"quickdif.bmp":super.backgroundName()}async create(){await super.create();let t=this.rt.data;await De(this,this.imgItemName,t.raceMode===2?"headtour":"headquic");let e=t.player.settings.difficulty,i=[this.optEasy,this.optMedium,this.optHard][e];i&&(i.setChecked(!0),await De(this,this.imgItem,"diffic"+Ri(e)))}optEasyClick(){return De(this,this.imgItem,"diffic00")}optMediumClick(){return De(this,this.imgItem,"diffic01")}optHardClick(){return De(this,this.imgItem,"diffic02")}next(){let t=this.rt.data;t.player.settings.difficulty=this.optEasy.checked?0:this.optMedium.checked?1:2,t.raceMode===1?this.rt.goTo(Ki):t.raceMode===2&&this.rt.goTo(t.player.tourStarted?ys:Xn)}previous(){return this.rt.goTo(Ii)}portraitZones(){return[[392,0,408,445],[0,20,392,478],[575,510,225,85]]}},Ki=class extends Yi{static className="TfrmQuickRace";static dfm="TFRMQUICKRACE";async create(){await super.create(),this.bringToFront(this.btnNext);let t=this.rt.data;this.trackAvailable=t.static.quickRace.trackIx.map((e,i)=>t.quickTrackAvailable(i)),this.slideshow=new Cc(this,"qtc0",()=>t.player.qrTrack),this.stats=await Ac.create(this),await Promise.all([this.setCurrentTrack(t.player.qr.trackIx),this.setCurrentChar(t.player.qr.charIx)]),t.raceMode=1,this.updateNext()}onShow(){super.onShow(),this.unlock()}async unlock(){let t=this.rt.data;t.takeUnlock()&&(this.setCurrentChar(t.static.quickRace.lockedCharIx),this.rt.sound.playVoice("unlock"),await this.rt.showModal(_a))}async setCurrentTrack(t){let e=this.rt.data;e.selectQuickTrack(t);let i=e.player.qrTrack,n=e.menuIni.highscores[e.player.trackToDrive];this.lblTime.setText(e.formatTime(n.time)),this.lblRecName.setText(n.name),this.lblType.setText(i.type),this.lblLocked.visible=!this.trackAvailable[t],this.lblLocked.setText(e.menuString(i.isChase?7:2)),await Promise.all([De(this,this.imgTrackName,"trname"+Ri(e.player.trackToDrive)),this.slideshow.restart()])}async setCurrentChar(t){let e=this.rt.data;e.player.qr.charIx=t;let i=e.player.qrChar;this.lblCharLocked.setText(i.lockedText),this.lblCharLocked.visible=!e.quickCharAvailable(t),this.stats.show(i),this.updateNext(),await Promise.all([De(this,this.imgCharName,"chara_"+Ri(i.index)),De(this,this.imgItem,"qr_CH"+Ri(i.index))])}updateNext(){let t=this.rt.data;this.btnNext.enabled=!!this.trackAvailable[t.player.qr.trackIx]&&t.quickCharAvailable(t.player.qr.charIx),this.invalidate()}btnPrevTrack1Click(){let t=this.rt.data.player.qr.trackIx;this.setCurrentTrack(t===0?this.rt.data.static.quickRace.trackCount-1:t-1),this.updateNext()}btnNextTrack1Click(){let t=this.rt.data.player.qr.trackIx;this.setCurrentTrack(t===this.rt.data.static.quickRace.trackCount-1?0:t+1),this.updateNext()}btnPrevCharClick(){let t=this.rt.data.player.qr.charIx;return this.setCurrentChar(t===0?this.rt.data.static.quickRace.charCount-1:t-1)}btnNextCharClick(){let t=this.rt.data.player.qr.charIx;return this.setCurrentChar(t===this.rt.data.static.quickRace.charCount-1?0:t+1)}async next(){this.slideshow.stop(),await this.rt.data.flow.startInfoThenRace(this.rt)||this.slideshow.start()}previous(){return this.rt.goTo(xs)}closeClick(){return this.slideshow.stop(),super.closeClick()}portraitZones(){return[[392,0,408,285],[0,25,392,265],[0,312,392,240],[392,290,408,305]]}},ys=class extends Yi{static className="TfrmCurrentChar";static dfm="TFRMCURRENTCHAR";async create(){await super.create();let t=this.rt.data.player,e=Ri(t.tourChar.indexInGame);this.lblPoints.setText(String(t.euro)),(await ku(this)).show(t.result.trackReached),await Promise.all([De(this,this.imgItemName,"chara_"+e),De(this,this.imgItem,"ch_"+e)])}onShow(){super.onShow(),this.rt.sound.playVoice("aud3")}btnChooseCharClick(){return this.rt.goTo(Xn)}next(){return this.rt.goTo(ti)}previous(){return this.rt.goTo(xs)}portraitZones(){return[[392,0,408,420],[0,20,392,540],[575,510,225,85]]}},Xn=class extends Yi{static className="TfrmCharacter";static dfm="TFRMCHARACTER";async create(){await super.create(),this.imgCar.onClick=()=>this.imgCarClick(),this.trackPips=await ku(this),this.stats=await Ac.create(this),await this.setCurrentChar(this.rt.data.player.tour.charIx)}onShow(){super.onShow(),this.rt.data.player.tourStarted=!0}async setCurrentChar(t){let e=this.rt.data.player;e.tour.charIx=t,this.trackPips.show(e.result.trackReached);let i=e.tourChar;this.stats.show(i),this.lblTextBlock.setText(i.story);let n=Ri(i.indexInGame);await Promise.all([De(this,this.imgItemName,"chara_"+n),De(this,this.imgItem,"ch_"+n)])}btnPrevCharClick(){let t=this.rt.data.player.tour.charIx;return this.setCurrentChar(t===0?this.rt.data.static.tour.charCount-1:t-1)}btnNextCharClick(){let t=this.rt.data.player.tour.charIx;return this.setCurrentChar(t===this.rt.data.static.tour.charCount-1?0:t+1)}next(){let t=Ri(this.rt.data.player.tourChar.indexInGame);this.rt.sound.playVoice(`CCS${t}_${Ri(Math.floor(Math.random()*2))}`),this.selection||(this.selection=this.setTimer(this.timSelection.interval,()=>this.timSelectionTimer()))}timSelectionTimer(){return this.rt.goTo(ti)}previous(){return this.rt.goTo(ys)}async imgCarClick(){let t=performance.now(),e=t-(this.lastCarClick??-1/0)<=500;this.lastCarClick=t,e&&this.rt.data.player.name[0]==="f"&&this.imgItem.setImage(await this.rt.assets.image("m018.bmp"))}portraitZones(){return[[392,0,408,420],[0,20,392,540],[575,510,225,85]]}},ti=class extends Yi{static className="TfrmTrack";static dfm="TFRMTRACK";async create(){await super.create();let t=this.rt.data;this.slideshow=new Cc(this,"ttc0",()=>t.player.tourTrack);let e=await ku(this);this.imgFocus.y=this.lblAncFocus.y,await Promise.all([De(this,this.imgFocus,"indfocus"),De(this,this.imgItem,"hunny"),De(this,this.imgShadow,"shadow")]),await this.setCurrentTrack(t.initialTourTrack),e.show(t.player.result.trackReached),this.showTrackInfo()}onShow(){super.onShow(),this.clearTimer(this.soundTimer),this.soundTimer=this.setTimer(this.tmrSound.interval,()=>this.tmrSoundTimer())}async setCurrentTrack(t){let e=this.rt.data;e.player.tour.trackIx=t;let i=e.player.tourTrack;this.imgItem.visible=!i.isChase,this.imgShadow.visible=i.isChase;let n=this.lblAncTrackInd00;this.imgFocus.x=n.x+(this.lblAncTrackInd01.x-n.x)*t,this.soundTimer||(this.soundTimer=this.setTimer(this.tmrSound.interval,()=>this.tmrSoundTimer())),await Promise.all([De(this,this.imgTrackName,"trname"+Ri(i.indexInGame)),this.slideshow.restart()])}showTrackInfo(){let t=this.rt.data,e=t.player.tourTrack,i=t.menuIni.highscores[e.indexInGame];this.lblTime.setText(t.formatTime(i.time)),this.lblRecName.setText(i.name),this.lblQualify.setText(t.qualifyCaption(e)),this.lblType.setText(e.type),this.lblTextBlock.setText(e.story),this.btnNextTrack.enabled=t.player.tour.trackIx<t.maxTourTrack,this.btnPrevTrack.enabled=t.player.tour.trackIx>0,this.invalidate()}tmrSoundTimer(){this.soundTimer=null;let t=this.rt.data.player.tourTrack;this.rt.sound.playVoice((t.isChase?"CTI08_":"CTI07_")+Ri(t.indexInGame))}btnPrevTrackClick(){this.setCurrentTrack(this.rt.data.player.tour.trackIx-1),this.showTrackInfo()}btnNextTrackClick(){this.setCurrentTrack(this.rt.data.player.tour.trackIx+1),this.showTrackInfo()}next(){let t=this.rt.data.player;return t.trackToDrive=t.tourTrack.indexInGame,this.rt.goTo(ya)}previous(){return this.rt.goTo(ys)}portraitZones(){return[[392,0,408,516],[0,20,392,575],[575,516,225,80]]}},_s=class extends ga{static className="TfrmTrackIntro";static dfm="TFRMTRACKINTRO";onShow(){super.onShow(),this.rt.sound.playVoice("NextTr"),this.setTimer(this.timClose.interval,()=>this.timCloseTimer())}onBackgroundClick(){return this.rt.goTo(ti)}timCloseTimer(){return this.rt.goTo(ti)}portraitZones(){return[[0,0,800,600]]}}});async function Pi(s,t,e,i){t.setImage(await s.assets.image(e+di(i)+".tga"))}function $i(s,t){s.assets.has(t+".wav")?s.sound.playVoice(t):s.sound.stopVoice()}function ba(s,t,e){$i(s,`${t}_${di(Math.floor(Math.random()*e))}`)}function mr(...s){s.forEach((t,e)=>{t.tabOrder=e})}var di,$p,Zp,Ou,Bu,ya,qn,fr,wa,Ma,Ta,Ea,pr,Aa,_a,Jp=Zt(()=>{cn();Wn();dr();di=s=>String(s).padStart(2,"0");$p=[[600,0,200,50],[10,22,385,480],[400,60,400,540]],Zp=[[600,0,200,50],[10,22,490,480],[400,70,400,530]],Ou=class{constructor(t,e,i){this.image=i,this.pips=[];for(let n=0;n<e;n++){let r=t.add(new qi(0,0,i));r.visible=!1,this.pips.push(r)}}place(t,e,i){this.pips.forEach((n,r)=>{n.x=t+r*i,n.y=e})}show(t){this.pips.forEach((e,i)=>{e.setImage(this.image),e.visible=i<t})}},Bu=class extends Ou{constructor(t,e,i,n,r){super(t,e,i),this.lossImage=n,this.gainImage=r}show(t,e){this.pips.forEach((i,n)=>{let r=n<t+e;n<t?i.setImage(r?this.image:this.lossImage):r&&i.setImage(this.gainImage),i.visible=n<t||r})}},ya=class extends Yi{static className="TfrmGarage";static dfm="TFRMGARAGE";async create(){await super.create();let{assets:t}=this.rt;mr(this.btnNext,this.btnPrevTU,this.btnBuyTuneUp,this.btnNextTU,this.btnHelp,this.btnClose,this.btnPrevious);let e=i=>Promise.all([0,1,2,3,4].map(n=>t.image(i+di(n)+".tga")));[this.names,this.pictures]=await Promise.all([e("tune_"),e("tuneup")]),await this.createRows(),this.selectTuneUp(0)}async createRows(){let{assets:t}=this.rt,[e,i,n]=await Promise.all(["klrondje","blind_up","redin_up"].map(l=>t.image(l+".tga"))),r=this.lblAncInd00,a=this.lblAncInd01.x-r.x,o=this.lblAncInd10.y-r.y;this.rows=[0,1,2,3,4].map(l=>{let c=new Bu(this,9,e,n,i);return c.place(r.x,r.y+o*l,a),c})}onShow(){super.onShow();let{data:t}=this.rt;t.menuIni.prevState===2&&(t.resultFlags&t.RR.QUALIFY?ba(this.rt,"CGR07",3):ba(this.rt,"CBR07",6))}selectTuneUp(t){this.selected=t,this.imgItemName.setImage(this.names[t]),this.imgItem.setImage(this.pictures[t]),this.showTexts(),this.showRows(),this.showBuyButton()}showTexts(){let{data:t}=this.rt,e=t.static.tuneUps[this.selected];this.lblPoints.setText(String(t.player.euro)),this.lblTextBlock.setText(e.text),this.lblPrice.setText(t.menuFormat(13,String(e.price)))}showRows(){let{player:t,static:e}=this.rt.data,i=t.result,n=t.tourChar,r=e.tuneUps[this.selected],a=this.selected===4,o=l=>a||i.hasTuneUp(this.selected)?0:r[l];this.rows[0].show(n.speed+i.speedBonus,o("dSpeed")),this.rows[1].show(n.accell+i.accellBonus,o("dAccell")),this.rows[2].show(n.handling+i.handlingBonus,o("dHandling")),this.rows[3].show(n.brakes+i.brakesBonus,o("dBrakes")),this.rows[4].show(Math.trunc(i.turbo*9/100),a?1:0),this.invalidate()}showBuyButton(){this.btnBuyTuneUp.enabled=this.rt.data.canBuyTuneUp(this.selected),this.invalidate()}btnNextTUClick(){this.selectTuneUp(this.selected===4?0:this.selected+1)}btnPrevTUClick(){this.selectTuneUp(this.selected===0?4:this.selected-1)}async btnBuyTuneUpClick(){let t=this.rt.data.buyTuneUp(this.selected);t==="noMoney"?await this.rt.showModal(Ca):t==="bought"&&(this.rt.sound.playFx("PEEP"),this.showTexts(),this.showRows(),this.showBuyButton())}next(){return this.rt.data.flow.startInfoThenRace(this.rt)}previous(){return this.rt.goTo(ti)}portraitZones(){return[[600,0,200,50],[10,22,385,545],[410,60,390,390],[570,510,230,90]]}},qn=class extends Gn{async create(){await super.create(),this.imgItem=this.add(new qi(456,96),0),this.imgItem.name="imgItem",mr(this.btnHelp,this.btnClose,this.btnNext)}portraitZones(){return $p}},fr=class extends qn{static className="TfrmResults";static dfm="TFRMRESULTS";backgroundName(){return this.rt.data.menuIni.prevState===1?"quickres.bmp":super.backgroundName()}async create(){await super.create();let{rt:t}=this,{rankList:e,playerPos:i,static:n}=t.data;mr(this.btnNext,this.btnClose,this.btnHelp),this.imgFocus.setImage(await t.assets.image("focus.tga")),await Pi(t,this.imgItem,"win_ch",e[0].charIx);let r=this.lbl2ndImage.y-this.lblTopImage.y;for(let a=0;a<n.tour.charCount;a++){let o=this.add(new qi(this.lblTopImage.x,this.lblTopImage.y+r*a));await Pi(t,o,"res_ch",e[a].charIx),this.add(this.timeLabel(a,this.lblTime.y+r*a))}this.imgFocus.x=this.lblFocus.x,this.imgFocus.y=this.lblFocus.y+r*i,this.bringToFront(this.imgFocus)}timeLabel(t,e){let{data:i}=this.rt,{rankList:n}=i,r=t===0?i.formatTime(n[0].time):" + "+i.formatTime(n[t].time-n[0].time),{size:a,color:o}=this.lblTime.font;return new Le(this.lblTime.x,e,0,0,r,{name:"'MS Sans Serif', Arial, Helvetica, sans-serif",size:a,color:o,bold:!1})}onShow(){super.onShow(),$i(this.rt,"aud2")}next(){let{data:t}=this.rt,{RR:e,resultFlags:i}=t;return t.menuIni.prevState===1?this.rt.goTo(Ki):i&e.WINTRACK?this.rt.goTo(Ta):i&e.QUALIFY?this.rt.goTo(Ma):this.rt.goTo(wa)}portraitZones(){return[[600,0,200,50],[10,22,385,540],[400,60,400,540]]}},wa=class extends qn{static className="TfrmLoseNormal";static dfm="TFRMLOSENORMAL";async create(){await super.create();let{player:t}=this.rt.data;await Pi(this.rt,this.imgTrackName,"trname",t.tourTrack.index),this.lblPoints.setText(String(t.euro)),this.lblTextBlock.setText(t.tourTrack.loseText),await Pi(this.rt,this.imgItem,"los_ch",t.tourChar.index),mr(this.btnHelp,this.btnNext,this.btnClose)}onShow(){super.onShow(),ba(this.rt,"CDL"+di(this.rt.data.player.tourChar.index),2),this.setTimer(4500,()=>this.timSampleTimer())}timSampleTimer(){$i(this.rt,"CDL07_"+di(this.rt.data.player.trackToDrive))}next(){return this.rt.goTo(ti)}},Ma=class extends qn{static className="TfrmQualify";static dfm="TFRMQUALIFY";async create(){await super.create();let{player:t,rankList:e}=this.rt.data,i=e[0].charIx;await Pi(this.rt,this.imgTrackName,"trname",t.tourTrack.index),this.lblTextBlock.setText(t.tourTrack.qualifyText),await Pi(this.rt,this.imgItem,"win_ch",i),await Pi(this.rt,this.imgWinnerName,"chara_",i),mr(this.btnNext,this.btnClose,this.btnHelp)}onShow(){super.onShow(),ba(this.rt,"CDW"+di(this.rt.data.rankList[0].charIx),2),this.setTimer(4500,()=>this.timSampleTimer())}timSampleTimer(){$i(this.rt,"CDQ07_"+di(this.rt.data.player.trackToDrive))}next(){return this.rt.goTo(_s)}portraitZones(){return Zp}},Ta=class extends qn{static className="TfrmWinNormal";static dfm="TFRMWINNORMAL";async create(){await super.create();let{data:t}=this.rt,{player:e}=t;this.lblTextBlock.setText(e.trackDriven.winText),this.lblBonus.w=0,this.lblBonus.setText(t.menuFormat(10,t.static.firstPlaceBonus)),await Pi(this.rt,this.imgTrackName,"trname",e.tourTrack.index),await Pi(this.rt,this.imgItem,"win_ch",e.tourChar.index)}onShow(){super.onShow(),ba(this.rt,"CDW"+di(this.rt.data.player.tourChar.index),2),this.setTimer(4500,()=>this.timSampleTimer())}timSampleTimer(){$i(this.rt,"CDW07_"+di(this.rt.data.player.trackToDrive))}next(){return this.rt.goTo(_s)}portraitZones(){return Zp}},Ea=class extends qn{static className="TfrmWinChase";static dfm="TFRMWINCHASE";async create(){await super.create();let{rt:t}=this,{player:e}=t.data;this.lblTextBlock.setText(e.tourTrack.winText),await Pi(t,this.imgTrackName,"trname",e.tourTrack.index),this.imgItem.setImage(await t.assets.image("COPANGRY.tga"))}onShow(){super.onShow(),$i(this.rt,"CDW05_"+di(this.rt.data.player.trackToDrive))}next(){return this.rt.goTo(_s)}},pr=class extends qn{static className="TfrmLoseChase";static dfm="TFRMLOSECHASE";async create(){await super.create();let{rt:t}=this,{player:e}=t.data;await Pi(t,this.imgTrackName,"trname",e.tourTrack.index),this.imgItem.setImage(await t.assets.image("cophappy.tga")),this.lblTextBlock.setText(e.tourTrack.loseText)}onShow(){super.onShow(),$i(this.rt,"CDL05_"+di(this.rt.data.player.trackToDrive))}next(){return this.rt.goTo(ti)}},Aa=class extends Gn{static className="TfrmWinFinal";static dfm="TFRMWINFINAL";async create(){await super.create();let{rt:t}=this,e=t.data.player.tourChar;mr(this.btnNext,this.btnClose,this.btnHelp),this.lblTextBlock.setText(e.winRaceText),this.pnlMovie={x:this.lblAncTopLeft.x,y:this.lblAncTopLeft.y,w:this.lblAncBottomRight.x-this.lblAncTopLeft.x,h:this.lblAncBottomRight.y-this.lblAncTopLeft.y},this.charVoice="CCW08_"+di(e.index),this.firstSeconds=await t.sound.durationSeconds("CDW07_04"),this.charSeconds=await t.sound.durationSeconds(this.charVoice)}onShow(){super.onShow();let{x:t,y:e,w:i,h:n}=this.pnlMovie;this.rt.playVideo(`ch${di(this.rt.data.player.tourChar.index)}.mp4`,this,t,e,i,n,{loop:!0}),this.rt.video.el.style.visibility="hidden",this.setTimer(40,()=>this.invalidate(),!0),this.showScreen()}showScreen(){this.setTimer(this.firstSeconds*1e3+1500,()=>this.timSample1Timer()),$i(this.rt,"CDW07_04")}timSample1Timer(){this.setTimer(this.charSeconds*1e3+1500,()=>this.timSample2Timer()),$i(this.rt,this.charVoice)}timSample2Timer(){$i(this.rt,"CCW08_05")}draw(t){super.draw(t);let{x:e,y:i,w:n,h:r}=this.pnlMovie;t.fillStyle="#000",t.fillRect(e,i,n,r);let a=this.rt.video?.el;a&&t.drawImage(a,e,i,n,r)}onClose(){this.rt.stopVideo()}next(){return this.rt.goTo(this.rt.data.player.qr.harryUnlocked?Xn:Ki)}portraitZones(){return $p}},_a=class extends Se{static className="TfrmUnlock";static dfm="TFRMUNLOCK";async create(){await super.create(),this.btnOk1.setDef(await Ce(this.rt,"gdfBtnOkSingleDlg"))}}});function nm(s,t){let e=t.font;return s.font=`${e.bold?"bold ":""}${e.size}px ${e.name}`,hr(s,t.text,t.w).length*Math.round(e.size*1.2)}function FS(s,t){return[[5,0],[5,1],[3,1],[3,2],[2,2],[2,3],[1,3],[1,5],[0,5],[0,t-21],[1,t-21],[1,t-19],[2,t-19],[2,t-18],[4,t-18],[4,t-17],[67,t-17],[67,t-16],[68,t-16],[68,t-14],[69,t-14],[69,t-13],[70,t-13],[70,t-11],[71,t-11],[71,t-9],[72,t-9],[72,t-8],[73,t-8],[73,t-6],[74,t-6],[74,t-5],[75,t-5],[75,t-3],[76,t-2],[76,t-1],[76,t-17],[s-5,t-17],[s-5,t-18],[s-3,t-18],[s-3,t-19],[s-2,t-19],[s-2,t-21],[s-1,t-21],[s-1,5],[s-2,5],[s-2,3],[s-3,3],[s-3,2],[s-4,2],[s-4,1],[s-6,1],[s-6,0],[5,0]]}function sm(s){return im||=Me(s.assets.base+"menu-help.json").then(t=>t.json()),im}async function Fc(s,t){let e=await sm(s),i=e.topics[e.contexts[t]];i&&await s.showModal(Dc,{help:e,topic:i})}async function Wu(s,t){await s.showModal(Dc,{help:await sm(s),topic:t})}function Rc(s,t,e){let i=s.data;return(i.vfs.parsedIni("menu.ini").get("ERRORSTRINGS",t)??e).replaceAll("%s",i.menuString(5)).replaceAll("&","").split("@")}var jp,Pc,Ia,Ca,Pa,zu,Gu,La,Lc,Da,Qp,va,LS,DS,gr,Fa,Li,Ic,Vu,tm,em,Ra,Hu,Na,NS,US,Dc,im,Ua,rm=Zt(()=>{Wn();cn();ps();gn();xe();jp="Arial, Helvetica, sans-serif";Pc=class extends Se{async create(){await super.create(),this.txtName.background=ur(this.rt.forms[this.constructor.dfm].children.find(t=>t.name==="txtName").props.Color),this.txtName.onEnter=()=>this.txtNameKeyDown(),this.txtName.setText(this.args.name||"")}onShow(){super.onShow(),this.setFocus(this.txtName)}txtNameKeyDown(){this.modalResult=1,this.finishModal()}onClose(){this.args.name=this.txtName.text}},Ia=class extends Se{static className="TfrmCloseDlg";static dfm="TFRMCLOSEDLG";async create(){await super.create(),this.optMainScreen.setChecked(!0)}btnOk1Click(){this.modalResult=this.optMainScreen.checked?1:3,this.finishModal()}},Ca=class extends Se{static className="TfrmNoMoney";static dfm="TFRMNOMONEY"},Pa=class extends Pc{static className="TfrmHighScoreDlg";static dfm="TFRMHIGHSCOREDLG";async create(){await super.create(),this.btnOk1.setDef(await Ce(this.rt,"gdfBtnOkSingleDlg"))}onShow(){super.onShow(),this.txtName.element?.select(),this.rt.sound.playVoice("aud2")}},zu=class extends Se{static className="TfrmCDRequest";static dfm="TFRMCDREQUEST";async create(){await super.create(),this.btnCancel.setDef(await Ce(this.rt,"gdfBtnCancelDlg")),this.btnCancel.tabStop=!1}},Gu=class extends Se{static className="TfrmInternetDlg";static dfm="TFRMINTERNETDLG";backgroundName(){return"popempty.tga"}},La=class extends Pc{static className="TfrmNewPlayer";static dfm="TFRMNEWPLAYER"},Lc=class extends Se{static className="TfrmDeletePlayer";static dfm="TFRMDELETEPLAYER";backgroundName(){return"popempty.tga"}async create(){await super.create(),this.lblSure.setText(this.rt.data.menuFormat(4,this.args.name)),this.btnCancel.tabStop=!1}},Da=class extends Se{static className="TfrmDoubleKeys";static dfm="TFRMDOUBLEKEYS";backgroundName(){return"popempty.tga"}async create(){await super.create(),this.btnOk1.setDef(await Ce(this.rt,"gdfBtnOkSingleDlg")),this.lblDouble.setText(this.rt.data.menuFormat(6,this.args.key))}},Qp={rect:[10,135,115,155],font:{size:11,color:"#000000",bold:!1}},va=class extends Se{static className="TfrmPlayer";static dfm="TFRMPLAYER";async create(){await super.create(),this.remove(this.imgBack),this.btn0.tabStop=!1,this.rt.data.beginPlayerDialog(),await this.refresh()}onClose(){this.rt.data.endPlayerDialog(this.modalResult)}async refresh(){let t=this.rt.data,e=t.otherPlayers(),i=await Ce(this.rt,"defEmpty"),n=await Promise.all([1,2,3,4].map(r=>e[r-1]?this.portraitDef(e[r-1].tourChar):i));this.others=e,this.btn0.setDef(await this.portraitDef(t.player.tourChar)),this.setCaption(this.btn0,t.player.name),n.forEach((r,a)=>{let o=this["btn"+(a+1)];o.setDef(r),o.tag=e[a]?a:-1,this.setCaption(o,e[a]?e[a].name:t.menuString(17))}),this.btnDeletePlayer.enabled=e.length>0,this.invalidate()}portraitDef(t){return Ce(this.rt,"pch"+String(t.indexInGame).padStart(2,"0"))}setCaption(t,e){t.caption=e,t.captionRect=Qp.rect,t.captionFont=Qp.font}async btn1Click(t){t.tag===-1?await this.addNewPlayer():this.rt.data.loadPlayer(this.others[t.tag].number),await this.refresh()}async addNewPlayer(){let t=this.rt.data,{result:e,name:i}=await t.flow.askPlayerName(this.rt);e===1&&t.createPlayer(i)}async btnDeletePlayerClick(){let t=this.rt.data;await this.rt.showModal(Lc,{name:t.player.name})===1&&(t.deletePlayer(t.menuIni.currentPlayer),await this.btn1Click(this.btn1))}},LS=Dt.text.touchNote,DS={color:"#F1D240",bold:!0},gr=class extends Se{static className="TfrmStartInfo";static dfm="TFRMSTARTINFO";backgroundName(){return["popstrt0","popstrt2","popstrt1","popstrt3"][this.rt.data.player.settings.controls.controlType]+".tga"}async create(){await super.create(),this.chkStartInfo.checked=this.rt.data.player.settings.startInfoOn,fs(this.rt.data.app.settings)&&this.addTouchNote()}addTouchNote(){let e={...DS,size:this.width>400?20:15},i=new Le(10,this.height+10,this.width-20,0,LS,e,{wordWrap:!0});i.h=nm(this.rt.g,i),this.add(i),this.artHeight=this.height,this.height+=i.h+20}draw(t){this.artHeight&&(t.fillStyle="#000000",t.fillRect(0,this.artHeight,this.width,this.height-this.artHeight)),super.draw(t)}lblClickAreaClick(){this.chkStartInfo.click()}btnOkClick(){this.rt.data.player.settings.startInfoOn=this.chkStartInfo.checked,this.modalResult=1,this.finishModal()}},Fa=class extends gr{static className="TfrmStartInfoKeyBoard";async create(){await super.create(),await Hn(this,"TFRMSTARTINFOKEYBOARD");let t=this.rt.data,e=t.player.settings.controls;this.lblSetGas.setText(t.keyName(e.up)),this.lblSetBrake.setText(t.keyName(e.down)),this.lblSetLeft.setText(t.keyName(e.left)),this.lblSetRight.setText(t.keyName(e.right)),this.lblSetParkingBrake.setText(t.keyName(e.extra2)),this.lblSetTurbo.setText(t.keyName(e.extra1)),this.lblSetHorn.setText(t.keyName(e.extra3))}},Li={w:75,h:150,perRow:19,rest:20,idleEvery:1e4},Ic=(s,t)=>Array.from({length:t-s+1},(e,i)=>s+i),Vu=(s,t)=>Ic(t,s).reverse(),tm={Showing:{ms:50,frames:Ic(0,20)},Hiding:{ms:50,frames:Vu(20,0)},IdlingLevel1:{ms:100,frames:[...Ic(21,32),...Vu(31,21)]},IdlingLevel2:{ms:40,frames:[33,34,35,36,37,36,35,34,33,33,34,35,37,36,36,35,34,33,33,34,35,36,37,36,35,34,33]},IdlingLevel3:{ms:100,frames:[...Ic(38,56),...Vu(55,38)]}},em=["IdlingLevel1","IdlingLevel2","IdlingLevel3"];Ra=class extends Le{draw(t){let e=this.font;t.font=`${e.size}px ${e.name}`,t.fillStyle=this.hovered?"#000000":e.color,t.textBaseline="top";let i=this.y;for(let n of hr(t,this.text,this.w))t.fillText(n,this.x,i),t.fillRect(this.x,i+e.size+1,t.measureText(n).width,1),i+=Math.round(e.size*1.2)}},Hu=class extends Be{constructor(t,e,i){super(t,e,12,12),this.onClick=i}hit(t,e){return t>=this.x-8&&e>=this.y-8&&t<this.x+this.w+8&&e<this.y+this.h+8}draw(t){t.fillStyle="#000000",t.fillRect(this.x+this.w-1,this.y,1,this.h),t.fillRect(this.x,this.y+this.h-1,this.w,1),t.fillStyle="#626092";for(let e=1;e<=8;e++)t.fillRect(this.x+1+e,this.y+1+e,1,1),t.fillRect(this.x+10-e,this.y+1+e,1,1)}pointerUp(t,e){this.hit(t,e)&&this.onClick()}},Na=class s extends ui{static className="TBalloonForm";static current=null;static showFor(t,e){t.sound.playVoice("cmh07_00"),s.current?s.current.open(e):t.showModal(s,{owner:e})}async create(){s.current=this,this.sheet=await this.rt.assets.image("hunny_agent.png"),this.frame=-1,this.owner||this.open(this.args.owner??null)}onClose(){s.current=null,this.rt.canvas.style.cursor=""}open(t){let e=this.rt;this.owner=t,this.hideOnOwnerClose(t),this.layoutBalloon(t?t.constructor.className:"TfrmMainScreen");let i=e.modals.indexOf(this);i>=0&&i!==e.modals.length-1&&(e.modals.splice(i,1),e.modals.push(this)),(this.frame<0||this.animation===tm.Hiding)&&this.play("Showing",()=>this.idleLater(0)),this.invalidate()}hideOnOwnerClose(t){if(!t||t.helpHooked)return;t.helpHooked=!0;let e=t.onClose;t.onClose=()=>{e.call(t);let i=s.current;i&&i.owner===t&&i.hide()}}layoutBalloon(t){let e=this.rt,i=e.data.vfs.parsedIni("agent.ini"),n=t+"BalloonItems";this.components=[],this.focus=null,this.balloonVisible=!0;let r=new Le(6,6,126,43,i.get(t,"Caption")??"Error",{name:jp,size:12,color:"#000000",bold:!0},{wordWrap:!0});this.add(r),this.add(new Hu(132,6,()=>this.hide()));let a=42;for(let o of i.keys(n)){let l=Number(i.get(n,o)),c=new Ra(6,a,138,0,o,{name:jp,size:13,color:"#74061F",bold:!1},{onClick:()=>Fc(e,l)});c.h=nm(e.g,c),this.add(c),a+=c.h+3}this.balloonW=150,this.balloonH=a+30,this.width=this.balloonW,this.height=this.balloonH+6+Li.h}hide(){this.balloonVisible=!1,this.components=[],this.rt.canvas.style.cursor="",this.play("Hiding",()=>this.rt.closeModal(this,0))}play(t,e){let i=tm[t];this.clearTimers(),this.animation=i;let n=0,r=()=>{this.frame=i.frames[n++],this.invalidate(),n<i.frames.length?this.setTimer(i.ms,r):e&&this.setTimer(i.ms,e)};r()}idleLater(t){this.frame=Li.rest,this.animation=null,this.invalidate(),this.setTimer(Li.idleEvery,()=>this.play(em[t],()=>this.idleLater((t+1)%em.length)))}draw(t){if(this.balloonVisible){let e=FS(this.balloonW,this.balloonH);t.beginPath(),e.forEach(([i,n],r)=>r?t.lineTo(i+.5,n+.5):t.moveTo(i+.5,n+.5)),t.fillStyle="#FFFFFF",t.fill(),t.strokeStyle="#000000",t.lineWidth=1,t.stroke()}if(super.draw(t),this.sheet&&this.frame>=0){let e=this.frame%Li.perRow*Li.w,i=Math.floor(this.frame/Li.perRow)*Li.h;t.drawImage(this.sheet,e,i,Li.w,Li.h,0,this.balloonH+6,Li.w,Li.h)}}canvasRect(){let t=this.rt,e=t.canvas,i=e.getBoundingClientRect(),n=i.width/e.width||1,r=this.owner?.btnHelp,a=this.owner?t.toScreenRect(this.owner,r.x,r.y,1,1):{x:i.left,y:i.top,scale:1},o=Math.min(Math.max(a.scale,1)/n,e.width/this.width,e.height/this.height),l=this.width*o,c=this.height*o,h=Math.max(0,Math.min((a.x-i.left)/n+10*(a.scale/n),e.width-l)),d=Math.max(0,Math.min((a.y-i.top)/n+54*(a.scale/n),e.height-c));return{x:h,y:d,w:l,h:c,scale:o}}passesPointer(t,e){let i=this.balloonVisible&&t>=0&&e>=0&&t<this.balloonW&&e<this.balloonH-16;return i||this.hover(null),!i}hover(t){for(let e of this.components)e instanceof Ra&&(e.hovered=e===t);this.rt.canvas.style.cursor=t instanceof Ra?"pointer":"",this.invalidate()}pointerMove(t,e){this.hover(this.topAt(t,e))}below(){let t=this.rt,e=t.modals.indexOf(this);return e<0?null:t.modals[e-1]||t.screen}keyDown(t,e){this.below()?.keyDown(t,e)}keyUp(t){this.below()?.keyUp(t)}},NS="background:none;border:0;padding:0;margin:0;font:inherit;color:#008000;text-decoration:underline;cursor:pointer;text-align:left",US="margin:8px 0 8px 8px;padding:6px 14px;font:inherit",Dc=class extends ui{onShow(){let t=document.createElement("div");t.setAttribute("role","dialog"),t.style.cssText="position:fixed;left:max(5%,env(safe-area-inset-left));right:max(5%,env(safe-area-inset-right));top:max(5%,env(safe-area-inset-top));bottom:max(5%,env(safe-area-inset-bottom));max-width:640px;margin:auto;display:flex;flex-direction:column;background:#fff;color:#000;border:1px solid #000;font:16px/1.4 Arial,Helvetica,sans-serif",this.titleBar=document.createElement("div"),this.titleBar.style.cssText="padding:10px 14px;font-weight:bold;border-bottom:1px solid #000",this.body=document.createElement("div"),this.body.style.cssText="flex:1;overflow-y:auto;padding:0 14px;touch-action:pan-y";let e=document.createElement("div");e.style.cssText="display:flex;justify-content:flex-end;padding:0 14px";let i=(n,r)=>{let a=document.createElement("button");return a.textContent=n,a.style.cssText=US,a.addEventListener("click",r),e.appendChild(a),a};i("Index",()=>this.go(this.indexTopic())),this.btnBack=i(Dt.text.back,()=>this.back()),i(Dt.text.close,()=>this.close()),t.append(this.titleBar,this.body,e),this.rt.overlay.appendChild(t),this.panel=t,this.history=[],this.show(this.args.topic)}onClose(){this.panel.remove()}close(){this.rt.closeModal(this,2)}go(t){this.history.push(this.topic),this.show(t)}back(){this.history.length&&this.show(this.history.pop())}show(t){this.topic=t,this.selected=null,this.titleBar.textContent=t.title,this.body.replaceChildren(...t.paragraphs.map(e=>this.paragraph(e))),this.body.scrollTop=0,this.btnBack.disabled=!this.history.length}paragraph(t){let e=document.createElement("p");e.style.cssText="white-space:pre-wrap;tab-size:72px";for(let i of typeof t=="string"?[{t}]:t)if(i.to!==void 0){let n=document.createElement("button");n.textContent=i.t,n.style.cssText=NS,n.addEventListener("click",()=>this.go(this.args.help.topics[i.to])),e.appendChild(n)}else i.b?e.appendChild(document.createElement("b")).textContent=i.t:e.append(i.t);return e}indexTopic(){let{topics:t,keywords:e}=this.args.help;return{title:"Index",paragraphs:e.map(([n,r])=>r.length===1?[{t:n,to:r[0]}]:[{t:n+": "},...r.flatMap((a,o)=>[...o?[{t:", "}]:[],{t:t[a].title,to:a}])])}}select(t){let e=[...this.panel.querySelectorAll("button")].filter(n=>!n.disabled),i=e.indexOf(this.selected);this.selected=e[i<0?t>0?0:e.length-1:(i+t+e.length)%e.length],this.selected.style.outline="2px dotted #000",this.selected.focus();for(let n of e)n!==this.selected&&(n.style.outline="")}keyDown(t,e){let i=this.body.clientHeight;t==="Escape"?this.close():t==="Enter"?this.selected?this.selected.click():this.close():t==="Tab"?this.select(e?-1:1):t==="ArrowDown"?this.body.scrollTop+=40:t==="ArrowUp"?this.body.scrollTop-=40:t==="PageDown"?this.body.scrollTop+=i:t==="PageUp"&&(this.body.scrollTop-=i)}},im=null;Ua=class extends ui{static className="TfrmException2";static modal=!0;onShow(){let t=this.args.error,e=String(t?.stack||t?.message||t||""),i=document.createElement("div");i.setAttribute("role","alertdialog"),i.style.cssText="position:fixed;left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));bottom:max(8px,env(safe-area-inset-bottom));width:fit-content;max-width:436px;height:fit-content;max-height:calc(100% - 16px);margin:auto;overflow:auto;box-sizing:border-box;background:#D4D0C8;color:#000;border:2px outset #fff;font:14px/1.3 Arial,Helvetica,sans-serif";let n=document.createElement("div");n.textContent=this.rt.data.menuString(5),n.style.cssText="padding:3px 6px;font-weight:bold;color:#fff;background:linear-gradient(90deg,#0A246A,#A6CAF0)";let r=document.createElement("div");r.style.cssText="display:flex;gap:9px;padding:8px";let a=document.createElement("img");a.src=this.rt.assets.base+"error_icon.png",a.alt="",a.style.cssText="width:39px;height:41px;flex:none";let o=document.createElement("div");o.style.whiteSpace="pre-wrap";let l=Rc(this.rt,"errormessage",Dt.text.unexpected);o.textContent=l.filter(p=>!p.includes("Davi-Service")).join(`
`),r.append(a,o);let c=(p,x,m)=>{let g=document.createElement("label");g.style.cssText="display:block;padding:5px 8px 5px 56px;text-indent:-20px";let w=document.createElement("input");return w.type="radio",w.name="fout",w.checked=m,w.style.marginRight="6px",g.append(w,Rc(this.rt,p,x)[0]),{label:g,input:w}};this.closeApp=c("close",Dt.text.errClose??Rc(this.rt,"close","%s beenden").join(" "),!0),this.ignore=c("ignore",Dt.text.errIgnore??Rc(this.rt,"ignore","Fehler ignorieren").join(" "),!1);let h=document.createElement("div");h.hidden=!0,h.style.cssText="padding:0 8px 8px 56px";let d=document.createElement("textarea");d.readOnly=!0,d.rows=6,d.value=e,d.style.cssText="width:100%;box-sizing:border-box;font:12px monospace",h.append(Dt.text.errDetails,d);let u=document.createElement("div");u.style.cssText="display:flex;justify-content:space-between;padding:8px 8px 8px 56px;border-top:1px solid #808080;margin-top:8px";let f=document.createElement("button");f.textContent="Details >>",f.addEventListener("click",()=>{h.hidden=!1,f.style.visibility="hidden"}),this.btnOk=document.createElement("button"),this.btnOk.textContent="OK",this.btnOk.style.minWidth="104px",this.btnOk.addEventListener("click",()=>this.btnOkClick()),u.append(f,this.btnOk),i.addEventListener("keydown",p=>{p.stopPropagation(),p.ctrlKey&&p.code==="KeyC"&&!h.hidden&&navigator.clipboard?.writeText(e)}),i.addEventListener("keyup",p=>p.stopPropagation()),i.append(n,r,this.closeApp.label,this.ignore.label,h,u),this.rt.overlay.appendChild(i),this.panel=i,this.btnOk.focus()}onClose(){this.panel.remove()}btnOkClick(){this.modalResult=this.closeApp.input.checked?7:5,this.finishModal()}keyDown(t){t==="Enter"?this.btnOkClick():t==="ArrowUp"||t==="ArrowLeft"?this.closeApp.input.checked=!0:(t==="ArrowDown"||t==="ArrowRight")&&(this.ignore.input.checked=!0)}}});function Yn(s,t,e,i,n,r,a){s.fillStyle=r,s.fillRect(t,e,i-1,1),s.fillRect(t,e,1,n-1),s.fillStyle=a,s.fillRect(t,e+n-1,i,1),s.fillRect(t+i-1,e,1,n)}function $n(s,t,e,i,n){Yn(s,t,e,i,n,yi,bs),Yn(s,t+1,e+1,i-2,n-2,qe,Ss)}function yr(s,t,e,i,n){Yn(s,t,e,i,n,Ss,yi),Yn(s,t+1,e+1,i-2,n-2,bs,qe)}function _r(s,t,e,i,n){s.save(),s.strokeStyle="#000000",s.lineWidth=1,s.setLineDash([1,1]),s.strokeRect(t+.5,e+.5,i-1,n-1),s.restore()}function Di(s,t,e,i,n,r,a="left"){s.font=`${n.bold?"bold ":""}${n.size}px ${Vc}`,s.fillStyle=r,s.textAlign=a,s.textBaseline="middle",s.fillText(t,e,i),s.textAlign="left"}function Yu(s,t){return Math.max(t,Math.ceil(11/s.rt.toScreenRect(s,0,0,1,1).scale))}function ws(s,t,e,i=6){let n=s.parent&&s.parent.rt.touchInput?i:0;return s.visible&&t>=s.x-n&&e>=s.y-n&&t<s.x+s.w+n&&e<s.y+s.h+n}function om(s,t){let e=s.rt.forms[t],i=e.class;s.width=e.props.Width,s.height=e.props.Height;let n=(c,h,d,u,f,p)=>{for(let x of c.children){let m=x.props,g=(m.Left??0)+h,w=(m.Top??0)+d,L=m.Width??0,b=m.Height??0,M=f+(m.TabOrder??0)*p,T=null;x.class==="TButton"?T=new xr(g,w,L,b,{modalResult:m.ModalResult,cancel:m.Cancel,default:m.Default,tabOrder:M}):x.class==="TCheckBox"?T=new Ms(g,w,L,b,{tabOrder:M}):x.class==="TRadioButton"?T=new Zn(g,w,L,b,{group:c.name,tabOrder:M}):x.class==="TLabel"?T=new Le(g,w,L,b,"",{},{wordWrap:m.WordWrap===!0,autoSize:m.AutoSize!==!1}):x.class==="TComboBox"?(T=new Uc(g,w,L,b),T.items=[...String(m["Items.Strings"]??"").matchAll(/'([^']*)'/g)].map(D=>D[1])):x.class==="TGroupBox"?T=new Xu(g,w,L,b):x.class==="TPageControl"&&(T=new qu(g,w,L,b),T.tabOrder=M),T&&(T.name=x.name,u!==null&&(T.page=u),m.OnClick&&!(T instanceof Uc)&&(T.onClick=()=>s[m.OnClick]?.(T)),s[x.name]=T,s.add(T),x.class==="TPageControl"?x.children.forEach((D,S)=>n(D,g+OS,w+BS,S,M+p/100,p/100)):x.children.length&&n(x,g,w,u,M+p/100,p/100))}};n(e,un,kS,null,0,1e4),Uu(s,i);let r=s.rt.data.vfs.parsedIni("menucaps.ini"),a=(c,h)=>r.get("DEFAULT",c)??h,o=c=>Math.round(Number(c)*96/72),l=s.rt.g;for(let c of s.components){if(!c.name)continue;let h=(d,u)=>r.get(i,`${c.name}.${d}`)??u;c instanceof xr||c instanceof Zn?(c.caption=h("Caption",""),c.font.size=o(h("FontSize",a("BtnFontSize",11))),c.font.color=ur(h("FontColor",a(c instanceof xr?"BtnFontColor":"FontColor","0x00000000")))):c instanceof Le&&c.autoSize&&(l.font=`${c.font.size}px ${Vc}`,c.w=Math.ceil(l.measureText(c.text).width),c.h=Math.round(c.font.size*1.2))}s.addCaptionClose()}var Vc,qe,yi,Ss,bs,Kn,un,kS,am,OS,BS,hn,xr,Nc,Ms,Zn,Xu,Uc,qu,kc,Oc,Bc,lm=Zt(()=>{Wn();cn();Vc="Arial, Helvetica, sans-serif",qe=ur("clBtnFace"),yi="#FFFFFF",Ss="#808080",bs="#404040",Kn="#808080",un=4,kS=23,am=18,OS=4,BS=24,hn=22;xr=class extends Te{constructor(t,e,i,n,r={}){super(null,t,e,r),this.w=i,this.h=n,this.font={size:15,color:"#000000"}}hit(t,e){return ws(this,t,e)}draw(t){let{x:e,y:i,w:n,h:r}=this,a=this.parent&&this.parent.focus===this;t.fillStyle=qe,t.fillRect(e,i,n,r),this.pressed?(Yn(t,e,i,n,r,bs,bs),Yn(t,e+1,i+1,n-2,r-2,Ss,Ss)):a?(Yn(t,e,i,n,r,"#000000","#000000"),$n(t,e+1,i+1,n-2,r-2)):$n(t,e,i,n,r);let o=this.pressed?1:0;this.enabled?Di(t,this.caption,e+n/2+o,i+r/2+o,this.font,this.font.color,"center"):(Di(t,this.caption,e+n/2+1,i+r/2+1,this.font,yi,"center"),Di(t,this.caption,e+n/2,i+r/2,this.font,Kn,"center")),a&&_r(t,e+4,i+4,n-8,r-8)}},Nc=class extends xr{draw(t){let{x:e,y:i,w:n,h:r}=this;t.fillStyle=qe,t.fillRect(e,i,n,r),this.pressed?yr(t,e,i,n,r):$n(t,e,i,n,r);let a=this.pressed?1:0;t.strokeStyle="#000000",t.lineWidth=1.5,t.beginPath(),t.moveTo(e+4+a,i+3+a),t.lineTo(e+n-5+a,i+r-4+a),t.moveTo(e+n-5+a,i+3+a),t.lineTo(e+4+a,i+r-4+a),t.stroke()}},Ms=class extends lr{constructor(t,e,i,n,r={}){super(null,t,e,r),this.w=i,this.h=n,this.font={size:16,color:"#000000"}}hit(t,e){return ws(this,t,e)}draw(t){let e=this.x,i=Math.round(this.y+(this.h-13)/2);t.fillStyle=this.enabled&&!this.pressed?yi:qe,t.fillRect(e,i,13,13),yr(t,e,i,13,13),this.checked&&(t.strokeStyle=this.enabled?"#000000":Kn,t.lineWidth=2,t.beginPath(),t.moveTo(e+3,i+6),t.lineTo(e+5.5,i+9),t.lineTo(e+10,i+3.5),t.stroke()),this.caption&&Di(t,this.caption,e+19,this.y+this.h/2,this.font,this.enabled?this.font.color:Kn),this.parent&&this.parent.focus===this&&_r(t,this.x-2,this.y,this.caption?this.w+2:18,this.h)}},Zn=class s extends cr{constructor(t,e,i,n,r={}){super(null,t,e,r),this.w=i,this.h=n,this.font={size:15,color:"#000000"}}hit(t,e){return ws(this,t,e)}keyDown(t){let e=t==="ArrowRight"||t==="ArrowDown"?1:t==="ArrowLeft"||t==="ArrowUp"?-1:0;if(!e)return super.keyDown(t);if(this.parent.rt.lastInputPad)return!1;let i=this.parent.components.filter(r=>r instanceof s&&r.group===this.group&&r.enabled&&r.visible),n=i[i.indexOf(this)+e];return n?(this.parent.setFocus(n),n.click(),!0):!1}draw(t){let e=this.x+6.5,i=this.y+this.h/2;t.fillStyle=this.enabled&&!this.pressed?yi:qe,t.beginPath(),t.arc(e,i,6,0,Math.PI*2),t.fill(),t.lineWidth=1;for(let[n,r,a]of[[5.5,Ss,yi],[4.5,bs,qe]])t.strokeStyle=r,t.beginPath(),t.arc(e,i,n,Math.PI*.75,Math.PI*1.75),t.stroke(),t.strokeStyle=a,t.beginPath(),t.arc(e,i,n,Math.PI*1.75,Math.PI*.75),t.stroke();this.checked&&(t.fillStyle=this.enabled?"#000000":Kn,t.beginPath(),t.arc(e,i,2,0,Math.PI*2),t.fill()),this.caption&&Di(t,this.caption,this.x+19,i,this.font,this.enabled?this.font.color:Kn),this.parent&&this.parent.focus===this&&_r(t,this.x-2,this.y,this.caption?this.w+2:18,this.h)}},Xu=class extends Be{constructor(t,e,i,n){super(t,e,i,n),this.caption=""}hit(){return!1}draw(t){let{x:e,w:i}=this,n=this.y+7,r=this.h-7;t.lineWidth=1,t.strokeStyle=Ss,t.strokeRect(e+.5,n+.5,i-2,r-2),t.strokeStyle=yi,t.strokeRect(e+1.5,n+1.5,i-2,r-2);let a={size:Yu(this.parent,13)};t.font=`${a.size}px ${Vc}`,t.fillStyle=qe,t.fillRect(e+8,this.y,t.measureText(this.caption).width+6,14),Di(t,this.caption,e+11,this.y+7,a,"#000000")}},Uc=class extends Be{constructor(t,e,i,n){super(t,e,i,n),this.enabled=!1,this.text=""}hit(t,e){return ws(this,t,e)}draw(t){let{x:e,y:i,w:n,h:r}=this;t.fillStyle=qe,t.fillRect(e,i,n,r),yr(t,e,i,n,r),Di(t,this.text,e+5,i+r/2,{size:13},Kn);let a=e+n-18;t.fillStyle=qe,t.fillRect(a,i+2,16,r-4),$n(t,a,i+2,16,r-4),t.fillStyle=Kn,t.beginPath(),t.moveTo(a+4,i+r/2-2),t.lineTo(a+12,i+r/2-2),t.lineTo(a+8,i+r/2+2),t.fill()}},qu=class extends Be{constructor(t,e,i,n){super(t,e,i,n),this.captions=[],this.active=0,this.tabStop=!0}rects(){let t=this.parent,e=t.rt.g,i=Yu(t,11);e.font=`${i}px ${Vc}`;let n=this.x+2;return this.captions.map(r=>{let a=Math.ceil(e.measureText(r).width)+14,o={x:n,y:this.y+2,w:a,h:hn-2,size:i};return n+=a,o})}tabAt(t,e){let i=this.parent.rt.touchInput?6:0;return this.rects().findIndex(n=>t>=n.x&&t<n.x+n.w&&e>=n.y-i&&e<n.y+n.h+i)}hit(t,e){return this.tabAt(t,e)>=0}select(t){let e=this.parent;this.active=t;for(let i of e.components)i.page!==void 0&&(i.visible=i.page===t);e.focus&&!e.focus.visible&&e.setFocus(this),this.invalidate()}pointerDown(t,e){let i=this.tabAt(t,e);this.parent.setFocus(this),i>=0&&this.select(i)}keyDown(t){return t==="ArrowLeft"?(this.active>0&&this.select(this.active-1),!0):t==="ArrowRight"?(this.active<this.captions.length-1&&this.select(this.active+1),!0):!1}draw(t){let{x:e,w:i}=this,n=this.y+hn,r=this.h-hn;t.fillStyle=qe,t.fillRect(e,n,i,r),$n(t,e,n,i,r);let a=this.rects();a.forEach((h,d)=>{d!==this.active&&(t.fillStyle=qe,t.fillRect(h.x,h.y,h.w,h.h),Yn(t,h.x,h.y,h.w+1,h.h+1,yi,bs),t.fillStyle=yi,t.fillRect(h.x,n,h.w,1),Di(t,this.captions[d],h.x+h.w/2,h.y+h.h/2+1,{size:h.size},"#000000","center"))});let o=a[this.active];if(!o)return;let l=o.x-2,c=o.w+4;t.fillStyle=qe,t.fillRect(l,this.y,c,hn+2),t.fillStyle=yi,t.fillRect(l,this.y,c-1,1),t.fillRect(l,this.y,1,hn+1),t.fillStyle=bs,t.fillRect(l+c-1,this.y,1,hn+1),t.fillStyle=Ss,t.fillRect(l+c-2,this.y+1,1,hn),Di(t,this.captions[this.active],o.x+o.w/2,this.y+(hn+1)/2,{size:o.size},"#000000","center"),this.parent.focus===this&&_r(t,l+2,this.y+2,c-4,hn-3)}},kc=class extends Be{constructor(t,e,i,n,r={}){super(t,e,i,n),this.tabStop=!0,this.tabOrder=r.tabOrder??1e3,this.onStep=r.onStep,this.text="",this.canDown=!0,this.canUp=!0,this.side=0,this.armed=0}hit(t,e){return ws(this,t,e)}sideAt(t,e){if(!ws(this,t,e))return 0;let i=this.h+8;return t<this.x+i?-1:t>=this.x+this.w-i?1:0}step(t){(t<0?this.canDown:this.canUp)&&this.onStep(t)}pointerDown(t,e){this.parent.setFocus(this),this.side=this.armed=this.sideAt(t,e),this.invalidate()}pointerMove(t,e){if(!this.armed)return;let i=this.sideAt(t,e)===this.armed?this.armed:0;i!==this.side&&(this.side=i,this.invalidate())}pointerUp(t,e){let i=this.armed;this.pointerCancel(),i&&this.sideAt(t,e)===i&&this.step(i)}pointerCancel(){this.side=0,this.armed=0,this.invalidate()}keyDown(t){if(t==="ArrowLeft")this.step(-1);else if(t==="ArrowRight")this.step(1);else return!1;return!0}draw(t){let{x:e,y:i,w:n,h:r}=this,a=r+8;t.fillStyle=yi,t.fillRect(e+a,i,n-2*a,r),yr(t,e+a,i,n-2*a,r),Di(t,this.text,e+n/2,i+r/2,{size:15},"#000000","center");for(let[o,l,c]of[[-1,e,this.canDown],[1,e+n-a,this.canUp]]){t.fillStyle=qe,t.fillRect(l,i,a,r),this.side===o?yr(t,l,i,a,r):$n(t,l,i,a,r),t.fillStyle=c?"#000000":Kn;let h=l+a/2+(this.side===o?1:0),d=i+r/2+(this.side===o?1:0);t.beginPath(),t.moveTo(h-3*o,d-6),t.lineTo(h+4*o,d),t.lineTo(h-3*o,d+6),t.fill()}this.parent.focus===this&&_r(t,e+a+3,i+3,n-2*a-6,r-6)}},Oc=class extends Be{constructor(t,e,i,n,r={}){super(t,e,i,n),this.tabStop=!0,this.tabOrder=r.tabOrder??1e3,this.min=r.min??0,this.max=r.max??100,this.step=r.step??1,this.keyStep=r.keyStep??this.step,this.onChange=r.onChange,this.value=this.min,this.drag=!1}hit(t,e){return ws(this,t,e)}thumbX(){return this.x+6+(this.value-this.min)/(this.max-this.min)*(this.w-12)}setValue(t,e=!0){let i=Math.max(this.min,Math.min(this.max,t));i!==this.value&&(this.value=i,this.invalidate(),e&&this.onChange(i))}fromX(t){let e=Math.max(0,Math.min(1,(t-this.x-6)/(this.w-12)));this.setValue(this.min+Math.round(e*(this.max-this.min)/this.step)*this.step)}pointerDown(t){this.parent.setFocus(this),this.drag=!0,this.fromX(t)}pointerMove(t){this.drag&&this.fromX(t)}pointerUp(){this.drag=!1}pointerCancel(){this.drag=!1}keyDown(t){let e=this.keyStep;if(t==="ArrowLeft")this.setValue((Math.ceil(this.value/e)-1)*e);else if(t==="ArrowRight")this.setValue((Math.floor(this.value/e)+1)*e);else if(t==="Home")this.setValue(this.min);else if(t==="End")this.setValue(this.max);else return!1;return!0}draw(t){let{x:e,y:i,w:n,h:r}=this,a=i+r/2;t.fillStyle=yi,t.fillRect(e+6,a-2,n-12,4),yr(t,e+6,a-2,n-12,4);let o=this.thumbX();t.fillStyle=qe,t.fillRect(o-6,i+2,12,r-4),$n(t,o-6,i+2,12,r-4),this.parent.focus===this&&_r(t,e,i,n,r)}},Bc=class extends ui{static modal=!0;addCaptionClose(){this.add(new Nc(this.width-un-18,6,16,14,{modalResult:2,tabStop:!1}))}focusables(t=!1){return super.focusables(t).filter(e=>!(e instanceof Nc))}draw(t){let e=this.width,i=this.height;t.fillStyle=qe,t.fillRect(0,0,e,i),$n(t,0,0,e,i);let n=t.createLinearGradient(un,0,e-un,0);n.addColorStop(0,"#0A246A"),n.addColorStop(1,"#A6CAF0"),t.fillStyle=n,t.fillRect(un,un,e-2*un,am),Di(t,this.title??"",un+4,un+am/2+1,{size:Yu(this,11),bold:!0},"#FFFFFF"),super.draw(t)}}});function fm(s){return Object.fromEntries(GS.map(t=>[t,s.get(t)]))}function pm(s,t){for(let e of Object.keys(t))s.get(e)!==t[e]&&s.set(e,t[e])}function HS(s){let t=s.sound.getContext();if(!t)return;let e=t.createOscillator(),i=t.createGain();i.gain.value=s.sound.volumes.fx,e.frequency.value=880,e.connect(i),i.connect(s.sound.output()),e.start(),e.stop(t.currentTime+.12)}function XS(s){let t=0;for(let e=0;e<6;e++)for(let i=e+1;i<7;i++)if(s[i]===s[e]){t=s[e];break}return t}function qS(s){let t=s.runner?.renderer;if(t)return{size:t.maxTextureSize,samples:t.maxSamples};if(!Ku){let e=document.createElement("canvas").getContext("webgl2");Ku=e?{size:e.getParameter(e.MAX_TEXTURE_SIZE),samples:e.getParameter(e.MAX_SAMPLES)}:{size:1/0,samples:0},e?.getExtension("WEBGL_lose_context")?.loseContext()}return Ku}function YS(s,t,e){let i=window.devicePixelRatio||1,n=Math.max(1,Math.round(window.innerWidth*i)),r=Math.max(1,Math.round(window.innerHeight*i)),a=r;r>n*1.15&&(a=fs(s)?Math.min(Math.round(r*.62),Math.round(n*1.2)):Math.min(r,Math.round(n*1.5)));let o=xp(e),l={maxSamples:t.samples,budget:oc(),indexed:!!o};return s.renderSize(n/i,a/i,i,t.size,o&&lc(o.width,o.height,n/a),l)}var cm,zc,hm,VS,zS,GS,Gc,um,WS,dm,Sa,Qu,ka,Oa,Ba,Va,Ku,$u,Zu,Ju,ju,KS,$S,ZS,JS,za,mm=Zt(()=>{Wn();cn();lm();Tu();ps();Iu();dr();xe();cm={size:16,color:"#000000",bold:!1},zc={size:13,color:"#000000",bold:!1},hm="#63614B",VS=7,zS=93,GS=["resolution","renderScale","msaa","volume","showFps","fullscreen","touch","deadzone","showCog"];Gc=s=>![0,1,2,5].includes(s);um=St("Laag kan alleen als 3D kaart uit staat.","Niedrig geht nur, wenn 3D karte aus ist."),WS=St("Dit kan alleen als 3D kaart aan staat: kies dat bij Opties.","Das geht nur, wenn 3D karte an ist: w\xE4hlen Sie das unter Optionen."),dm=St("In de browser bepaalt 3D-resolutie hoe groot het beeld is: kies Geavanceerd en dan het tabblad Browser. Daarom is Hoog hier niet beschikbaar.","Im Browser bestimmt die 3D-Aufl\xF6sung, wie gro\xDF das Bild ist: w\xE4hlen Sie Erweitert und dann die Registerkarte Browser. Deshalb ist Hoch hier nicht verf\xFCgbar."),Sa=class extends Se{static className="TfrmOptions";static dfm="TFRMOPTIONS";async create(){await super.create();let t=this.rt;this.remove(this.imgPanel1),this.remove(this.imgPanel2),this.btnControls.x=VS+53,this.btnControls.y=zS+258,this.btnOk1.modalResult=0,this.btnControls.def.onState=null,this.btnVideoAdvanced.def.onState=null;for(let e of[this.optKeyboard,this.optJoyPad,this.optJoystick,this.optWheel])e.group="control";for(let e of[this.optVideoLow,this.optVideoMedium,this.optVideoHigh])e.group="video";[this.btnOk1,this.btnHelp,this.btnClose,this.btnControls,this.optKeyboard,this.optJoyPad,this.optJoystick,this.optWheel,this.chkStartInfoOn,this.btnVideoAdvanced,this.sldrMusic,this.sldrSound,this.sldrVoice,this.chkVideo3d,this.optVideoLow,this.optVideoMedium,this.optVideoHigh,this.btnCancel].forEach((e,i)=>{e.tabOrder=i}),this.images={};for(let e of["opt_keyb.bmp","opt_gpad.bmp","opt_joys.bmp","opt_whee.bmp","opt_lowr.bmp","opt_midr.bmp","opt_higr.bmp"])this.images[e]=await t.assets.image(e);this.imgSound.setImage(await t.assets.image("opt_soun.bmp")),this.imgVideo3d.setImage(await t.assets.image("opt_3dfx.tga")),this.optVideoHigh.state=()=>this.optVideoHigh.checked?1:4,this.savedPort=fm(t.data.app.settings),this.temp=t.data.player.settings.clone(),this.copySettingsToControls()}onShow(){super.onShow();let t=this.rt.data.player.settings;this.savedFx=t.fxVolume,this.savedVoices=t.voicesVolume,this.savedMusic=t.musicVolume}onClose(){this.modalResult!==1&&pm(this.rt.data.app.settings,this.savedPort)}closeWith(t){this.modalResult=t,this.finishModal()}copySettingsToControls(){let t=this.temp,e=t.resolution;this.chkVideo3d.checked=Gc(e),this.optVideoLow.setChecked(e===0||e===6),this.optVideoMedium.setChecked(e===1||e===3),this.optVideoHigh.setChecked(e===4||this.isCustomResolution()),this.showVideoChoice(),this.enableVideoChoices(),this.chkStartInfoOn.checked=t.startInfoOn,this.sldrMusic.setPosition(t.musicVolume),t.musicOn||this.sldrMusic.setPosition(0),this.sldrSound.setPosition(t.fxVolume),t.fxOn||this.sldrSound.setPosition(0),this.sldrVoice.setPosition(t.voicesVolume),[this.optKeyboard,this.optJoystick,this.optJoyPad,this.optWheel][t.controls.controlType].click()}copyControlsToSettings(){let t=this.temp;this.isCustomResolution()||(this.optVideoLow.checked?t.resolution=this.chkVideo3d.checked?6:0:this.optVideoMedium.checked?t.resolution=this.chkVideo3d.checked?3:1:this.optVideoHigh.checked&&(t.resolution=4)),t.startInfoOn=this.chkStartInfoOn.checked,t.musicVolume=this.sldrMusic.position,t.musicOn=this.sldrMusic.position>0,t.fxVolume=this.sldrSound.position,t.fxOn=this.sldrSound.position>0,t.voicesVolume=this.sldrVoice.position,this.optKeyboard.checked?t.controls.controlType=0:this.optJoyPad.checked?t.controls.controlType=2:this.optJoystick.checked?t.controls.controlType=1:this.optWheel.checked&&(t.controls.controlType=3)}isCustomResolution(){return![0,6,1,3,4].includes(this.temp.resolution)}showVideoChoice(){this.optVideoLow.checked?this.imgVideo.setImage(this.images["opt_lowr.bmp"]):this.optVideoMedium.checked?this.imgVideo.setImage(this.images["opt_midr.bmp"]):this.optVideoHigh.checked&&this.imgVideo.setImage(this.images["opt_higr.bmp"]),this.imgVideo3d.visible=this.chkVideo3d.checked}chkVideo3dClick(){this.enableVideoChoices(),this.showVideoChoice();let{optVideoLow:t,optVideoHigh:e}=this;(!t.enabled&&t.checked||!e.enabled&&e.checked)&&this.optVideoMedium.click()}enableVideoChoices(){this.optVideoLow.enabled=!this.chkVideo3d.checked,this.optVideoHigh.enabled=!1}btnOkClick(){let t=this.rt.data;this.copyControlsToSettings(),t.player.settings.assign(this.temp),t.saveProgress(),t.vfs.iniSet("raser.ini","PROGRAM","RESOLUTION",String(this.temp.resolution)),this.closeWith(1)}btnCancelClick(){let t=this.rt.data,e=t.player.settings;t.previewMusicVolume(this.savedMusic),e.musicVolume=this.savedMusic,e.voicesVolume=this.savedVoices,e.fxVolume=this.savedFx,t.applySoundSettings({music:!1}),this.closeWith(2)}optKeyboardClick(){this.imgControl.setImage(this.images["opt_keyb.bmp"]),this.btnControls.enabled=!0}optJoypadClick(){this.imgControl.setImage(this.images["opt_gpad.bmp"]),this.btnControls.enabled=!1}optJoystickClick(){this.imgControl.setImage(this.images["opt_joys.bmp"]),this.btnControls.enabled=!0}optWheelClick(){this.imgControl.setImage(this.images["opt_whee.bmp"]),this.btnControls.enabled=!0}lblKeyboardClick(){this.optKeyboard.click()}lblJoypadClick(){this.optJoyPad.click()}lblJoystickClick(){this.optJoystick.click()}lblWheelClick(){this.optWheel.click()}lblClickAreaClick(){this.chkStartInfoOn.click()}btnControlsClick(){let t=this.temp.controls;this.optKeyboard.checked?this.rt.showModal(ka,{controls:t}):this.optJoystick.checked?this.rt.showModal(Va,{controls:t}):this.optWheel.checked&&this.rt.showModal(Ba,{controls:t})}optVideoLowClick(){this.imgVideo.setImage(this.images["opt_lowr.bmp"])}optVideoMediumClick(){this.imgVideo.setImage(this.images["opt_midr.bmp"])}optVideoHighClick(){this.imgVideo.setImage(this.images["opt_higr.bmp"])}lblVideo3dClick(){this.chkVideo3d.click()}lblVideoLowClick(){this.optVideoLow.enabled?this.optVideoLow.click():this.rt.data.notApplicable(um)}lblVideoMediumClick(){this.optVideoMedium.enabled&&this.optVideoMedium.click()}lblVideoHighClick(){this.optVideoHigh.enabled?this.optVideoHigh.click():this.rt.data.notApplicable(dm)}onBackgroundClick(t,e){!this.optVideoLow.enabled&&this.optVideoLow.hit(t,e)?this.rt.data.notApplicable(um):this.optVideoHigh.hit(t,e)&&this.rt.data.notApplicable(dm)}async btnVideoAdvancedClick(){this.copyControlsToSettings(),await this.rt.showModal(za,{settings:this.temp})===1&&this.copySettingsToControls()}sldrMusicChange(t,e){let i=this.rt.data;i.previewMusicVolume(e),i.player.settings.musicVolume=e,this.temp.musicVolume=e}sldrSoundChange(t,e){let i=this.rt.data;this.rt.sound.playFx("trin"),i.player.settings.fxVolume=e,this.temp.fxVolume=e,i.applySoundSettings({music:!1})}sldrVoiceChange(t,e){let i=this.rt.data;this.rt.sound.playFx("trin"),i.player.settings.voicesVolume=e,this.temp.voicesVolume=e,i.applySoundSettings({music:!1})}},Qu=class extends Be{constructor(){super(0,0,17,19),this.visible=!1,this.caretOn=!0}draw(t){t.fillStyle="#D2CFA2",t.fillRect(this.x,this.y,this.w,this.h),this.caretOn&&(t.fillStyle="#000000",t.fillRect(this.x+1,this.y+2,1,this.h-4))}};ka=class extends Se{static className="TfrmKeySettings";static dfm="TFRMKEYSETTINGS";async create(){await super.create(),this.controls=this.args.controls??this.rt.data.player.settings.controls,this.btnOk1.modalResult=0,this.btnDefaults.def.onState=null,this.btnGas.def.onState=null,this.caps=[["up",this.btnGas],["down",this.btnBreak],["left",this.btnLeft],["right",this.btnRight],["extra1",this.btnTurbo],["extra2",this.btnParkingBrake],["extra3",this.btnHorn]];for(let[,t]of this.caps)t.captionFont={size:11,color:"#000000",bold:!1};this.remove(this.txtKey),this.txtKey=this.add(new Qu),this.capturing=!1,this.current=null,this.keyPreview=t=>this.formKeyDown(t),this.holdBrowserKeys=t=>t.preventDefault()}onShow(){super.onShow(),this.copyControlsToCaps()}onClose(){window.removeEventListener("keydown",this.holdBrowserKeys,!0)}copyControlsToCaps(){for(let[t,e]of this.caps)this.setCap(e,this.controls[t])}setCap(t,e){t.tag=e,t.caption=this.rt.data.keyName(e),t.invalidate()}btnClick(t){this.current=t,this.setCapturing(!0)}setCapturing(t){this.capturing=t;let e=this.current,i=this.txtKey;t?(i.x=e.x+Math.trunc((e.w-i.w)/2),i.y=e.y+Math.trunc((e.h-i.h)/2),i.visible=!0,this.bringToFront(i),this.setFocus(i),e.caption="",e.enabled=!1,this.caretTimer=this.setTimer(500,()=>{i.caretOn=!i.caretOn,this.invalidate()},!0),window.addEventListener("keydown",this.holdBrowserKeys,!0)):(e.enabled=!0,this.setFocus(e),this.current=null,i.visible=!1,this.clearTimer(this.caretTimer),window.removeEventListener("keydown",this.holdBrowserKeys,!0)),this.invalidate()}formKeyDown(t){if(!this.capturing)return!1;let e=da(t);return this.rt.data.isControlKey(e)?this.setCap(this.current,e):HS(this.rt),this.setCapturing(!1),!0}pointerDown(t,e){this.capturing&&this.setCapturing(!1),super.pointerDown(t,e)}btnOkClick(){let t=XS(this.caps.map(([,e])=>e.tag));if(t===0){for(let[e,i]of this.caps)this.controls[e]=i.tag;this.modalResult=1,this.finishModal()}else this.rt.showModal(Da,{key:this.rt.data.keyName(t)})}btnDefaultsClick(){this.controls.assign(this.rt.data.static.defaultSettings.controls),this.copyControlsToCaps()}},Oa=class extends Se{static className="TfrmSliderSettings";static dfm="TFRMSLIDERSETTINGS";static childDfm=null;static setting="joySensitivity";static padNote="";backgroundName(){return this.constructor.childDfm?super.backgroundName():"joystick.tga"}async create(){await super.create(),this.controls=this.args.controls??this.rt.data.player.settings.controls,this.constructor.childDfm&&await Hn(this,this.constructor.childDfm),this.add(new Le(56,142,170,36,this.constructor.padNote,{size:13},{wordWrap:!0}))}onShow(){super.onShow(),this.sldrSensitivity.setPosition(this.controls[this.constructor.setting])}onClose(){this.modalResult===1&&(this.controls[this.constructor.setting]=this.sldrSensitivity.position)}},Ba=class extends Oa{static className="TfrmWheelSettings";static childDfm="TFRMWHEELSETTINGS";static setting="wheelSensitivity";static padNote=St("In de browser werkt een gamepad als stuur.","Im Browser funktioniert ein Gamepad als Lenkrad.")},Va=class extends Oa{static className="TfrmJoyStickSettings";static childDfm="TFRMJOYSTICKSETTINGS";static setting="joySensitivity";static padNote=St("In de browser werkt een gamepad als joystick.","Im Browser funktioniert ein Gamepad als Joystick.");async create(){await super.create(),this.sldrSensitivity.tabOrder=2}},Ku=null;$u=St("De browser wacht zelf op de verversing van het beeldscherm. Daarom kun je dit hier niet instellen.","Der Browser wartet selbst auf den Bildaufbau des Monitors. Deshalb k\xF6nnen Sie das hier nicht einstellen."),Zu=St("De browser bepaalt zelf waar het rendergeheugen staat. Daarom kun je dit hier niet instellen.","Der Browser bestimmt selbst, wo der Render-Speicher liegt. Deshalb k\xF6nnen Sie das hier nicht einstellen."),Ju=St("De browser kiest zelf de videokaart. Daarom kun je dit hier niet instellen.","Der Browser w\xE4hlt die Grafikkarte selbst. Deshalb k\xF6nnen Sie das hier nicht einstellen."),ju=St("Hoe groot de browser het beeld tekent, stel je in bij 3D-resolutie op het tabblad Browser.","Wie gro\xDF der Browser das Bild zeichnet, stellen Sie bei 3D-Aufl\xF6sung auf der Registerkarte Browser ein."),KS=St("Deze browser kan het spel niet op het volledige scherm tonen.","Dieser Browser kann das Spiel nicht im Vollbild zeigen."),$S=[["auto","Automatisch"],["on",St("Aan","An")],["off",St("Uit","Aus")]],ZS="640 x 480",JS={title:St("Weergave: browser","Anzeige: Browser"),paragraphs:[St("Deze instellingen horen bij de browser, niet bij het originele spel. Ze gaan meteen in en gelden voor alle spelers op dit apparaat. Annuleren zet ze terug.","Diese Einstellungen geh\xF6ren zum Browser, nicht zum Originalspiel. Sie gelten sofort und f\xFCr alle Spieler auf diesem Ger\xE4t. Abbrechen setzt sie zur\xFCck."),[{t:St("3D-resolutie","3D-Aufl\xF6sung"),b:1},{t:St(" is de hoogte in pixels waarop het 3D-beeld wordt getekend. Automatisch volgt de grootte van het scherm, en zonder 3D kaart de resolutie van het spel. "," ist die H\xF6he in Pixeln, in der das 3D-Bild gezeichnet wird. Automatisch folgt der Gr\xF6\xDFe des Bildschirms, ohne 3D karte der Aufl\xF6sung des Spiels. ")},{t:St("Renderschaal","Renderskalierung"),b:1},{t:St(" vergroot of verkleint dat beeld, in de breedte en in de hoogte. De menu's en het dashboard veranderen daardoor niet. Dat gaat van 0,25\xD7 tot 5\xD7 in stappen van 0,25\xD7. Boven 1\xD7 wordt het beeld scherper teruggeschaald naar het scherm. Daaronder zie je hoeveel pixels dat wordt. De GPU-limiet is het grootste beeld dat de videokaart aankan."," vergr\xF6\xDFert oder verkleinert dieses Bild in Breite und H\xF6he. Men\xFCs und Armaturenbrett \xE4ndern sich dadurch nicht. Das geht von 0,25\xD7 bis 5\xD7 in Schritten von 0,25\xD7. \xDCber 1\xD7 wird das Bild sch\xE4rfer auf den Bildschirm verkleinert. Darunter sehen Sie, wie viele Pixel das ergibt. Das GPU-Limit ist das gr\xF6\xDFte Bild, das die Grafikkarte schafft.")}],[{t:"MSAA",b:1},{t:St(" maakt schuine randen in het 3D-beeld gladder: uit, 2\xD7, 4\xD7 of 8\xD7. Meer kost meer van de videokaart. Wat niet past, bij een grote schaal of in de 8-bit modi, staat eronder met wat het spel dan gebruikt."," gl\xE4ttet schr\xE4ge Kanten im 3D-Bild: aus, 2\xD7, 4\xD7 oder 8\xD7. Mehr kostet mehr Grafikleistung. Was nicht passt, bei gro\xDFer Skalierung oder in den 8-Bit-Modi, steht darunter mit dem, was das Spiel dann verwendet.")}],[{t:St("Volume","Lautst\xE4rke"),b:1},{t:St(" regelt al het geluid van het spel, bovenop de schuifbalken in het Opties-menu."," regelt den gesamten Ton des Spiels, zus\xE4tzlich zu den Schiebereglern im Men\xFC Optionen.")}],[{t:St("Beeldjes per seconde tonen","Bilder pro Sekunde zeigen"),b:1},{t:St(" laat tijdens de race zien hoe vloeiend het spel loopt."," zeigt w\xE4hrend des Rennens, wie fl\xFCssig das Spiel l\xE4uft.")}],[{t:St("Tandwiel tonen","Zahnrad zeigen"),b:1},{t:St(" toont de knop voor deze instellingen in de race. F9 verbergt of toont hem ook. In een pauze of bij de vraag om te stoppen staat hij er altijd, en met een gamepad opent Y daar de instellingen."," zeigt im Rennen die Taste f\xFCr diese Einstellungen. F9 blendet sie auch aus oder ein. In einer Pause oder bei der Frage zum Beenden ist sie immer da, und mit einem Gamepad \xF6ffnet Y dort die Einstellungen.")}],[{t:St("Volledig scherm","Vollbild"),b:1},{t:St(" vult het hele scherm, zoals het origineel. Sommige browsers kunnen dit niet."," f\xFCllt den ganzen Bildschirm, wie das Original. Manche Browser k\xF6nnen das nicht.")}],[{t:St("Aanraakbediening","Touch-Steuerung"),b:1},{t:St(" toont het stuur en de knoppen in de race. Automatisch doet dat alleen op een aanraakscherm."," zeigt Lenkrad und Tasten im Rennen. Automatisch tut das nur auf einem Touchscreen.")}],[{t:St("Deadzone gamepad","Totzone Gamepad"),b:1},{t:St(" is hoe ver je de stick moet bewegen voordat de auto stuurt."," ist, wie weit Sie den Stick bewegen m\xFCssen, bevor das Auto lenkt.")}],[{t:St("Taal","Sprache"),b:1},{t:St(" kiest tussen A2 Racer 4 in het Nederlands en Autobahn Raser III, de Duitse uitgave. Elke versie heeft haar eigen spelers en instellingen."," w\xE4hlt zwischen Autobahn Raser III auf Deutsch und A2 Racer 4, der niederl\xE4ndischen Ausgabe. Jede Version hat ihre eigenen Spieler und Einstellungen.")}]]},za=class extends Bc{static className="TfrmDisplaySettings";static dfm="TFRMDISPLAYSETTINGS";async create(){let t=this.rt.data;this.settings=this.args.settings??t.player.settings,this.port=t.app.settings,this.savedPort=fm(this.port),om(this,this.constructor.dfm),this.title=t.menuString(1),this.PageControl.captions=[t.menuString(22),t.menuString(23),"Browser"],this.grpTexture.caption=t.menuString(3),this.greyOut(),this.addBrowserPage(),this.copySettingsToControls(),this.refreshPortRows(),this.PageControl.select(0),this.onPortChange=()=>this.refreshPortRows()}onShow(){this.setFocus(this.btnOk),window.addEventListener("resize",this.onPortChange),this.port.listeners.add(this.onPortChange)}onClose(){window.removeEventListener("resize",this.onPortChange),this.port.listeners.delete(this.onPortChange),this.modalResult!==1&&pm(this.port,this.savedPort)}greyOut(){let t=this.rt.data;this.greyed=[[this.cboDriver,Ju],[this.cboResolution,ju],[this.btnRenderToVideoMemory,Zu],[this.btnWaitVbl,$u]];for(let[i]of this.greyed)i.enabled=!1;let e=[[this.lblDriver,Ju],[this.lblDriverExplanation,Ju],[this.lblResolution,ju],[this.lblResolutionExplanation,ju],[this.lblRenderToVideoMemory,Zu],[this.lblRenderToVideoMemoryExplanation,Zu],[this.lblWaitVbl,$u],[this.lblWaitVblExplanation,$u]];for(let[i,n]of e)i.font.color=hm,i.onClick=()=>t.notApplicable(n);for(let i of[0,1]){let n=new Le(this.PageControl.x,this.btnOk.y-6,290,34,St("Grijs geldt niet in de browser. Klik erop voor uitleg.","Grau gilt nicht im Browser. Klicken Sie darauf f\xFCr eine Erkl\xE4rung."),{...zc,color:hm},{layout:"center",wordWrap:!0});n.page=i,this.add(n)}}onBackgroundClick(t,e){for(let[i,n]of this.greyed)i.visible&&i.hit(t,e)&&this.rt.data.notApplicable(n);for(let i of this.only3d)i.visible&&i.hit(t,e)&&this.rt.data.notApplicable(WS);this.chkFullscreen.visible&&!this.chkFullscreen.enabled&&this.chkFullscreen.hit(t,e)&&this.rt.data.notApplicable(KS)}addBrowserPage(){let e=this.PageControl.x+4+21,i=this.PageControl.y+24,n=this.PageControl.x+4+175,r=270,a=this.PageControl.tabOrder+100,o=d=>(d.page=2,d.tabOrder=a,a+=100,this.add(d)),l=(d,u,f,p=cm)=>{let x=new Le(e,i+d,420,u,f,p,{layout:"center",wordWrap:!0});return x.page=2,this.add(x)},c=(d,u,f)=>{l(d,30,u);let p=o(new Oc(n,i+d,r-56,30,f)),x=new Le(n+r-52,i+d,52,30,"",cm,{layout:"center",align:"right"});return x.page=2,this.add(x),{control:p,value:x}};l(12,30,St("3D-resolutie","3D-Aufl\xF6sung")),this.rowResolution=o(new kc(n,i+12,r,30,{onStep:d=>this.stepResolution(d)})),this.rowScale=c(46,St("Renderschaal","Renderskalierung"),{min:la,max:ca,step:ds,keyStep:ds,onChange:d=>this.port.set("renderScale",d)}),l(80,30,"MSAA");let h=n;this.msaaChoices=Cu.map(([d,u])=>{let f=o(new Zn(h,i+80,66,30,{group:"msaa",onClick:()=>this.port.set("msaa",Number(d))}));return f.caption=u,f.value=Number(d),h+=66,f}),this.lblEffective=l(112,22,"",zc),this.lblLimit=l(132,34,"",zc),this.rowVolume=c(168,St("Volume","Lautst\xE4rke"),{min:0,max:100,keyStep:5,onChange:d=>this.port.set("volume",d)}),this.chkFps=o(new Ms(e,i+202,r+100,26,{onClick:()=>this.port.set("showFps",this.chkFps.checked)})),this.chkFps.caption=St("Beeldjes per seconde tonen","Bilder pro Sekunde zeigen"),this.chkFullscreen=o(new Ms(e,i+230,r+100,26,{onClick:()=>this.port.set("fullscreen",this.chkFullscreen.checked)})),this.chkFullscreen.caption=St("Volledig scherm","Vollbild"),this.chkFullscreen.enabled=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),this.chkCog=o(new Ms(e,i+258,r+100,26,{onClick:()=>this.port.set("showCog",this.chkCog.checked)})),this.chkCog.caption=St("Tandwiel tonen in de race (F9)","Zahnrad im Rennen zeigen (F9)"),l(292,30,St("Aanraakbediening","Touch-Steuerung")),h=n,this.touchChoices=$S.map(([d,u])=>{let f=u.length>3?122:62,p=o(new Zn(h,i+292,f,30,{group:"touch",onClick:()=>this.port.set("touch",d)}));return p.caption=u,p.value=d,h+=f,p}),this.rowDeadzone=c(328,St("Deadzone gamepad","Totzone Gamepad"),{min:0,max:50,keyStep:2,onChange:d=>this.port.set("deadzone",d/100)}),l(364,30,St("Taal \xB7 Sprache","Sprache \xB7 Taal")),h=n,this.editionChoices=Object.values(mn).map(d=>{let u=o(new Zn(h,i+364,122,30,{group:"edition",onClick:()=>d.id!==Dt.id&&Ad(d.id)}));return u.caption=d.language,u.value=d.id,h+=122,u}),l(404,36,St("Deze instellingen horen bij de browser, niet bij een speler. Ze gaan meteen in en Annuleren zet ze terug.","Diese Einstellungen geh\xF6ren zum Browser, nicht zu einem Spieler. Sie gelten sofort, Abbrechen setzt sie zur\xFCck."),zc)}resolutionIndex(){return Math.max(0,or.findIndex(([t])=>t===String(this.port.get("resolution"))))}stepResolution(t){this.port.set("resolution",or[this.resolutionIndex()+t][0])}refreshPortRows(){let t=this.port,e=this.resolutionIndex(),i=this.rowResolution;i.text=or[e][1],i.canDown=e>0,i.canUp=e<or.length-1,this.rowScale.control.setValue(t.get("renderScale"),!1),this.rowScale.value.setText(er(t.get("renderScale")));for(let l of this.msaaChoices)l.setChecked(l.value===t.get("msaa"));this.chkCog.checked=t.get("showCog"),this.rowVolume.control.setValue(t.get("volume"),!1),this.rowVolume.value.setText(t.get("volume")+"%"),this.chkFps.checked=t.get("showFps"),this.chkFullscreen.checked=this.chkFullscreen.enabled&&t.get("fullscreen");for(let l of this.touchChoices)l.setChecked(l.value===t.get("touch"));for(let l of this.editionChoices)l.setChecked(l.value===Dt.id);let n=Math.round(t.get("deadzone")*100);this.rowDeadzone.control.setValue(n,!1),this.rowDeadzone.value.setText(n+"%");let r=qS(this.rt.data.app),[a,...o]=Ru(YS(t,r,this.settings.resolution),r.size);this.lblEffective.setText(a),this.lblLimit.setText(o.join(" ")),this.invalidate()}btnHelpStdClick(){let t=this.PageControl.active;return t===2?Wu(this.rt,JS):Fc(this.rt,t===0?15:14)}lblBrightnessLightClick(){this.btnBrightnessLight.enabled&&this.btnBrightnessLight.click()}lblBrightnessDarkClick(){this.btnBrightnessDark.enabled&&this.btnBrightnessDark.click()}lblMipmappingClick(){Gc(this.settings.resolution)&&this.chkMipMapping.click()}lblBilinearFilteringClick(){this.btnBilinearFiltering.enabled&&this.btnBilinearFiltering.click()}lblAlphaBlendingClick(){this.btnAlphaBlending.enabled&&this.btnAlphaBlending.click()}copySettingsToControls(){let t=this.settings;if(this.chkMipMapping.checked=t.mipmapping,this.optLowDetail.setChecked(t.textureMem===0),this.optMediumDetail.setChecked(t.textureMem===1),this.optHighDetail.setChecked(t.textureMem===2),this.limitTextureDetail(),this.btnBilinearFiltering.checked=t.bilinear,this.btnAlphaBlending.checked=t.alphaBlending,this.btnRenderToVideoMemory.checked=t.renderFocus===0,this.btnWaitVbl.checked=t.waitVbl,this.btnBrightnessLight.setChecked(t.gamma===0),this.btnBrightnessDark.setChecked(t.gamma===1),this.cboDriver.text=this.cboDriver.items[t.driverIndex+1]??"",this.cboResolution.text=ZS,this.only3d=[this.chkMipMapping,this.btnBilinearFiltering,this.btnAlphaBlending,this.btnBrightnessLight,this.btnBrightnessDark],Gc(t.resolution))this.only3d.length=0;else{this.only3d.push(this.optLowDetail,this.optMediumDetail,this.optHighDetail);for(let e of this.only3d)e.enabled=!1}}limitTextureDetail(){let t=this.rt.data.availableTextureMemory;t<=0||!Gc(this.settings.resolution)||(t<16777216&&(this.optHighDetail.checked&&this.optMediumDetail.setChecked(!0),this.optHighDetail.enabled=!1),t<8388608&&(this.optMediumDetail.checked&&this.optLowDetail.setChecked(!0),this.optMediumDetail.enabled=!1))}btnOkClick(){let t=this.settings;t.bilinear=this.btnBilinearFiltering.checked,t.alphaBlending=this.btnAlphaBlending.checked,t.mipmapping=this.chkMipMapping.checked,this.optHighDetail.checked?t.textureMem=2:this.optMediumDetail.checked?t.textureMem=1:t.textureMem=0,t.gamma=this.btnBrightnessLight.checked?0:1}}});var vs={};vd(vs,{TBalloonForm:()=>Na,TfrmCDRequest:()=>zu,TfrmCharacter:()=>Xn,TfrmCloseDlg:()=>Ia,TfrmCurrentChar:()=>ys,TfrmDeletePlayer:()=>Lc,TfrmDifficulty:()=>xs,TfrmDisplaySettings:()=>za,TfrmDoubleKeys:()=>Da,TfrmException2:()=>Ua,TfrmGarage:()=>ya,TfrmHighScoreDlg:()=>Pa,TfrmInternetDlg:()=>Gu,TfrmIntro:()=>xa,TfrmJoyStickSettings:()=>Va,TfrmKeySettings:()=>ka,TfrmLoseChase:()=>pr,TfrmLoseNormal:()=>wa,TfrmMainScreen:()=>Ii,TfrmNewPlayer:()=>La,TfrmNoMoney:()=>Ca,TfrmOptions:()=>Sa,TfrmPlayer:()=>va,TfrmQualify:()=>Ma,TfrmQuickRace:()=>Ki,TfrmResults:()=>fr,TfrmSliderSettings:()=>Oa,TfrmStartInfo:()=>gr,TfrmStartInfoKeyBoard:()=>Fa,TfrmTrack:()=>ti,TfrmTrackIntro:()=>_s,TfrmUnlock:()=>_a,TfrmWheelSettings:()=>Ba,TfrmWinChase:()=>Ea,TfrmWinFinal:()=>Aa,TfrmWinNormal:()=>Ta,isDialog:()=>Hc,showHelpContext:()=>Fc,showHelpTopic:()=>Wu});var Hc,dr=Zt(()=>{Wn();Kp();Jp();rm();mm();Hc=s=>s.prototype instanceof Se||s.modal===!0});function vm(s,t){return s.showModal(ed,{text:t})}function jS(s){return s.showModal(xa)}function gm(s){s.data.applySoundSettings(),s.sound.startMusic().then(()=>s.data.applySoundSettings())}async function Sm(s,t,e){let i={name:e};return{result:await s.showModal(t,i),name:i.name||""}}function QS(s){let t=new Set(s.otherPlayers().map(i=>i.name));s.player&&t.add(s.player.name);let e=1;for(;t.has("Speler "+e);)e++;return"Speler "+e}async function id(s){for(;;){let t=await Sm(s,La,"");if(!t.name&&t.result===1&&s.lastInputPad&&(t.name=QS(s.data)),t.name||t.result===2)return t}}async function xm(s){let{result:t,name:e}=await id(s);return e&&s.data.createPlayer(e),t}async function ym(s){let t=s.data,e=1;if(t.menuIni.currentPlayer>=0)try{t.loadPlayer(t.menuIni.currentPlayer)}catch(i){console.warn("load player error",i),e=await xm(s)}else e=await xm(s);e===1?await s.goTo(Ii):await t.terminate()}function _m(s){return async t=>(await Sm(s,Pa,t)).name}async function tb(s){let t=s.data,e=t.gameIni.finished&&!t.player.qrTrack.isChase;await s.goTo(e?fr:Ki)}async function eb(s){let t=s.data,e=t.resultFlags,i=e&ei.CHASE,n;t.gameIni.finished?i?e&ei.QUALIFY?n=e&ei.WINRACE?Aa:Ea:n=pr:n=fr:i&&!t.gameIni.playerAborted?n=pr:n=ti,await s.goTo(n)}async function nd(s,{firstTime:t=!1}={}){let e=s.data;e.beginMenuRun(t);let i=e.menuIni.prevState;if(e.raceMode=i,i===0){await jS(s),gm(s),await ym(s);return}if(i!==1&&i!==2){console.error("illegal value of Previous : "+i);return}gm(s);try{e.loadPlayer(e.menuIni.currentPlayer)}catch(n){console.warn(n),e.raceMode=0,await ym(s);return}i===1?(await e.fillRaceResultsQR(_m(s)),e.saveProgress(),await tb(s)):(await e.fillRaceResultsTour(_m(s)),e.saveProgress(),await eb(s))}function bm(s){return nd(s,{firstTime:!1})}async function wm(s){let t=await s.showModal(Ia);t===3?(s.data.raceMode=0,await s.data.doExit()):t===1&&await s.goTo(Ii)}function Mm(s,t){return Na.showFor(s,t)}async function Tm(s,t){if(!td){td=!0;try{await s.showModal(Ua,{error:t})===7&&await s.data.terminate()}catch(e){console.error(e),globalThis.location?.reload()}finally{td=!1}}}async function Em(s){let t=s.data,e=t.player.settings;if(e.startInfoOn){let i=e.controls.controlType===0?Fa:gr;if(await s.showModal(i)===2)return!1}return await t.doExit(),!0}var ed,td,Am=Zt(()=>{dr();Wn();sd();cn();ed=class extends Se{static className="TfrmDoubleKeys";static dfm="TFRMDOUBLEKEYS";backgroundName(){return"popempty.tga"}async create(){await super.create(),this.btnOk1.setDef(await Ce(this.rt,"gdfBtnOkSingleDlg"));let t=this.lblDouble;t.setText(this.args.text);let e=this.rt.g,i=()=>(e.font=`bold ${t.font.size}px ${t.font.name}`,hr(e,t.text,t.w).length);for(;t.font.size>14&&i()*Math.round(t.font.size*1.2)>t.h;)t.font.size--}};td=!1});function Cm(s,...t){let e=0;return String(s).replace(/%(?:\.(\d+))?([sd%])/g,(i,n,r)=>{if(r==="%")return"%";let a=t[e++];return r==="s"?String(a):String(Math.trunc(a)).padStart(Number(n||0),"0")})}function ad(s){let t=100-Math.trunc(Math.pow(10,2*(100-s)/100));return Math.min(100,Math.max(1,t))}function nb(s){let t=Math.log10(4e3)-2,e=-Math.trunc(Math.pow(10,2+(100-s)/100*t));return Math.min(-100,Math.max(-4e3,e))}function Dm(s,t,e=0,i=s.length-1){if(i<e)return;let n=e,r;do{r=n;let a=i,o=s[n+i>>>1];do{for(;t(s[r],o)<0;)r++;for(;t(s[a],o)>0;)a--;r<=a&&([s[r],s[a]]=[s[a],s[r]],r++,a--)}while(r<=a);n<a&&Dm(s,t,n,a),n=r}while(r<i)}function sb(s,t){let e="char"+t;return{index:t,name:s.str(e,"Name"),indexInGame:s.int(e,"IndexInGame",0),winRaceText:s.str(e,"winracetext","..."),lockedText:s.str(e,"LockedText","..."),story:s.str(e,"Story","..."),speed:s.int(e,"Speed",0),brakes:s.int(e,"Brakes",0),accell:s.int(e,"Accell",0),handling:s.int(e,"Handling",0)}}function rb(s,t){let e="track"+t,i=r=>{let a=s.ints(e,r);return[a[0]||0,a[1]||0,a[2]||0]},n=i("chasetime");return{index:t,name:s.str(e,"name","..."),story:s.str(e,"story","..."),type:s.str(e,"type","..."),nrLaps:s.int(e,"nrlaps",2),british:s.bool(e,"british",!1),winText:s.str(e,"wintext","..."),qualifyText:s.str(e,"QualifyText","..."),loseText:s.str(e,"losetext","..."),indexInGame:s.int(e,"indexingame",0),qualifyPosition:i("qualifyposition"),chaseTime:n,isChase:n[0]>0}}function ab(s,t){let e=s.str("TUNEUPS","specs"+t).split(","),i=n=>Number(e[n])||0;return{index:t,name:(e[0]||"").trim(),price:i(1),dSpeed:i(2),dAccell:i(3),dBrakes:i(4),dHandling:i(5),text:s.str("TUNEUPS","text"+t,"...")}}function ob(s){let t=new Zi(s.parsedIni("static.ini")),e=[],i=[],n=t.int("GENERAL","trackcount",0);for(let o=0;o<n;o++)i.push(rb(t,o));let r=t.int("GENERAL","charcount",0);for(let o=0;o<r;o++)e.push(sb(t,o));let a=new Yc(t,"QUICKRACE",i,e);return a.downloadSection=t.str("QUICKRACE","DOWNLOADSECTION","DOWNLOADCAR"),a.downloadCharIx=t.int("QUICKRACE","DOWNLOADCHARIX",0),a.lockedCharText=t.str("QUICKRACE","LOCKEDCHARTEXT","locked!"),a.lockedCharIx=t.int("QUICKRACE","LOCKEDCHARIX",0),a.downloadCharAvailable=new Zi(s.parsedIni("L0_ANIM.INI")).int(a.downloadSection,"Count",0)>0,{chars:e,tracks:i,quickRace:a,tour:new Yc(t,"TOURRACE",i,e),tuneUps:[0,1,2,3,4].map(o=>ab(t,o)),downloadUrl:t.str("GENERAL","DownLoadURL","http//:www.davilex.nl"),firstPlaceBonus:t.int("GAMEVALUES","FirstPlaceBonus",2500),turboOilAmount:t.int("GAMEVALUES","TurboOilAmount",10),checkpointTime:[0,1,2].map(o=>t.int("CheckPointTime","difficulty"+o,110)),defaultSettings:qc.fromIni(t),charByGameIndex(o){return e.find(l=>l.indexInGame===o)||null}}}var ei,ib,rd,vr,Wc,Zi,Ga,Xc,qc,Yc,Rm,Im,Pm,Lm,Kc,od,ld,Sr,$c,sd=Zt(()=>{Za();Am();xe();ei={CHASE:1,QUALIFY:2,WINRACE:4,WINTRACK:8,BESTLAP:32},ib=[".cmp",".dmp",".ini",".omp",".pmp",".pth",".rmp"],rd=/^savegame(\d)\.rcr$/,vr=s=>`SaveGame${s}.RCR`;Wc=s=>100*Math.pow(10,nb(s)/2e3);Zi=class{constructor(t){this.ini=t}has(t,e){return this.ini.get(t,e)!==null}str(t,e,i=""){let n=this.ini.get(t,e);return n===null?i:n}int(t,e,i=0){let n=this.ini.get(t,e);if(n===null)return i;let r=n.trim().replace(/^0[xX]/,"$");return/^[+-]?\d+$/.test(r)?Number(r):/^\$[0-9a-fA-F]+$/.test(r)?parseInt(r.slice(1),16):i}bool(t,e,i=!1){return this.int(t,e,i?1:0)!==0}ints(t,e){let i=this.ini.get(t,e);return i===null||i===""?[]:i.split(",").map(n=>Number(n.trim())||0)}},Ga=class{constructor(t,e){this.vfs=t,this.path=e,this.ini=t.parsedIni(e)}writeString(t,e,i){this.ini.set(t,e,String(i))}writeInteger(t,e,i){this.writeString(t,e,Math.trunc(i))}writeBool(t,e,i){this.writeString(t,e,i?1:0)}close(){this.vfs.write(this.path,$a(this.ini.serialize()))}};Xc=class s{constructor(){this.up=1,this.down=1,this.left=1,this.right=1,this.extra1=1,this.extra2=1,this.extra3=1,this.controlType=0,this.joySensitivity=1,this.wheelSensitivity=1}static fromIni(t){let e=new s,i="DEFAULTSETTINGS";return e.up=t.int(i,"UP",1),e.down=t.int(i,"Down",1),e.left=t.int(i,"Left",1),e.right=t.int(i,"Right",1),e.extra1=t.int(i,"Extra1",1),e.extra2=t.int(i,"Extra2",1),e.extra3=t.int(i,"Extra3",1),e.controlType=t.int(i,"ControlType",0)&255,e.joySensitivity=t.int(i,"JoySensitivity",1),e.wheelSensitivity=t.int(i,"WheelSensitivity",1),e}clone(){return Object.assign(new s,this)}assign(t){Object.assign(this,t)}get inputDevice(){return[1,3,2,4][this.controlType]??1}get sensitivity(){return this.controlType===3?this.wheelSensitivity:this.joySensitivity}},qc=class s{constructor(){this.difficulty=1,this.resolution=1,this.fxVolume=100,this.musicVolume=100,this.voicesVolume=100,this.fxOn=!0,this.musicOn=!0,this.voicesOn=!0,this.startInfoOn=!0,this.alphaBlending=!0,this.bilinear=!0,this.waitVbl=!1,this.mipmapping=!1,this.gamma=0,this.textureMem=1,this.driverIndex=0,this.renderFocus=0,this.guid=null,this.guidChanged=!1,this.controls=new Xc}static fromIni(t){let e=new s,i="DEFAULTSETTINGS";return e.difficulty=t.int(i,"DIFFICULTY",1)&255,e.resolution=t.int(i,"RESOLUTION",1),e.musicVolume=t.int(i,"MUSICVOLUME",100),e.fxVolume=t.int(i,"FXVOLUME",100),e.voicesVolume=t.int(i,"VOICESVOLUME",100),e.musicOn=t.bool(i,"MUSICON",!0),e.fxOn=t.bool(i,"FXON",!0),e.voicesOn=t.bool(i,"VOICESON",!0),e.startInfoOn=t.bool(i,"SHOWSTARTINFO",!0),e.alphaBlending=t.bool(i,"AlphaBlending",!0),e.bilinear=t.bool(i,"BiliniarFiltering",!0),e.waitVbl=t.bool(i,"WaitVbl",!1),e.mipmapping=t.bool(i,"Mipmapping",!1),e.gamma=t.int(i,"Gamma",0),e.renderFocus=t.int(i,"RenderFocus",0),e.driverIndex=t.int(i,"DriverIndex",0),e.controls=Xc.fromIni(t),e}clone(){return new s().assign(this)}assign(t){return Object.assign(this,t),this.controls=t.controls.clone(),this}get textureMemoryBytes(){return[2097152,8388608,16777216][this.textureMem]??8388608}},Yc=class{constructor(t,e,i,n){this.tracks=i,this.chars=n,this.defaultChar=t.int(e,"defaultchar",0),this.trackIx=t.ints(e,"trackix"),this.charIx=t.ints(e,"charix")}get trackCount(){return this.trackIx.length}get charCount(){return this.charIx.length}trackAt(t){return this.tracks[this.trackIx[t]]}charAt(t){return this.chars[this.charIx[t]]}positionOfTrack(t){return this.trackIx.indexOf(t.index)}};Rm=["difficulty","resolution","fxVolume","musicVolume","voicesVolume"],Im=["fxOn","musicOn","voicesOn","startInfoOn","alphaBlending","bilinear","waitVbl","mipmapping"],Pm=["gamma","textureMem","driverIndex","renderFocus"],Lm=["up","down","left","right","extra1","extra2","extra3","controlType","joySensitivity","wheelSensitivity"],Kc=class{constructor(t){this.bytes=t,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.pos=0}int(){let t=this.view.getInt32(this.pos,!0);return this.pos+=4,t}bool(){return this.view.getUint8(this.pos++)!==0}shortString(t){let e=Math.min(this.view.getUint8(this.pos),t-1),i="";for(let n=1;n<=e;n++)i+=String.fromCharCode(this.view.getUint8(this.pos+n));return this.pos+=t,i}},od=class{constructor(){this.out=[]}int(t){let e=Math.trunc(t)|0;this.out.push(e&255,e>>8&255,e>>16&255,e>>24&255)}bool(t){this.out.push(t?1:0)}shortString(t,e){let i=$a(String(t).slice(0,e-1));this.out.push(i.length,...i);for(let n=i.length+1;n<e;n++)this.out.push(0)}bytes(){return Uint8Array.from(this.out)}},ld=class{constructor(t){this.statics=t,this.points=0,this.trackReached=0,this.turboAmount=0,this.tuneUps=[!1,!1,!1,!1,!1]}get euro(){return this.points}set euro(t){this.points=Math.max(0,t)}get turbo(){return this.turboAmount}set turbo(t){this.turboAmount=Math.min(100,Math.max(0,t))}hasTuneUp(t){return this.tuneUps[t]}clearTuneUps(){this.tuneUps.fill(!1)}bonus(t){return this.statics.tuneUps.reduce((e,i,n)=>this.tuneUps[n]?e+i[t]:e,0)}get speedBonus(){return this.bonus("dSpeed")}get accellBonus(){return this.bonus("dAccell")}get brakesBonus(){return this.bonus("dBrakes")}get handlingBonus(){return this.bonus("dHandling")}applyTuneUp(t){this.tuneUps[t]=!0,this.euro-=this.statics.tuneUps[t].price}applyTurboOil(){this.turbo+=this.statics.turboOilAmount,this.euro-=this.statics.tuneUps[4].price}get isFinished(){return this.statics.tour.trackCount<=this.trackReached}advance(){this.statics.tour.trackCount>this.trackReached&&this.trackReached++}read(t){this.trackReached=t.int(),this.points=t.int(),this.turboAmount=t.int();for(let e=0;e<5;e++)this.tuneUps[e]=t.bool()}write(t){t.int(this.trackReached),t.int(this.points),t.int(this.turboAmount);for(let e=0;e<5;e++)t.bool(this.tuneUps[e])}},Sr=class s{constructor(t){this.statics=t,this.name="",this.settings=new qc,this.tour={charIx:0,trackIx:0,results:t.tour.charIx.map(()=>new ld(t))},this.qr={charIx:0,trackIx:0,harryUnlocked:!1},this.trackToDrive=0,this.tourStarted=!1}static createNew(t,e){let i=new s(t);return i.name=e,i.tour.charIx=t.tour.defaultChar,i.qr.charIx=t.quickRace.defaultChar,i.settings.assign(t.defaultSettings),i.tourStarted=!1,i}static fromBytes(t,e){let i=new Kc(e),n=new s(t);n.name=i.shortString(33),i.int();let r=n.settings;for(let a of Rm)r[a]=i.int();for(let a of Im)r[a]=i.bool();for(let a of Pm)r[a]=i.int();for(let a of Lm)r.controls[a]=i.int();n.tour.charIx=i.int(),n.tour.trackIx=i.int();for(let a of n.tour.results)a.read(i);if(n.qr.charIx=i.int(),n.qr.trackIx=i.int(),n.qr.harryUnlocked=i.bool(),n.trackToDrive=i.int(),!n.tour.results[n.tour.charIx]||!t.quickRace.charAt(n.qr.charIx)||!t.tracks[n.trackToDrive])throw new RangeError("index out of range in save");return n}toBytes(){let t=new od;t.shortString(this.name,33),t.int(this.tour.charIx);let e=this.settings;for(let i of Rm)t.int(e[i]);for(let i of Im)t.bool(e[i]);for(let i of Pm)t.int(e[i]);for(let i of Lm)t.int(e.controls[i]);t.int(this.tour.charIx),t.int(this.tour.trackIx);for(let i of this.tour.results)i.write(t);return t.int(this.qr.charIx),t.int(this.qr.trackIx),t.bool(this.qr.harryUnlocked),t.int(this.trackToDrive),t.bytes()}get result(){return this.tour.results[this.tour.charIx]}get euro(){return this.result.euro}set euro(t){this.result.euro=t}get tourChar(){return this.statics.tour.charAt(this.tour.charIx)}get qrChar(){return this.statics.quickRace.charAt(this.qr.charIx)}get tourTrack(){return this.statics.tour.trackAt(this.tour.trackIx)}get qrTrack(){return this.statics.quickRace.trackAt(this.qr.trackIx)}get trackDriven(){return this.statics.tracks[this.trackToDrive]}reachedInTour(t){let e=this.statics.tour.positionOfTrack(t);return e>=0&&this.tour.results.some(i=>i.trackReached>=e)}},$c=class{constructor(t,{files:e}={}){this.vfs=t,this.files=e||null,this.app=null,this.RR=ei,this.flow={startUp:nd,afterRace:bm,closeRequested:wm,askPlayerName:id,startInfoThenRace:Em,helpRequested:Mm,unexpectedError:Tm},this.static=null,this.menuIni=null,this.controlKeys=[],this.player=null,this.gameIni=null,this.rankList=[],this.raceMode=0,this.resultFlags=0,this.playerPos=0,this.allowExit=!1,this.playerDialogBackup=null,this.testRoute=!1}async load(){for(let e of this.vfs.list())rd.test(e)&&this.vfs.stat(e).size===0&&this.vfs.remove(e);this.static=ob(this.vfs),this.readMenuIni(),this.readControlKeys();let t=globalThis.location?new URLSearchParams(globalThis.location.search):null;t&&t.has("form")?this.prepareFormTest(t):this.watchPageClose()}watchPageClose(){let t=()=>{this.player&&this.saveProgress()};globalThis.addEventListener?.("pagehide",t),globalThis.document?.addEventListener("visibilitychange",()=>{globalThis.document.hidden&&t()})}prepareFormTest(t){this.testRoute=!0;let e=Number(t.get("mode")??2);this.raceMode=e,this.menuIni.prevState=e,this.resultFlags=Number(t.get("flags")??0);let i=this.menuIni.currentPlayer;i>=0&&this.vfs.exists(vr(i))?this.player=Sr.fromBytes(this.static,this.vfs.read(vr(i))):(this.player=Sr.createNew(this.static,Dt.newPlayer),this.player.tour.charIx=0,this.player.qr.charIx=0),this.player.tourStarted=!0,this.gameIni=this.readGameIni(),this.fillRankResults()}beginMenuRun(t){this.readMenuIni(),this.menuIni.firstTime=t,t&&(this.menuIni.prevState=0),this.allowExit=!1,this.raceMode=0,this.resultFlags=0,this.playerPos=0,this.rankList=[],this.player=null,this.playerDialogBackup=null,this.testRoute=!1,this.gameIni=t?null:this.readGameIni()}async terminate(){this.allowExit=!1,await this.leaveMenu()}async doExit(){this.allowExit=!0,await this.leaveMenu()}async leaveMenu(){this.dataDestroy(),this.sound?.stopAll(),this.app&&(this.raceMode!==0?await this.app.startRace():await this.app.exitGame())}dataDestroy(){this.allowExit?this.raceMode!==0&&this.writeToInis():this.raceMode=0,this.player&&this.savePlayer(),this.saveMenuIni()}readMenuIni(){let t=new Zi(this.vfs.parsedIni("menu.ini")),e=[];for(let i=0;i<this.static.tracks.length;i++)e.push({time:t.int("HIGHSCORES",String(i),0),name:t.str("HIGHSCORES","name"+i,"<no name>")});this.menuIni={firstTime:!1,currentPlayer:t.int("GENERAL","CURRENTPLAYER",0),prevState:t.int("GENERAL","PREVSTATE",0),timeFormat:t.str("FORMAT","TIME",""),introAvi:t.str("GENERAL","INTROAVI",""),highscores:e}}saveMenuIni(){let t=new Ga(this.vfs,"menu.ini");t.writeInteger("GENERAL","CURRENTPLAYER",this.menuIni.currentPlayer),t.writeInteger("GENERAL","PREVSTATE",this.raceMode),t.writeInteger("GENERAL","EXITCODE",this.raceMode!==0?40:255),this.menuIni.highscores.forEach((e,i)=>{t.writeInteger("HIGHSCORES",String(i),e.time),t.writeString("HIGHSCORES","name"+i,e.name)}),t.close()}menuString(t){return this.vfs.parsedIni("menu.ini").get("MenuStrings",String(t))??""}menuFormat(t,...e){return Cm(this.menuString(t),...e)}ordinalNumber(t){return this.vfs.parsedIni("menu.ini").get("OrdinalNumbers",String(t))??""}ordinalWord(t){return this.vfs.parsedIni("menu.ini").get("OrdinalWords",String(t))??""}formatTime(t){let e=Math.trunc(t/6e4),i=Math.trunc(t/1e3)%60,n=Math.trunc(t/10)%100;return Cm(this.menuIni.timeFormat,e,i,n)}readControlKeys(){let t=new Zi(this.vfs.parsedIni("menu.ini")),e=t.int("CONTROLKEYS","count",0);this.controlKeys=[];for(let i=0;i<e;i++){let n=t.str("CONTROLKEYS",String(i)),r=n.indexOf(",");this.controlKeys.push({vk:Number(n.slice(0,r))||0,name:n.slice(r+1)})}}keyName(t){return this.controlKeys.find(e=>e.vk===t)?.name??""}isControlKey(t){return t!==0&&this.controlKeys.some(e=>e.vk===t)}qualifyCaption(t){if(t.isChase)return this.menuString(8);let e=t.qualifyPosition[this.player.settings.difficulty];return this.menuFormat(14,this.ordinalNumber(e+1))}loadPlayer(t){let e=vr(t),i=this.vfs.exists(e)?this.vfs.read(e):null;if(!i)throw new Error("Unable to load: "+e);let n;try{n=Sr.fromBytes(this.static,i)}catch(r){throw new Error("Unable to load: "+e+" ("+r.message+")")}n.tourStarted=!0,this.readInstalledResolution(n),this.player=n,this.menuIni.currentPlayer=t,this.applySoundSettings()}savePlayer(){this.menuIni.currentPlayer<0&&(this.menuIni.currentPlayer=this.lowestFreeSave()),this.vfs.write(vr(this.menuIni.currentPlayer),this.player.toBytes())}lowestFreeSave(){let t=0;for(;this.vfs.exists(vr(t));)t++;return t}createPlayer(t){let e=Sr.createNew(this.static,t);e.settings.textureMem=this.readTextureMemorySetting(),this.readInstalledResolution(e),this.player=e,this.menuIni.currentPlayer=this.lowestFreeSave(),this.savePlayer(),this.saveProgress(),this.applySoundSettings({music:!1})}deletePlayer(t){this.removeSave(vr(t))}removeSave(t){this.vfs.write(t,new Uint8Array(0)),this.vfs.remove(t)}saveNames(){return this.vfs.list().filter(t=>rd.test(t))}otherPlayers(){let t=[];for(let e of this.saveNames()){let i=Number(rd.exec(e)[1]);if(i!==this.menuIni.currentPlayer)try{let n=new Kc(this.vfs.read(e)),r=n.shortString(33);t.push({number:i,name:r,tourChar:this.static.tour.charAt(n.int())})}catch(n){console.warn("Unable to load: "+e,n)}}return t.sort((e,i)=>e.number-i.number)}beginPlayerDialog(){this.savePlayer();let t=new Map(this.saveNames().map(e=>[e,this.vfs.read(e).slice()]));this.playerDialogBackup={current:this.menuIni.currentPlayer,files:t}}endPlayerDialog(t){let e=this.playerDialogBackup;if(this.playerDialogBackup=null,t===2&&e){for(let i of this.saveNames())this.removeSave(i);for(let[i,n]of e.files)this.vfs.write(i,n);this.loadPlayer(e.current)}this.saveProgress()}readInstalledResolution(t){t.settings.resolution=new Zi(this.vfs.parsedIni("raser.ini")).int("PROGRAM","RESOLUTION",3)}readTextureMemorySetting(){let t=new Zi(this.vfs.parsedIni("game.ini")).int("GFX OPTIONS","CUSTOM_TEXTURE_MEMORY",0);return t===2097152?0:t===16777216?2:1}get availableTextureMemory(){return new Zi(this.vfs.parsedIni("game.ini")).int("GFX OPTIONS","AVAILABLE_TEXTURE_MEMORY",0)}saveProgress(){this.testRoute||(this.player&&this.savePlayer(),this.menuIni&&this.saveMenuIni())}trackFilesExist(t){return ib.every(e=>this.fileExists("etappe"+t.indexInGame+e))}fileExists(t){if(this.vfs.exists(t))return!0;let e=t.toLowerCase();return!!this.files?.list?.some(i=>i.name.toLowerCase()===e)}quickTrackAvailable(t){let e=this.static.quickRace.trackAt(t),i=this.trackFilesExist(e);return e.isChase&&!this.player.reachedInTour(e)&&(i=!1),i}quickCharAvailable(t){let e=this.static.quickRace;return t===e.downloadCharIx?e.downloadCharAvailable:t===e.lockedCharIx?this.player.qr.harryUnlocked:!0}selectQuickTrack(t){this.player.qr.trackIx=t,this.player.trackToDrive=this.static.quickRace.trackIx[t]}takeUnlock(){return!(this.resultFlags&ei.WINRACE)||this.player.qr.harryUnlocked?!1:(this.player.qr.harryUnlocked=!0,this.saveProgress(),!0)}get maxTourTrack(){let t=this.player.result;return t.isFinished?this.static.tour.trackCount-1:t.trackReached}get initialTourTrack(){let t=this.player.result;return t.isFinished?this.player.tour.trackIx:t.trackReached}canBuyTuneUp(t){let e=this.player.result;return t===4?e.turbo<100:!e.hasTuneUp(t)}buyTuneUp(t){let e=this.player.result,i=e.euro>=this.static.tuneUps[t].price;if(t===4){if(!i)return"noMoney";if(e.turbo>=100)return null;e.applyTurboOil()}else{if(e.hasTuneUp(t))return null;if(!i)return"noMoney";e.applyTuneUp(t)}return this.saveProgress(),"bought"}writeToInis(){let t=new Ga(this.vfs,"game.ini");this.writeControlStuff(t),this.writeGeneralStuff(t),this.raceMode===1?this.writeQuickRaceStuff(t):this.raceMode===2&&this.writeTourStuff(t),t.close();let e=new Ga(this.vfs,"raser.ini");this.writeRaserStuff(e),e.close()}writeControlStuff(t){let e=this.player.settings.controls;t.writeInteger("INPUT","DEVICE",e.inputDevice),t.writeInteger("INPUT","LEFT",e.left),t.writeInteger("INPUT","RIGHT",e.right),t.writeInteger("INPUT","UP",e.up),t.writeInteger("INPUT","DOWN",e.down),t.writeInteger("INPUT","EXTRA1",e.extra1),t.writeInteger("INPUT","EXTRA2",e.extra2),t.writeInteger("INPUT","EXTRA3",e.extra3),t.writeInteger("INPUT","SENSITIVITY",e.sensitivity)}writeGeneralStuff(t){let e=this.player.trackDriven,i=this.player.settings;t.writeInteger("ETAPPE","ETAPPE",e.indexInGame),t.writeInteger("OPTIONS","NRLAPS",e.nrLaps),t.writeBool("OPTIONS","OPPONENTS",!e.isChase),t.writeBool("ETAPPE","BRITISH",e.british),t.writeInteger("LEAGUE","LEAGUE",i.difficulty),t.writeInteger("PLAYER","DAMAGE",0),e.isChase&&t.writeInteger("PLAYER","CHECKPOINT_SPEED",this.static.checkpointTime[i.difficulty]),t.writeInteger("GFX OPTIONS","gamma",i.gamma),t.writeBool("GFX OPTIONS","alpha_blending",i.alphaBlending),t.writeInteger("GFX OPTIONS","CUSTOM_TEXTURE_MEMORY",i.textureMemoryBytes),t.writeBool("OPTIONS","waitvbl",i.waitVbl),t.writeInteger("OPTIONS","filter",i.bilinear?2:0)}writeQuickRaceStuff(t){t.writeInteger("PLAYER","MONEY",0),t.writeInteger("PLAYER","CAR",this.player.qrChar.indexInGame),t.writeInteger("PLAYER","TURBO_AMOUNT",100),t.writeBool("PLAYER","MOTOR",!0),t.writeBool("PLAYER","BANDEN",!0),t.writeBool("PLAYER","ABS",!0),t.writeBool("PLAYER","VERSNELLINGSBAK",!0),t.writeInteger("PLAYER","POSITION",4)}writeTourStuff(t){let e=this.player.result;t.writeInteger("PLAYER","MONEY",e.euro),t.writeInteger("PLAYER","CAR",this.player.tourChar.indexInGame),t.writeBool("PLAYER","MOTOR",e.hasTuneUp(0)),t.writeBool("PLAYER","BANDEN",e.hasTuneUp(1)),t.writeBool("PLAYER","ABS",e.hasTuneUp(2)),t.writeBool("PLAYER","VERSNELLINGSBAK",e.hasTuneUp(3)),t.writeInteger("PLAYER","TURBO_AMOUNT",e.turbo),t.writeInteger("PLAYER","POSITION",4)}writeRaserStuff(t){let e=this.player.settings;t.writeInteger("PROGRAM","RESOLUTION",e.resolution),t.writeInteger("SOUND","MUSICVOLUME",e.musicOn?ad(e.musicVolume):0),t.writeInteger("SOUND","SFXVOLUME",e.fxOn?ad(e.fxVolume):0),t.writeInteger("SOUND","POLICEVOLUME",e.voicesOn?ad(e.voicesVolume):0),t.writeInteger("directx","index",e.driverIndex),e.guidChanged&&e.guid&&t.writeString("directx","guid",e.guid),t.writeInteger("program","resolution",e.resolution),t.writeInteger("program","focus",e.renderFocus)}readGameIni(){let t=new Zi(this.vfs.parsedIni("game.ini")),e={money:t.int("PLAYER","MONEY",0),turboAmount:t.int("PLAYER","TURBO_AMOUNT",0),finished:t.bool("PLAYER","FINISHED",!1),outOfTime:t.bool("PLAYER","Out_Of_Time",!1),totalLoss:t.bool("PLAYER","Total_Loss",!1),trackTime:t.int("PLAYER","TRACKTIME",0),lapTimes:[],racers:[],get playerAborted(){return!this.finished&&!this.outOfTime&&!this.totalLoss}};for(let i=1;i<=5;i++)t.has("PLAYER",`LAP_${i}_TIME`)&&e.lapTimes.push(t.int("PLAYER",`LAP_${i}_TIME`,0));for(let i=0;i<4;i++){let n=t.str("RACERS",String(i)).split(","),r=this.static.charByGameIndex(Number(n[0]));r||console.warn("charby index not found",n[0]),e.racers.push({charIx:r?r.index:-1,time:Number(n[2])||0})}return e}fillRankResults(){let t=this.gameIni,e=0;this.menuIni.prevState===1?e=this.player.qrChar.index:this.menuIni.prevState===2&&(e=this.player.tourChar.index),this.rankList=[];for(let i of t.racers)i.charIx===e&&console.warn("double racers : ",e),this.rankList.push({charIx:i.charIx,time:i.time});this.rankList.push({charIx:e,time:t.trackTime}),Dm(this.rankList,(i,n)=>i.time-n.time),this.playerPos=this.rankList.findIndex(i=>i.charIx===e)}async checkIfBestLap(t){let e=this.player.trackDriven,i=this.menuIni.highscores[this.player.trackToDrive];for(let r=0;r<e.nrLaps;r++){let a=this.gameIni.lapTimes[r];a!==void 0&&a<i.time&&(this.resultFlags|=ei.BESTLAP,i.time=a)}if(!(this.resultFlags&ei.BESTLAP))return;let n=this.player.name.slice(0,12);do n=await t(n);while(!n);i.name=n}async fillRaceResultsQR(t){this.player.tourTrack.isChase&&(this.resultFlags|=ei.CHASE),this.gameIni.finished&&(this.player.qrTrack.isChase||this.fillRankResults(),await this.checkIfBestLap(t))}async fillRaceResultsTour(t){let e=this.player.tourTrack;if(e.isChase&&(this.resultFlags|=ei.CHASE),!this.gameIni.finished)return;let i=this.player.result;if(i.clearTuneUps(),i.euro=this.gameIni.money,i.turbo=this.gameIni.turboAmount,e.isChase){await this.checkIfBestLap(t),this.checkChaseQualify();return}this.fillRankResults(),await this.checkIfBestLap(t),this.playerPos===0?this.processFirstPosition():this.playerPos<=e.qualifyPosition[this.player.settings.difficulty]&&this.processQualify()}checkChaseQualify(){let t=this.player;this.resultFlags|=ei.QUALIFY,t.result.advance(),this.static.tour.trackCount-1===t.tour.trackIx&&(this.resultFlags|=ei.WINRACE)}processFirstPosition(){let t=this.player;t.result.trackReached===t.tour.trackIx&&t.result.advance(),this.resultFlags|=ei.WINTRACK,t.result.euro+=this.static.firstPlaceBonus}processQualify(){let t=this.player;this.resultFlags|=ei.QUALIFY,t.result.trackReached===t.tour.trackIx&&t.result.advance()}get sound(){return this.app?.menu?.sound??null}applySoundSettings({music:t=!0}={}){let e=this.sound;if(!e)return;let i=this.player?this.player.settings:this.static.defaultSettings;e.setVolumes({fx:Wc(i.fxVolume),voice:Wc(i.voicesVolume)}),t&&e.setVolumes({music:Wc(i.musicVolume)})}previewMusicVolume(t){this.sound?.setVolumes({music:Wc(t)})}notApplicable(t){let e=this.app?.menu;return e?vm(e,t):(console.info(t),Promise.resolve())}}});var Fm={};vd(Fm,{App:()=>cd});var lb,cd,Nm=Zt(()=>{Za();Ud();Np();Vp();Gp();cn();Yp();sd();gn();ps();Au();dr();xe();lb=["Escape","KeyT","KeyN","KeyW"],cd=class{constructor(){this.canvasRace=document.getElementById("game"),this.canvasMenu=document.getElementById("menu"),this.overlay=document.getElementById("overlay"),this.status=document.getElementById("status"),this.params=new URLSearchParams(location.search),this.audioContext=null}getAudioContext=()=>{if(!this.audioContext){let t=globalThis.AudioContext||globalThis.webkitAudioContext;t&&(this.audioContext=new t)}return this.audioContext};getMasterOutput=()=>{let t=this.getAudioContext();return t?(this.masterGain||(this.masterGain=t.createGain(),this.masterGain.gain.value=this.settings.get("volume")/100,this.masterGain.connect(t.destination)),this.masterGain):null};say(t,e=0){this.status.textContent=t,clearTimeout(this.sayTimer),e&&(this.sayTimer=setTimeout(()=>{this.status.textContent=""},e))}async start(){this.settings=new ac,this.vfs=new Ka,this.say("Laden..."),this.persist=new Ja,await this.persist.open(),Dd(r=>this.say(Dt.text.serverBusy,r+2e3)),this.files=new vc(this.vfs),await this.files.loadBase((r,a)=>this.say(`Laden ${r}/${a}`)),await this.persist.restoreInto(this.vfs),this.vfs.onWrite=(r,a)=>this.persist.save(r,a);let t=new bc;await t.init();let e=new Tc(this.getAudioContext,this.getMasterOutput);this.data=new $c(this.vfs,{files:this.files}),await this.data.load(),this.menu=new Mc({canvas:this.canvasMenu,overlay:this.overlay,assets:t,data:this.data,sound:e}),this.menu.forms=await(await Me(ii("menu/forms.json"))).json(),this.data.app=this,this.runner=new _c(this),this.menuPad=new ar(()=>this.settings.get("deadzone")),window.addEventListener("resize",()=>this.layout()),window.addEventListener("orientationchange",()=>{this.layout(),this.runner.touch&&this.runner.touch.releaseAll()});let i=()=>{let r=this.getAudioContext();r&&r.state==="suspended"&&!this.runner.holdsSound()&&r.resume(),this.applyFullscreen()};this.settings.listeners.add((r,a)=>{r==="fullscreen"?this.applyFullscreen():r==="volume"&&this.masterGain&&(this.masterGain.gain.value=a/100)});for(let r of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(r,i);for(let r of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(r,()=>this.fullscreenChanged());document.addEventListener("visibilitychange",()=>{if(this.mode!=="menu")return;let r=this.audioContext;r&&(document.hidden?r.suspend():r.resume());let a=this.menu.video&&this.menu.video.el;document.hidden?(this.videoHeld=!!(a&&!a.paused),this.videoHeld&&a.pause()):this.videoHeld&&(this.videoHeld=!1,a&&a.play().catch(()=>{}))}),this.layout(),this.say("");let n=()=>{requestAnimationFrame(n),this.mode==="menu"&&(this.menu.render(),this.menuPad.pollMenu((r,a)=>{this.menu.lastInputPad=!0,this.menu.key(r,a)}))};requestAnimationFrame(n),await this.route()}async route(){let t=this.params.get("form");if(t){this.showMenu();let e=vs[t];if(!e){this.say("Unknown form "+t);return}Hc&&Hc(e)?(Ii&&await this.menu.goTo(Ii),await this.menu.showModal(e,{})):await this.menu.goTo(e,{});return}if(this.params.has("race")){zp(this.vfs,{etappe:Number(this.params.get("etappe"))||0,car:Number(this.params.get("car"))||0,resolution:this.params.has("resolution")?Number(this.params.get("resolution")):null,chunks:this.params.has("chunks")?Number(this.params.get("chunks")):null}),await this.startRace();return}this.showMenu(),await this.data.flow.startUp(this.menu,{firstTime:!0})}async startRace(){this.showRace(),await this.runner.run(),this.menu.ignoreRepeat=!0,this.showMenu(),this.params.has("race")||await this.data.flow.afterRace(this.menu)}async exitGame(){this.menu.hideAll(),this.menu.sound.stopAll(),await this.data.flow.startUp(this.menu,{firstTime:!0})}applyFullscreen(){let t=document.documentElement,e=this.settings.get("fullscreen"),i=ha();if(e&&!i&&!this.fullscreenPending&&document.fullscreenEnabled!==!1){let n=t.requestFullscreen||t.webkitRequestFullscreen;if(!n)return;this.fullscreenPending=!0,Promise.resolve(n.call(t)).catch(()=>{}).finally(()=>{this.fullscreenPending=!1})}else if(!e&&i){let n=document.exitFullscreen||document.webkitExitFullscreen;n&&Promise.resolve(n.call(document)).catch(()=>{})}}fullscreenChanged(){let t=navigator.keyboard;ha()?t&&t.lock&&t.lock(lb).catch(()=>{}):this.settings.get("fullscreen")&&(this.settings.set("fullscreen",!1),this.mode==="race"&&this.runner.leftFullscreen()),this.runner.updateStop()}showMenu(){this.mode="menu",this.canvasRace.style.display="none",this.canvasMenu.style.display="block",this.menu.active=!0,this.menuPad.resync(),this.layout()}showRace(){this.mode="race",this.menu.active=!1,this.menu.hideAll(),this.canvasMenu.style.display="none",this.canvasRace.style.display="block",this.layout()}layout(){let t=window.devicePixelRatio||1,e=Math.max(1,Math.round(window.innerWidth*t)),i=Math.max(1,Math.round(window.innerHeight*t));this.mode==="menu"?(this.canvasMenu.width=e,this.canvasMenu.height=i,this.menu.relayout()):this.runner&&this.runner.layout()}}});xe();xe();var Cd=[{id:"nl",art:"assets/loading/e00.png",note:"Nederlandse versie"},{id:"de",art:"editions/de/assets/loading/e00.png",note:"Deutsche Version"}];function Rd(s=document.body){return new Promise(t=>{let e=document.createElement("div");e.id="edition-chooser",e.setAttribute("role","dialog"),e.setAttribute("aria-labelledby","edition-chooser-title"),e.innerHTML='<h1 id="edition-chooser-title">Kies je taal \xB7 Sprache w\xE4hlen</h1><div class="edition-cards"></div>';let i=e.querySelector(".edition-cards"),n=Cd.map((u,f)=>{let p=mn[u.id],x=document.createElement("button");return x.className="edition-card",x.lang=p.lang,x.innerHTML='<img alt="" draggable="false"><strong></strong><span></span>',x.querySelector("img").src=u.art,x.querySelector("strong").textContent=p.fullTitle,x.querySelector("span").textContent=`${p.language} \xB7 ${u.note}`,x.addEventListener("click",()=>d(u.id)),x.addEventListener("focus",()=>r=f),i.append(x),x}),r=0,a=!1,o=u=>{r=(r+u+n.length)%n.length,n[r].focus()},l=u=>{if(["ArrowLeft","ArrowUp"].includes(u.key))o(-1);else if(["ArrowRight","ArrowDown"].includes(u.key))o(1);else return;u.preventDefault()};e.addEventListener("keydown",l);let c={x:0,a:!0},h=()=>{if(a)return;let u=[...navigator.getGamepads?.()||[]].find(Boolean);if(u){let f=(u.axes[0]||0)<-.5||u.buttons[14]?.pressed?-1:(u.axes[0]||0)>.5||u.buttons[15]?.pressed?1:0,p=!!u.buttons[0]?.pressed;if(f&&f!==c.x&&o(f),p&&!c.a)return d(Cd[r].id);c={x:f,a:p}}requestAnimationFrame(h)};function d(u){a||(a=!0,e.remove(),t(u))}s.append(e),n[0].focus(),requestAnimationFrame(h)})}gn();async function cb(){if(!Dt.chosen){let e=Md();Qc(e||await Rd())}Ed(),await Td(async e=>(await Me(e)).json());let{App:s}=await Promise.resolve().then(()=>(Nm(),Fm)),t=new s;window.__app=t,window.__at=bt,await t.start()}cb().catch(s=>{document.getElementById("status").textContent=String(s&&s.stack?s.stack:s),console.error(s)});
//# sourceMappingURL=main.js.map

import{r as re,j as h}from"./react-runtime-BYqCGoBQ.js";import{a as Rt,A as Yd,p as Qt,f as Ve,b as Lt,P as mi,c as Fi,L as tl,u as Qs,h as Pi,d as In,F as er,e as Un,i as io,E as aa,t as oa,g as Sh,j as nl,m as il,k as Mh,l as yh,n as bh,o as Bn,D as gs,S as Kd,q as Zd}from"./crm-views-PZfWoZBy.js";import{ap as bs,aq as Jd,ar as Qd,as as Eh,at as Us,au as sl,av as Xl,aw as eu,ax as tu,ay as nu,az as iu,aA as ki,aB as su,aa as Zn,aC as ru,aD as Vs,aE as au,aF as ou,aG as lu,aH as rl,aI as cu,aJ as Th,aK as Ah,aL as hu,aM as la,aN as wh,aO as Rh,aP as Ch,aQ as xs,aR as du,aS as Yr,aT as uu,aU as Nh,aV as fu,aW as pu,aX as mu,aY as gu,aZ as ql}from"./contracts-C9FZG7wc.js";import{k as xu,q as _u,D as vu,Y as hn,I as nn,b as Pt,P as Su,a5 as Ph,W as Lh,i as Mu,$ as rr,j as yu,a6 as bu,r as Dh,_ as al,e as ol,u as ln,a3 as Kr,A as Ih,J as Eu,a1 as Tu,a7 as $l}from"./ui-kit-BSZdUiOT.js";const yi=n=>encodeURIComponent(n);function ca(n){return`${Yd}${n}`}const Tn={async list(n,e){return Jd.parse(await Rt(`/assessments?memberId=${yi(n)}`,{method:"GET",signal:e}))},async get(n,e){return bs.parse(await Rt(`/assessments/${yi(n)}`,{method:"GET",signal:e}))},async create(n){return bs.parse(await Rt("/assessments",{method:"POST",body:n}))},async save(n,e){return bs.parse(await Rt(`/assessments/${yi(n)}`,{method:"PUT",body:e}))},async remove(n){await Rt(`/assessments/${yi(n)}`,{method:"DELETE"})},async addPhoto(n,e,t){return bs.parse(await Rt(`/assessments/${yi(n)}/photos?pose=${e}`,{method:"POST",rawBody:t}))},async removePhoto(n,e){return bs.parse(await Rt(`/assessments/${yi(n)}/photos/${yi(e)}`,{method:"DELETE"}))}},Au="modulepreload",wu=function(n,e){return new URL(n,e).href},Yl={},Uh=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(u=>{if(u=wu(u,i),u in Yl)return;Yl[u]=!0;const f=u.endsWith(".css"),p=f?'[rel="stylesheet"]':"";if(i)for(let _=a.length-1;_>=0;_--){const v=a[_];if(v.href===u&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${p}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":Au,f||(g.as="script"),g.crossOrigin="",g.href=u,l&&g.setAttribute("nonce",l),document.head.appendChild(g),f)return new Promise((_,v)=>{g.addEventListener("load",_),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};function Oh(n,e){const t=re.lazy(async()=>{const i=await n();return{default:i.default||i}});return function(s){return h.jsx(re.Suspense,{fallback:e?.loading?h.jsx(e.loading,{}):null,children:h.jsx(t,{...s})})}}const Li=["NECK","SHOULDERS","CHEST","WAIST","ABDOMEN","HIPS","ARM_RELAXED_RIGHT","ARM_RELAXED_LEFT","FOREARM_RIGHT","FOREARM_LEFT","THIGH_RIGHT","THIGH_LEFT","CALF_RIGHT","CALF_LEFT"],ll={NECK:"NECK",SHOULDERS:"SHOULDERS",CHEST:"CHEST",WAIST:"WAIST",ABDOMEN:"ABDOMEN",HIPS:"HIPS",UPPER_ARM_RIGHT:"ARM_RELAXED_RIGHT",UPPER_ARM_LEFT:"ARM_RELAXED_LEFT",FOREARM_RIGHT:"FOREARM_RIGHT",FOREARM_LEFT:"FOREARM_LEFT",THIGH_RIGHT:"THIGH_RIGHT",THIGH_LEFT:"THIGH_LEFT",CALF_RIGHT:"CALF_RIGHT",CALF_LEFT:"CALF_LEFT"};function Ru(n,e){const t=n.nBody+n.joints.length,i=new Map;for(const l of n.targets)i.set(l.name,{idx:new Uint16Array(e,l.idx,l.count),delta:new Int16Array(e,l.delta,l.count*3)});const s=new Uint16Array(e,n.indices,n.nTris*3),r=new Uint8Array(e,n.partOf,n.nBody),a=Object.fromEntries(n.parts.map((l,c)=>[l,c])),o={};for(const l of Li){const c=new Set(Fh[l].parts.map(f=>a[f])),u=[];for(let f=0;f<s.length;f+=3){const p=s[f],g=s[f+1],_=s[f+2];c.has(r[p])&&c.has(r[g])&&c.has(r[_])&&u.push(p,g,_)}o[l]=Uint16Array.from(u)}return{nBody:n.nBody,nAll:t,quant:n.quant,targets:i,index:s,partOf:r,partNames:n.parts,rest:new Float32Array(e,n.positions,t*3),joint:Object.fromEntries(n.joints.map((l,c)=>[l,n.nBody+c])),siteTris:o}}const Cu={NECK:[["neck",1]],SHOULDERS:[["shoulders",1],["vshape",.7]],CHEST:[["chest",1],["pectoral","M"]],WAIST:[["waist",1]],ABDOMEN:[["belly",1]],HIPS:[["hips",1],["buttocks",.6]],ARM_RELAXED_RIGHT:[["r-upperarm-muscle","M"],["r-upperarm-fat","F"]],ARM_RELAXED_LEFT:[["l-upperarm-muscle","M"],["l-upperarm-fat","F"]],FOREARM_RIGHT:[["r-lowerarm-muscle","M"],["r-lowerarm-fat","F"]],FOREARM_LEFT:[["l-lowerarm-muscle","M"],["l-lowerarm-fat","F"]],THIGH_RIGHT:[["r-upperleg-muscle","M"],["r-upperleg-fat","F"]],THIGH_LEFT:[["l-upperleg-muscle","M"],["l-upperleg-fat","F"]],CALF_RIGHT:[["r-lowerleg-muscle","M"],["r-lowerleg-fat","F"]],CALF_LEFT:[["l-lowerleg-muscle","M"],["l-lowerleg-fat","F"]]},Kl=["min","average","max"];function Zl(n){return n<.5?{min:(.5-n)*2,average:1-(.5-n)*2,max:0}:{min:0,average:1-(n-.5)*2,max:(n-.5)*2}}function so(n,e,t){if(Math.abs(e)<1e-5)return[];const i=e>0?"+":"-",s=[];for(const[r,a]of Cu[n]){const o=a==="M"?1-t:a==="F"?t:a,l=Math.abs(e)*o;l>1e-6&&s.push([r+i,l])}return s}function Nu(n){const e=n.sex==="FEMALE"?"female":"male",t={[`base-${e}`]:1},i=Zl(n.muscle),s=Zl(n.weight);for(const r of Kl)for(const a of Kl)i[r]*s[a]>1e-6&&(t[`macro-${e}-${r}muscle-${a}weight`]=i[r]*s[a]);for(const r of Li)for(const[a,o]of so(r,n.controls[r]??0,n.fatShare))t[a]=(t[a]??0)+o;return t}function ro(n,e,t,i){const s=n.targets.get(e);if(!s)throw new Error(`Deformação desconhecida: ${e}`);const r=t*n.quant,{idx:a,delta:o}=s;for(let l=0;l<a.length;l+=1){const c=a[l]*3,u=l*3;i[c]=i[c]+o[u]*r,i[c+1]=i[c+1]+o[u+1]*r,i[c+2]=i[c+2]+o[u+2]*r}}function ao(n,e,t=new Float32Array(n.nAll*3)){t.set(n.rest);for(const[i,s]of Object.entries(Nu(e)))ro(n,i,s,t);return t}function ar(n,e,t,i,s){for(const[r,a]of so(i,t.controls[i]??0,t.fatShare))ro(n,r,-a,e);for(const[r,a]of so(i,s,t.fatShare))ro(n,r,a,e);t.controls[i]=s}function oo(n,e){let t=1/0,i=-1/0;for(let s=1;s<n.nBody*3;s+=3){const r=e[s];r<t&&(t=r),r>i&&(i=r)}return{minY:t,height:i-t}}function Pu(n,e,t){const i=(a,o)=>a+(o-a)*t,s={},r={};for(const a of Li){(n.controls[a]!==void 0||e.controls[a]!==void 0)&&(s[a]=i(n.controls[a]??0,e.controls[a]??0));const o=n.levels[a],l=e.levels[a];(o!==void 0||l!==void 0)&&(r[a]=i(o??l??0,l??o??0))}return{sex:e.sex,heightCm:i(n.heightCm,e.heightCm),muscle:i(n.muscle,e.muscle),weight:i(n.weight,e.weight),fatShare:i(n.fatShare,e.fatShare),controls:s,levels:r}}const Ni=(n,e,t)=>n+(e-n)*t,gn=(n,e,t)=>e[n.joint[t]*3+1],Jl=(n,e,t)=>{const i=n.joint[t]*3;return[e[i],e[i+1],e[i+2]]},Fh={NECK:{parts:["neck"],kind:"h",y:(n,e)=>Ni(gn(n,e,"neck"),gn(n,e,"head"),.22)},SHOULDERS:{parts:["torso","neck","upperarm_l","upperarm_r"],kind:"h",y:(n,e)=>Ni(gn(n,e,"l-shoulder"),gn(n,e,"l-elbow"),.12),maxX:(n,e)=>e[n.joint["l-shoulder"]*3]+.4},CHEST:{parts:["torso"],kind:"h",y:(n,e)=>Ni(gn(n,e,"spine-2"),gn(n,e,"spine-1"),.65)},WAIST:{parts:["torso"],kind:"h",y:(n,e)=>Ni(gn(n,e,"pelvis"),gn(n,e,"spine-2"),.8)},ABDOMEN:{parts:["torso"],kind:"h",y:(n,e)=>Ni(gn(n,e,"pelvis"),gn(n,e,"spine-2"),.55)},HIPS:{parts:["torso"],kind:"hmax",range:(n,e)=>[gn(n,e,"l-upper-leg")-.3,gn(n,e,"pelvis")+.45]},ARM_RELAXED_RIGHT:{parts:["upperarm_r"],kind:"limb",a:"r-shoulder",b:"r-elbow",t:[.5,.5]},ARM_RELAXED_LEFT:{parts:["upperarm_l"],kind:"limb",a:"l-shoulder",b:"l-elbow",t:[.5,.5]},FOREARM_RIGHT:{parts:["forearm_r"],kind:"limb",a:"r-elbow",b:"r-hand",t:[.15,.45]},FOREARM_LEFT:{parts:["forearm_l"],kind:"limb",a:"l-elbow",b:"l-hand",t:[.15,.45]},THIGH_RIGHT:{parts:["thigh_r"],kind:"limb",a:"r-upper-leg",b:"r-knee",t:[.4,.4]},THIGH_LEFT:{parts:["thigh_l"],kind:"limb",a:"l-upper-leg",b:"l-knee",t:[.4,.4]},CALF_RIGHT:{parts:["calf_r"],kind:"limb",a:"r-knee",b:"r-ankle",t:[.2,.45]},CALF_LEFT:{parts:["calf_l"],kind:"limb",a:"l-knee",b:"l-ankle",t:[.2,.45]}},Ql=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],ec=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Bh=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function ga(n,e,t,i,s,r){const a=Bh(ec(Math.abs(i[1])<.9?[0,1,0]:[1,0,0],i)),o=ec(i,a),l=[],c=v=>(n[v*3]-t[0])*i[0]+(n[v*3+1]-t[1])*i[1]+(n[v*3+2]-t[2])*i[2],u=(v,m,d,S)=>{const A=d/(d-S),y=n[v*3]+(n[m*3]-n[v*3])*A-t[0],R=n[v*3+1]+(n[m*3+1]-n[v*3+1])*A-t[1],T=n[v*3+2]+(n[m*3+2]-n[v*3+2])*A-t[2];l.push([y*a[0]+R*a[1]+T*a[2],y*o[0]+R*o[1]+T*o[2]])};for(let v=0;v<e.length;v+=3){const m=e[v],d=e[v+1],S=e[v+2],A=c(m),y=c(d),R=c(S);A>0!=y>0&&u(m,d,A,y),y>0!=R>0&&u(d,S,y,R),R>0!=A>0&&u(S,m,R,A)}let f=l;if(s&&l.length>8){const v=l.map(([d,S])=>Math.hypot(d,S)).sort((d,S)=>d-S),m=v[Math.floor(v.length/2)]*s;f=l.filter(([d,S])=>Math.hypot(d,S)<=m)}r&&(f=f.map(([v,m])=>[Math.max(-r,Math.min(r,v)),m]));const p=Lu(f);let g=0;p.forEach((v,m)=>{const d=p[(m+1)%p.length];g+=Math.hypot(d[0]-v[0],d[1]-v[1])});const _=p.map(([v,m])=>[t[0]+a[0]*v+o[0]*m,t[1]+a[1]*v+o[1]*m,t[2]+a[2]*v+o[2]*m]);return{perimeter:g,ring:_}}function Lu(n){if(n.length<3)return n;const e=n.slice().sort((r,a)=>r[0]-a[0]||r[1]-a[1]),t=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),i=[],s=[];for(const r of e){for(;i.length>=2&&t(i.at(-2),i.at(-1),r)<=0;)i.pop();i.push(r)}for(let r=e.length-1;r>=0;r-=1){const a=e[r];for(;s.length>=2&&t(s.at(-2),s.at(-1),a)<=0;)s.pop();s.push(a)}return i.slice(0,-1).concat(s.slice(0,-1))}function tc(n){let e=n(0),t=0;for(let i=1;i<=6;i+=1){const s=n(i/6);s.perimeter>e.perimeter&&(e=s,t=i/6)}for(const i of[-1/18,1/18,-1/36,1/36]){const s=Math.min(1,Math.max(0,t+i)),r=n(s);r.perimeter>e.perimeter&&(e=r,t=s)}return{...e,level:t}}function ha(n,e,t,i){const s=Fh[t],r=n.siteTris[t],a=s.kind==="limb"||t==="NECK"?1.6:0;if(s.kind==="h"){const v=t==="NECK"?e[n.joint.neck*3+2]:0;return ga(e,r,[0,s.y(n,e),v],[0,1,0],a,s.maxX?s.maxX(n,e):0)}if(s.kind==="hmax"){const[v,m]=s.range(n,e),d=S=>ga(e,r,[0,Ni(v,m,S),0],[0,1,0],0,0);return i===void 0?tc(d):{...d(i),level:i}}const o=Jl(n,e,s.a),l=Jl(n,e,s.b),c=Bh(Ql(l,o)),u=Math.hypot(...Ql(l,o)),f=v=>ga(e,r,[o[0]+c[0]*u*v,o[1]+c[1]*u*v,o[2]+c[2]*u*v],c,a,0),[p,g]=s.t;if(p===g)return f(p);const _=v=>f(Ni(p,g,v));return i===void 0?tc(_):{..._(i),level:i}}function nc(n,e,t,i,s,r){return ha(n,e,t,r).perimeter*i/s}const Hi=(n,e,t)=>Math.min(t,Math.max(e,n)),bi=2,Du=["CHEST","WAIST","ABDOMEN","HIPS","ARM_RELAXED_RIGHT","THIGH_RIGHT","CALF_RIGHT","NECK"],Iu=["SHOULDERS","CHEST","HIPS","ABDOMEN","WAIST","NECK","ARM_RELAXED_RIGHT","ARM_RELAXED_LEFT","FOREARM_RIGHT","FOREARM_LEFT","THIGH_RIGHT","THIGH_LEFT","CALF_RIGHT","CALF_LEFT"],Uu=["SHOULDERS","CHEST","HIPS","ABDOMEN","WAIST","NECK"],Ou={MALE:173,FEMALE:161};function Fu(n,e){const t=e.sex!=="FEMALE",i=e.heightCm??Ou[e.sex],s=i/100,r=e.bodyFatPercent,a=r===null?.5:Hi(t?(r-8)/22:(r-16)/24,0,1),o=r===null||e.weightKg===null?null:e.weightKg*(1-r/100)/(s*s),l=o===null?.5:Hi(t?.5+(o-20)/10:.5+(o-16)/9,0,1),c={sex:t?"MALE":"FEMALE",heightCm:i,muscle:l,weight:.5,fatShare:a,controls:{},levels:{}},u={};for(const d of Li){const S=e.measurements[d];S!==void 0&&S>0&&(u[d]=S)}const f=new Float32Array(n.nAll*3),p=Du.filter(d=>u[d]);if(p.length>=3){const d=I=>{c.weight=I,ao(n,c,f);const C=oo(n,f).height;return p.reduce((D,O)=>D+Math.log(nc(n,f,O,i,C)/u[O])**2,0)},S=(Math.sqrt(5)-1)/2;let A=0,y=1,R=y-S*(y-A),T=A+S*(y-A),x=d(R),E=d(T);for(let I=0;I<14;I+=1)x<E?(y=T,T=R,E=x,R=y-S*(y-A),x=d(R)):(A=R,R=T,x=E,T=A+S*(y-A),E=d(T));c.weight=(A+y)/2}else e.weightKg!==null&&(c.weight=Hi(.5+(e.weightKg/(s*s)-22)/16,0,1));ao(n,c,f);const g=oo(n,f).height;for(const d of Li){const S=ha(n,f,d).level;S!==void 0&&(c.levels[d]=S)}const _=d=>nc(n,f,d,i,g,c.levels[d]);for(let d=0;d<5;d+=1)for(const S of Iu){const A=u[S];if(!A)continue;const y=I=>(ar(n,f,c,S,I),_(S));let R=c.controls[S]??0,T=y(R);if(Math.abs(T-A)<.05)continue;let x=Hi(R+(A>T?.25:-.25),-bi,bi),E=y(x);for(let I=0;I<6&&Math.abs(E-A)>.05;I+=1){const C=(E-T)/(x-R||1e-6);if(Math.abs(C)<.001)break;const D=Hi(x+(A-E)/C,-bi,bi);if(Math.abs(D-x)<1e-4)break;R=x,T=E,x=D,E=y(x)}}const v=Uu.filter(d=>u[d]);for(let d=0;d<4&&v.length;d+=1){const S=v.map(_),A=v.map((T,x)=>u[T]-S[x]);if(Math.max(...A.map(Math.abs))<.1)break;const y=v.map(()=>new Array(v.length).fill(0));v.forEach((T,x)=>{const E=c.controls[T]??0,I=E>bi-.1?-.05:.05;ar(n,f,c,T,E+I),v.forEach((C,D)=>{y[D][x]=(_(C)-S[D])/I}),ar(n,f,c,T,E)});const R=Bu(y,A);if(!R)break;v.forEach((T,x)=>ar(n,f,c,T,Hi((c.controls[T]??0)+R[x],-bi,bi)))}const m={};for(const d of Li){const S=u[d];S&&(m[d]={target:S,got:_(d)})}return{shape:c,positions:f,report:m}}function Bu(n,e){const t=e.length,i=n.map((r,a)=>[...r,e[a]]);for(let r=0;r<t;r+=1){let a=r;for(let o=r+1;o<t;o+=1)Math.abs(i[o][r])>Math.abs(i[a][r])&&(a=o);if(Math.abs(i[a][r])<1e-9)return null;[i[r],i[a]]=[i[a],i[r]];for(let o=r+1;o<t;o+=1){const l=i[o][r]/i[r][r];for(let c=r;c<=t;c+=1)i[o][c]=i[o][c]-l*i[r][c]}}const s=new Array(t).fill(0);for(let r=t-1;r>=0;r-=1){let a=i[r][t];for(let o=r+1;o<t;o+=1)a-=i[r][o]*s[o];s[r]=a/i[r][r]}return s}const ku={neck:"NECK",upperarm_r:"UPPER_ARM_RIGHT",upperarm_l:"UPPER_ARM_LEFT",forearm_r:"FOREARM_RIGHT",forearm_l:"FOREARM_LEFT",thigh_r:"THIGH_RIGHT",thigh_l:"THIGH_LEFT",calf_r:"CALF_RIGHT",calf_l:"CALF_LEFT"},Hu=[["SHOULDERS","SHOULDERS"],["CHEST","CHEST"],["WAIST","WAIST"],["ABDOMEN","ABDOMEN"],["HIPS","HIPS"]];function zu(n,e,t){return Hu.map(([i,s])=>{const r=ha(n,e,s,t.levels[s]).ring;return[i,r.reduce((a,o)=>a+o[1],0)/Math.max(1,r.length)]})}function Gu(n,e,t,i){const s=n.partNames[n.partOf[t]];if(s!=="torso")return ku[s]??null;const r=e[t*3+1];let a=null,o=1/0;for(const[l,c]of i)Math.abs(c-r)<o&&(o=Math.abs(c-r),a=l);return a}let or=null;function Vu(){return or??=(async()=>{const[n,e]=await Promise.all([fetch("/mannequin/body.json"),fetch("/mannequin/body.bin")]);if(!n.ok||!e.ok)throw new Error("mannequin-load");return Ru(await n.json(),await e.arrayBuffer())})(),or.catch(()=>{or=null}),or}const Es=new Map;function kh(n,e){const t=JSON.stringify([e.sex,e.heightCm,e.weightKg,e.bodyFatPercent,Object.entries(e.measurements).sort()]);let i=Es.get(t);return i||(i=Fu(n,e),Es.size>64&&Es.delete(Es.keys().next().value),Es.set(t,i)),i}const Wu=Oh(()=>Uh(()=>Promise.resolve().then(()=>Vd),void 0,import.meta.url).then(n=>n.BodyModel),{}),wt=Qt.mannequin,Hr=n=>n.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1}),ri=n=>{const[e,t,i]=n.split("-");return`${i}/${t}/${e.slice(2)}`},xa=64;function Hh(){const[n,e]=re.useState(null);return re.useEffect(()=>{let t=!0;return Vu().then(i=>{t&&e(i)},()=>{t&&e(!1)}),()=>{t=!1}},[]),n}function ic({label:n,kind:e,options:t,value:i,onChange:s,names:r}){return h.jsx("div",{role:"group","aria-label":n,className:"flex rounded-full border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)]/90 p-1 backdrop-blur",children:t.map(a=>h.jsx("button",{type:"button","aria-pressed":i===a,onClick:()=>s(a),"data-testid":`mannequin-${e}-${a}`,className:`h-8 rounded-full px-3 text-[12px] font-medium transition-colors ${i===a?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]"}`,children:r[a]},a))})}const _a=n=>n.weightKg===null?"":n.bodyFatPercent===null?Ve(wt.statsNoFat,{weight:Hr(n.weightKg)}):Ve(wt.stats,{weight:Hr(n.weightKg),fat:Hr(n.bodyFatPercent)});function ju({entries:n,look:e,beforeIndex:t=0,selected:i=null,onSelect:s,tapeLabel:r,className:a="h-[520px] sm:h-[600px]"}){const o=Hh(),l=n.length-1,c=n.length>=2&&t<l,[u,f]=re.useState(c?"side":"single"),[p,g]=re.useState("front"),[_,v]=re.useState(l),[m,d]=re.useState(!1),[S,A]=re.useState(!1),y=re.useCallback(()=>A(!0),[]),R=re.useRef(0),T=re.useRef(null),[x,E]=re.useState(44);re.useEffect(()=>{const fe=T.current;if(!fe)return;const z=new ResizeObserver(()=>E(Math.round(fe.offsetHeight)));return z.observe(fe),()=>z.disconnect()},[]),re.useEffect(()=>{v(l)},[l]),re.useEffect(()=>{c||f("single")},[c]),re.useEffect(()=>()=>cancelAnimationFrame(R.current),[]);const I=re.useCallback(fe=>o&&n[fe]?kh(o,n[fe]):null,[o,n]),C=c?u:"single",D=Math.floor(_),O=Math.min(l,Math.ceil(_)),j=_-D,P=re.useMemo(()=>{const fe=I(D),z=I(O);return!fe||!z?null:j<.001||D===O?fe.shape:Pu(fe.shape,z.shape,j)},[I,D,O,j]),k=re.useMemo(()=>C==="single"?null:I(t)?.shape??null,[I,t,C]),$=Math.round(_),V=Math.abs(_-$)>.02,se=re.useMemo(()=>{const fe=I($)?.report,z=fe?Object.values(fe).map(de=>Math.abs(de.got-de.target)):[];return z.length?Math.max(...z):null},[I,$]),W=()=>{if(m||!c)return;d(!0);const fe=performance.now(),z=t,de=l-z,ae=me=>{const ce=Math.min(1,(me-fe)/(1100*de)),ze=ce<.5?2*ce*ce:1-(-2*ce+2)**2/2;v(z+ze*de),ce<1?R.current=requestAnimationFrame(ae):(v(l),d(!1))};R.current=requestAnimationFrame(ae)},K=n[t],J=n[$],ee=!K||!J?[]:C==="side"?[{title:Ve(wt.before,{date:ri(K.assessedOn)}),detail:_a(K)},V?{title:wt.between,detail:"…"}:{title:Ve(wt.after,{date:ri(J.assessedOn)}),detail:_a(J)}]:C==="ghost"?[{title:Ve(wt.ghostTitle,{after:ri(J.assessedOn),before:ri(K.assessedOn)}),detail:wt.ghostHint}]:C==="heat"?[{title:Ve(wt.heatTitle,{before:ri(K.assessedOn),after:ri(J.assessedOn)}),detail:wt.heatHint}]:[{title:ri(J.assessedOn),detail:_a(J)}];return h.jsxs("div",{className:"flex flex-col gap-2",children:[h.jsxs("div",{className:`relative overflow-hidden rounded-[var(--shapeiro-radius-card)] bg-[radial-gradient(120%_90%_at_50%_10%,var(--shapeiro-card)_0%,var(--shapeiro-field)_100%)] ${a}`,children:[S||o===!1?h.jsx("p",{className:"absolute inset-0 flex items-center justify-center px-6 text-center text-[13px] text-[var(--shapeiro-ink-muted)]",children:o===!1?wt.failed:wt.noWebgl}):o&&P?h.jsx(Wu,{body:o,after:P,before:k,mode:C,view:p,look:e,selected:i,showTape:!m,tapeLabel:r,tags:ee,label:wt.label,topInset:x+12+52,bottomInset:c?64:0,onSelect:s,onUnavailable:y}):h.jsx("div",{className:"absolute inset-0 flex animate-pulse items-center justify-center text-[13px] text-[var(--shapeiro-ink-muted)]",children:wt.loading}),h.jsxs("div",{ref:T,className:"pointer-events-none absolute inset-x-3 top-3 flex flex-wrap justify-between gap-2 [&>*]:pointer-events-auto",children:[c?h.jsx(ic,{label:wt.modeLabel,kind:"mode",options:["side","ghost","heat"],value:C==="single"?"side":C,onChange:f,names:wt.mode}):h.jsx("span",{}),h.jsx(ic,{label:wt.viewLabel,kind:"view",options:["front","side","back"],value:p,onChange:g,names:wt.view})]}),C==="heat"&&h.jsxs("div",{className:"absolute inset-x-3 bottom-[84px] rounded-[12px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)]/90 px-3 py-2 text-[12px] sm:left-auto sm:w-[220px]","data-testid":"mannequin-legend",children:[h.jsx("div",{className:"text-[var(--shapeiro-ink)]",children:wt.legendTitle}),h.jsx("div",{className:"my-1.5 h-2 rounded-full bg-[linear-gradient(90deg,#1f78b4,#ddd7cd,#e4572e)]"}),h.jsxs("div",{className:"flex justify-between gap-3 text-[var(--shapeiro-ink-muted)]",children:[h.jsx("span",{children:wt.legendLess}),h.jsx("span",{children:wt.legendMore})]})]}),c&&h.jsxs("div",{className:"absolute inset-x-3 bottom-3 grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-[16px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)]/90 px-3 py-2 backdrop-blur",children:[h.jsx("button",{type:"button",onClick:W,"aria-label":wt.play,disabled:m,"data-testid":"mannequin-play",className:"row-span-2 grid size-9 place-items-center rounded-full bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)] disabled:opacity-60",children:h.jsx("svg",{viewBox:"0 0 16 16",className:"size-3.5","aria-hidden":"true",children:h.jsx("path",{d:"M4 2.5v11l9-5.5z",fill:"currentColor"})})}),h.jsx("input",{type:"range",min:0,max:l*xa,step:1,value:Math.round(_*xa),"aria-label":wt.timeline,onChange:fe=>v(Number(fe.target.value)/xa),className:"w-full accent-[var(--shapeiro-accent)]","data-testid":"mannequin-timeline"}),h.jsx("div",{className:"flex justify-between text-[11.5px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:n.map((fe,z)=>h.jsx("button",{type:"button",onClick:()=>v(z),className:z===$&&!V?"font-semibold text-[var(--shapeiro-ink)]":"hover:text-[var(--shapeiro-ink)]",children:ri(fe.assessedOn)},fe.assessedOn+z))})]})]}),se!==null&&h.jsx("p",{className:"text-[11.5px] text-[var(--shapeiro-ink-muted)]","data-testid":"mannequin-precision",children:Ve(wt.precision,{value:Hr(se)})})]})}const Ts=360,lr=168,Mn={top:14,right:64,bottom:26,left:36},cr=n=>n.toLocaleString("pt-BR",{maximumFractionDigits:1});function Xu(n,e){const t=e-n||1,i=[.5,1,2,5,10,20,50].find(a=>t/a<=4)??100,s=Math.floor(n/i)*i,r=[];for(let a=s;r.push(Math.round(a*10)/10),!(a>=e-1e-9);a+=i);return r.length===1&&r.push(Math.round((s+i)*10)/10),r}function zh({title:n,dates:e,series:t,unit:i}){const[s,r]=re.useState(null),a=t.flatMap(d=>d.values).filter(d=>d!==null);if(e.length===0||a.length===0)return null;const o=Xu(Math.min(...a),Math.max(...a)),l=o[0],c=o[o.length-1]===l?l+1:o[o.length-1],u=Ts-Mn.left-Mn.right,f=lr-Mn.top-Mn.bottom,p=d=>Mn.left+(e.length===1?u/2:u*d/(e.length-1)),g=d=>Mn.top+f-(d-l)/(c-l)*f,_=e.length>1?u/(e.length-1):u,v=Math.ceil(e.length/5),m=t.map(d=>{const S=[...d.values.keys()].reverse().find(A=>d.values[A]!==null);return S===void 0?null:{s:d,i:S,v:d.values[S],y:g(d.values[S])}}).filter(d=>d!==null).sort((d,S)=>d.y-S.y);for(let d=1;d<m.length;d+=1)m[d].y-m[d-1].y<13&&(m[d].y=m[d-1].y+13);return h.jsxs("figure",{className:"flex flex-col gap-2","data-testid":"evolution-chart",children:[h.jsxs("figcaption",{className:"flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:[h.jsx("span",{children:n}),t.length>1&&h.jsx("span",{className:"flex gap-3 text-[12px] font-normal text-[var(--shapeiro-ink-muted)]",children:t.map(d=>h.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[h.jsx("span",{"aria-hidden":!0,className:"inline-block h-2 w-2 rounded-full",style:{background:d.color}}),d.label]},d.key))})]}),h.jsxs("div",{className:"relative",children:[h.jsxs("svg",{viewBox:`0 0 ${Ts} ${lr}`,className:"w-full",role:"img","aria-label":n,onMouseLeave:()=>r(null),children:[o.map(d=>h.jsxs("g",{children:[h.jsx("line",{x1:Mn.left,x2:Ts-Mn.right+8,y1:g(d),y2:g(d),stroke:"var(--shapeiro-border)",strokeWidth:1}),h.jsx("text",{x:Mn.left-6,y:g(d)+4,textAnchor:"end",fontSize:10,fill:"var(--shapeiro-ink-muted)",className:"tabular-nums",children:cr(d)})]},d)),e.map((d,S)=>S%v===0||S===e.length-1?h.jsx("text",{x:p(S),y:lr-8,textAnchor:"middle",fontSize:10,fill:"var(--shapeiro-ink-muted)",className:"tabular-nums",children:Lt(d).slice(0,5)},d+S):null),s!==null&&h.jsx("line",{x1:p(s),x2:p(s),y1:Mn.top,y2:Mn.top+f,stroke:"var(--shapeiro-ink-muted)",strokeWidth:1,strokeDasharray:"3 3"}),t.map(d=>{const S=d.values.map((A,y)=>A===null?null:`${p(y)},${g(A)}`).filter(Boolean).join(" L ");return h.jsxs("g",{children:[S&&h.jsx("path",{d:`M ${S}`,fill:"none",stroke:d.color,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),d.values.map((A,y)=>A===null?null:h.jsx("circle",{cx:p(y),cy:g(A),r:s===y?5:4,fill:d.color,stroke:"var(--shapeiro-card)",strokeWidth:2},y))]},d.key)}),m.map(d=>h.jsxs("text",{x:p(d.i)+9,y:d.y+4,fontSize:11,fill:"var(--shapeiro-ink)",className:"tabular-nums",children:[t.length>1?`${d.s.short??d.s.label.slice(0,1)} `:"",cr(d.v)]},d.s.key)),e.map((d,S)=>h.jsx("rect",{x:p(S)-_/2,y:0,width:_,height:lr,fill:"transparent",tabIndex:0,"aria-label":`${Lt(d)}: ${t.map(A=>`${A.label} ${A.values[S]===null?"—":`${cr(A.values[S])} ${i}`}`).join(", ")}`,onMouseEnter:()=>r(S),onFocus:()=>r(S),onBlur:()=>r(null)},`hit-${S}`))]}),s!==null&&h.jsxs("div",{role:"status",className:"pointer-events-none absolute top-0 rounded-[10px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-2.5 py-1.5 text-[12px] shadow-sm",style:{left:`${p(s)/Ts*100}%`,transform:`translateX(${p(s)>Ts/2?"-105%":"5%"})`},children:[h.jsx("p",{className:"font-medium tabular-nums text-[var(--shapeiro-ink)]",children:Lt(e[s])}),t.map(d=>h.jsxs("p",{className:"flex items-center gap-1.5 tabular-nums text-[var(--shapeiro-ink-soft)]",children:[h.jsx("span",{"aria-hidden":!0,className:"inline-block h-2 w-2 rounded-full",style:{background:d.color}}),t.length>1?`${d.label}: `:"",d.values[s]===null?"—":`${cr(d.values[s])} ${i}`]},d.key))]})]})]})}const St=Qt.ops.assessments,Dn=(n,e=1)=>n.toLocaleString("pt-BR",{maximumFractionDigits:e}),Gh=(n,e=1)=>`${n>0?"+":n<0?"−":""}${Dn(Math.abs(n),e)}`,sc=/_(RIGHT|LEFT)$/;function qu(n){const e=Us[n];return sc.test(n)?e.map(t=>{const i=t.replace(sc,"");return{key:i,label:St.pair[i],right:`${i}_RIGHT`,left:`${i}_LEFT`}}):e.map(t=>({key:t,label:St.site[t],single:t}))}function va({label:n,value:e,delta:t,testId:i}){return h.jsxs("div",{className:"flex flex-col gap-0.5 rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-3 py-2.5","data-testid":i,children:[h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:n}),h.jsx("span",{className:"text-[17px] font-semibold tabular-nums text-[var(--shapeiro-ink)]",children:e??"—"}),t&&h.jsx("span",{className:"text-[12px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:t})]})}function V0({latest:n,compare:e,chronological:t,look:i}){const[s,r]=re.useState(null),a=re.useMemo(()=>t.slice(0,t.findIndex(f=>f.id===n.id)+1),[t,n.id]),o=re.useMemo(()=>a.map(Qd),[a]),l=e?Math.max(0,a.findIndex(f=>f.id===e.id)):o.length-1,c=s?n.measurements[ll[s]]:void 0,u=s&&c!==void 0?`${St.region[s]} · ${Dn(c)} cm`:null;return h.jsxs("div",{className:"grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]",children:[h.jsxs(mi,{className:"gap-3",testId:"body-explorer",children:[h.jsx(ju,{entries:o,look:i,beforeIndex:l,selected:s,onSelect:r,tapeLabel:u}),h.jsx("p",{className:"text-[11px] text-[var(--shapeiro-ink-muted)]",children:St.sideNote})]}),h.jsx(mi,{className:"gap-3",testId:"region-panel",children:h.jsx("div",{"aria-live":"polite",children:s?h.jsxs("div",{className:"flex flex-col gap-3",children:[h.jsxs("button",{type:"button",onClick:()=>r(null),className:"w-fit text-[12px] font-medium text-[var(--shapeiro-ink-muted)] hover:text-[var(--shapeiro-ink)]","data-testid":"region-back",children:["← ",St.regionsTitle]}),h.jsx($u,{region:s,latest:n,compare:e,chronological:t})]}):h.jsxs("div",{className:"flex flex-col gap-2",children:[h.jsx(Fi,{title:St.regionsTitle}),h.jsx("ul",{className:"grid grid-cols-1 gap-1 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2",children:Eh.map(f=>{const p=Us[f].find(v=>n.measurements[v]!==void 0),g=p?n.measurements[p]:void 0,_=p&&e?e.measurements[p]:void 0;return h.jsx("li",{children:h.jsxs("button",{type:"button",onClick:()=>r(f),"data-testid":`region-${f}`,className:"flex w-full items-center justify-between gap-2 rounded-[12px] bg-[var(--shapeiro-field)] px-3 py-2 text-left text-[13px] text-[var(--shapeiro-ink)] transition-colors hover:bg-[var(--shapeiro-hover)]",children:[h.jsx("span",{children:St.region[f]}),h.jsxs("span",{className:"flex items-baseline gap-1.5 tabular-nums",children:[g!==void 0&&_!==void 0&&g!==_&&h.jsx("span",{className:"text-[11px] text-[var(--shapeiro-ink-muted)]",children:Gh(g-_)}),h.jsx("span",{className:"font-medium",children:g!==void 0?`${Dn(g)} cm`:h.jsx("span",{className:"font-normal text-[var(--shapeiro-ink-muted)]",children:St.noValue})})]})]})},f)})})]})})})]})}function W0({latest:n,compare:e}){return n.photos.length===0&&!(e&&e.photos.length>0)?null:h.jsxs(mi,{className:"gap-3",children:[h.jsx(Fi,{title:e?St.photosCompare:St.photosTitle}),h.jsx("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-3",children:sl.map(t=>{const i=n.photos.find(r=>r.pose===t),s=e?.photos.find(r=>r.pose===t);return!i&&!s?null:h.jsxs("figure",{className:"flex flex-col gap-1.5",children:[h.jsx("figcaption",{className:"text-[12px] font-medium text-[var(--shapeiro-ink-muted)]",children:St.pose[t]}),h.jsxs("div",{className:`grid gap-1.5 ${e?"grid-cols-2":"grid-cols-1"}`,children:[e&&h.jsx(rc,{url:s?.url,caption:Lt(e.assessedOn)}),h.jsx(rc,{url:i?.url,caption:Lt(n.assessedOn)})]})]},t)})})]})}function j0({items:n}){return h.jsxs(mi,{className:"gap-2",children:[h.jsx(Fi,{icon:h.jsx(xu,{size:16}),title:St.history,hint:Ve(St.historyCount,{count:n.length})}),h.jsx("ul",{className:"flex flex-col","data-testid":"assessment-history",children:n.map((e,t)=>h.jsxs("li",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-[var(--shapeiro-border)] py-2.5 text-[13px] last:border-0",children:[h.jsxs("div",{className:"flex min-w-0 items-center gap-3",children:[h.jsx("span",{className:`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[12px] font-semibold tabular-nums ${t===0?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"bg-[var(--shapeiro-field)] text-[var(--shapeiro-ink-soft)]"}`,children:n.length-t}),h.jsxs("div",{className:"min-w-0",children:[h.jsx("p",{className:"font-medium tabular-nums text-[var(--shapeiro-ink)]",children:Lt(e.assessedOn)}),h.jsx("p",{className:"truncate text-[12px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:[e.weightKg!==null?`${Dn(e.weightKg,2)} kg`:null,e.composition.bodyFatPercent!==null?Ve(St.fatShort,{value:Dn(e.composition.bodyFatPercent)}):null,e.assessedByName?Ve(St.by,{name:e.assessedByName}):null].filter(Boolean).join(" · ")})]})]}),h.jsxs(tl,{href:`/admin/avaliacoes/${e.id}`,className:"inline-flex items-center gap-1 rounded-full border border-[var(--shapeiro-border)] px-3 py-1.5 text-[12px] font-medium text-[var(--shapeiro-ink)] hover:bg-[var(--shapeiro-hover)]",children:[St.openSheet," ",h.jsx(_u,{size:13})]})]},e.id))})]})}function rc({url:n,caption:e}){return h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx("div",{className:"flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[10px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)]",children:n?h.jsx("img",{src:ca(n),alt:e,className:"h-full w-full object-cover",referrerPolicy:"no-referrer"}):h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:"—"})}),h.jsx("span",{className:"text-center text-[11px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:e})]})}function $u({region:n,latest:e,compare:t,chronological:i}){const s=u=>!!u&&i.some(f=>f.measurements[u]!==void 0),r=qu(n).filter(u=>s(u.single)||s(u.right)||s(u.left)),a=i.map(u=>u.assessedOn),o=(u,f)=>u&&f?u.measurements[f]??null:null,l=u=>{const f=o(e,u),p=o(t,u);return f!==null&&p!==null?`${Gh(f-p)} cm`:null},c=u=>u.single?[{key:u.single,label:u.label,color:"var(--shapeiro-accent)",values:i.map(f=>o(f,u.single))}]:[{key:"R",label:St.right,color:"var(--shapeiro-series-1)",values:i.map(f=>o(f,u.right))},{key:"L",label:St.left,color:"var(--shapeiro-series-2)",values:i.map(f=>o(f,u.left))}];return h.jsxs("div",{className:"flex flex-col gap-4","data-testid":`region-detail-${n}`,children:[h.jsx("h2",{className:"font-display text-[19px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]",children:St.region[n]}),r.length===0&&h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:St.regionEmpty}),r.map(u=>{const f=c(u),p=o(e,u.right),g=o(e,u.left);return h.jsxs("div",{className:"flex flex-col gap-2.5",children:[h.jsx("div",{className:"grid grid-cols-2 gap-2.5",children:u.single?h.jsx(va,{label:u.label,value:o(e,u.single)!==null?`${Dn(o(e,u.single))} cm`:null,delta:l(u.single)}):h.jsxs(h.Fragment,{children:[h.jsx(va,{label:`${u.label} — ${St.right}`,value:p!==null?`${Dn(p)} cm`:null,delta:l(u.right)}),h.jsx(va,{label:`${u.label} — ${St.left}`,value:g!==null?`${Dn(g)} cm`:null,delta:l(u.left)})]})}),p!==null&&g!==null&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:Ve(St.sideDiff,{value:Dn(Math.abs(p-g))})}),f.some(_=>_.values.some(v=>v!==null))&&h.jsxs(h.Fragment,{children:[h.jsx(zh,{title:`${u.label} — ${St.evolution}`,dates:a,series:f,unit:"cm"}),h.jsxs("details",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:[h.jsx("summary",{className:"cursor-pointer select-none",children:St.table.show}),h.jsxs("table",{className:"mt-2 w-full text-left tabular-nums",children:[h.jsx("thead",{children:h.jsxs("tr",{children:[h.jsx("th",{className:"py-1 font-medium",children:St.table.date}),f.map(_=>h.jsx("th",{className:"py-1 font-medium",children:u.single?St.table.value:_.label},_.key))]})}),h.jsx("tbody",{children:a.map((_,v)=>h.jsxs("tr",{className:"border-t border-[var(--shapeiro-border)]",children:[h.jsx("td",{className:"py-1",children:Lt(_)}),f.map(m=>h.jsx("td",{className:"py-1 text-[var(--shapeiro-ink)]",children:m.values[v]===null?"—":`${Dn(m.values[v])} cm`},m.key))]},_+v))})]})]})]})]},u.key)})]})}const hr=n=>encodeURIComponent(n),ds={async get(n,e=12,t){return tu.parse(await Rt(`/members/${hr(n)}/progress?weeks=${e}`,{method:"GET",signal:t}))},async saveProfile(n,e){return eu.parse(await Rt(`/members/${hr(n)}/training-profile`,{method:"PUT",body:e}))},async createGoal(n){return Xl.parse(await Rt("/member-goals",{method:"POST",body:n}))},async updateGoal(n,e){return Xl.parse(await Rt(`/member-goals/${hr(n)}`,{method:"PATCH",body:e}))},async removeGoal(n){await Rt(`/member-goals/${hr(n)}`,{method:"DELETE"})}},Jt=Qt.ops.progress.frequency,dr=176,Xt={top:12,right:8,bottom:24,left:24},Sa=[{key:"sessions",label:Jt.sessions,color:"var(--shapeiro-series-1)"},{key:"checkIns",label:Jt.checkIns,color:"var(--shapeiro-series-2)"}],Yu=n=>`${n.slice(8,10)}/${n.slice(5,7)}`;function Ku(n,e,t,i){const s=Math.min(4,t/2,i);return`M${n},${e+i}V${e+s}Q${n},${e} ${n+s},${e}H${n+t-s}Q${n+t},${e} ${n+t},${e+s}V${e+i}Z`}function Zu({weeks:n,target:e}){const[t,i]=re.useState(null),s=re.useRef(null),[r,a]=re.useState(360);re.useEffect(()=>{const d=s.current;if(!d||typeof ResizeObserver>"u")return;const S=new ResizeObserver(([A])=>{A&&a(Math.max(280,Math.round(A.contentRect.width)))});return S.observe(d),()=>S.disconnect()},[]);const o=Math.max(1,e??0,...n.flatMap(d=>[d.sessions,d.checkIns])),l=o<=4?o:Math.ceil(o/2)*2,c=l<=4?Array.from({length:l+1},(d,S)=>S):[0,l/2,l],u=r-Xt.left-Xt.right,f=dr-Xt.top-Xt.bottom,p=u/n.length,g=Math.max(3,Math.min(14,(p-8)/2-1)),_=d=>Xt.top+f-d/l*f,v=t===null?null:n[t],m=p<44?2:1;return h.jsxs("figure",{className:"flex flex-col gap-2","data-testid":"frequency-chart",children:[h.jsxs("figcaption",{className:"flex flex-wrap items-center justify-between gap-2",children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink)]",children:Jt.chartTitle}),h.jsxs("span",{className:"flex flex-wrap items-center gap-3 text-[12px] text-[var(--shapeiro-ink-muted)]",children:[Sa.map(d=>h.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[h.jsx("span",{"aria-hidden":!0,className:"h-2.5 w-2.5 rounded-[3px]",style:{background:d.color}}),d.label]},d.key)),e&&h.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[h.jsx("span",{"aria-hidden":!0,className:"w-3 border-t-2 border-dashed border-[var(--shapeiro-ink-muted)]"}),Jt.target]})]})]}),h.jsxs("div",{className:"relative",ref:s,children:[h.jsxs("svg",{width:r,height:dr,viewBox:`0 0 ${r} ${dr}`,className:"block overflow-visible",role:"img","aria-label":`${Jt.chartTitle}. ${n.map(d=>`${Ve(Jt.weekOf,{date:Lt(d.weekStart)})}: ${d.sessions} ${Jt.sessions.toLowerCase()}, ${d.checkIns} ${Jt.checkIns.toLowerCase()}`).join("; ")}`,children:[c.map(d=>h.jsxs("g",{children:[h.jsx("line",{x1:Xt.left,x2:r-Xt.right,y1:_(d),y2:_(d),stroke:"var(--shapeiro-border)",strokeWidth:1}),h.jsx("text",{x:Xt.left-6,y:_(d)+3.5,textAnchor:"end",className:"fill-[var(--shapeiro-ink-muted)] text-[10px] tabular-nums",children:d})]},d)),t!==null&&h.jsx("rect",{x:Xt.left+p*t+1,y:Xt.top,width:p-2,height:f,rx:4,fill:"var(--shapeiro-hover)"}),n.map((d,S)=>{const A=Xt.left+p*S+p/2;return h.jsxs("g",{children:[Sa.map((y,R)=>{const T=d[y.key];if(T===0)return null;const x=R===0?A-g-1:A+1;return h.jsx("path",{d:Ku(x,_(T),g,_(0)-_(T)),fill:y.color},y.key)}),S%m===(n.length-1)%m&&h.jsx("text",{x:A,y:dr-8,textAnchor:"middle",className:"fill-[var(--shapeiro-ink-muted)] text-[10px] tabular-nums",children:Yu(d.weekStart)})]},d.weekStart)}),e&&h.jsx("line",{x1:Xt.left,x2:r-Xt.right,y1:_(e),y2:_(e),stroke:"var(--shapeiro-ink-muted)",strokeWidth:1.5,strokeDasharray:"4 3"}),n.map((d,S)=>h.jsx("rect",{x:Xt.left+p*S,y:Xt.top,width:p,height:f+Xt.bottom,fill:"transparent",tabIndex:0,role:"graphics-symbol",className:"outline-none focus-visible:stroke-[var(--shapeiro-ink)]","aria-label":`${Ve(Jt.weekOf,{date:Lt(d.weekStart)})}: ${d.sessions} ${Jt.sessions.toLowerCase()}, ${d.checkIns} ${Jt.checkIns.toLowerCase()}`,onMouseEnter:()=>i(S),onMouseLeave:()=>i(null),onFocus:()=>i(S),onBlur:()=>i(null)},`hit-${d.weekStart}`))]}),v&&t!==null&&h.jsxs("div",{role:"status",className:"pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-[10px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-2.5 py-1.5 text-[12px] shadow-sm",style:{left:`${(Xt.left+p*t+p/2)/r*100}%`,transform:`translateX(${t>n.length/2?"-100%":"0"})`},children:[h.jsx("p",{className:"font-medium text-[var(--shapeiro-ink)]",children:Ve(Jt.weekOf,{date:Lt(v.weekStart)})}),Sa.map(d=>h.jsxs("p",{className:"flex items-center gap-1.5 tabular-nums text-[var(--shapeiro-ink-muted)]",children:[h.jsx("span",{"aria-hidden":!0,className:"h-2 w-2 rounded-[2px]",style:{background:d.color}}),d.label,": ",v[d.key]]},d.key))]})]}),h.jsxs("details",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:[h.jsx("summary",{className:"cursor-pointer select-none",children:Jt.tableShow}),h.jsxs("table",{className:"mt-2 w-full tabular-nums",children:[h.jsx("thead",{children:h.jsxs("tr",{className:"text-left",children:[h.jsx("th",{className:"py-1 font-medium",children:Jt.weekOf.replace(" {date}","")}),h.jsx("th",{className:"font-medium",children:Jt.sessions}),h.jsx("th",{className:"font-medium",children:Jt.checkIns})]})}),h.jsx("tbody",{children:[...n].reverse().map(d=>h.jsxs("tr",{className:"border-t border-[var(--shapeiro-border)]",children:[h.jsx("td",{className:"py-1",children:Lt(d.weekStart)}),h.jsx("td",{children:d.sessions}),h.jsx("td",{children:d.checkIns})]},d.weekStart))})]})]})]})}const Ei=n=>encodeURIComponent(n),ac=n=>{const e=new URLSearchParams;for(const[i,s]of Object.entries(n))s!=null&&s!==""&&e.set(i,String(s));const t=e.toString();return t?`?${t}`:""},oc={async list(n,e){return su.parse(await Rt(`/workout-plans${ac(n)}`,{method:"GET",signal:e}))},async get(n,e){return ki.parse(await Rt(`/workout-plans/${Ei(n)}`,{method:"GET",signal:e}))},async create(n){return ki.parse(await Rt("/workout-plans",{method:"POST",body:n}))},async save(n,e){return ki.parse(await Rt(`/workout-plans/${Ei(n)}`,{method:"PUT",body:e}))},async prescribe(n,e){return ki.parse(await Rt(`/workout-plans/${Ei(n)}/prescribe`,{method:"POST",body:e}))},async saveAsTemplate(n,e){return ki.parse(await Rt(`/workout-plans/${Ei(n)}/save-as-template`,{method:"POST",body:e?{name:e}:{}}))},async setStatus(n,e){return ki.parse(await Rt(`/workout-plans/${Ei(n)}/status`,{method:"PATCH",body:{status:e}}))},async remove(n){await Rt(`/workout-plans/${Ei(n)}`,{method:"DELETE"})},async sessions(n,e=20,t){return iu.parse(await Rt(`/workout-sessions${ac({memberId:n,limit:e})}`,{method:"GET",signal:t}))},async logSession(n){return nu.parse(await Rt("/workout-sessions",{method:"POST",body:n}))},async removeSession(n){await Rt(`/workout-sessions/${Ei(n)}`,{method:"DELETE"})}},Vh=Qt.ops.progress.goals,zt=Vh.form,Ju=["WEIGHT","BODY_FAT","MEASUREMENT"],Qu="w-full rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] px-3.5 py-2.5 text-[14px] text-[var(--shapeiro-ink)] placeholder:text-[var(--shapeiro-ink-muted)] hover:border-[var(--shapeiro-border-strong)] focus:border-[var(--shapeiro-ink)] focus:bg-[var(--shapeiro-card)] focus:outline-none",Os=(n,e)=>`${n.toLocaleString("pt-BR",{maximumFractionDigits:2})}${e==="%"?"%":e?` ${e}`:""}`;function ef(n){const e=n.trim().replace(/\s/g,"").replace(",",".");return e?Number(e):null}function tf({open:n,memberId:e,records:t,onClose:i,onCreated:s}){const{user:r}=Qs(),a=Pi(r,Zn.ASSESSMENTS_READ),o=ru.filter(ee=>a||!Ju.includes(ee)),[l,c]=re.useState(o[0]),[u,f]=re.useState("WAIST"),[p,g]=re.useState(""),[_,v]=re.useState(""),[m,d]=re.useState(""),[S,A]=re.useState(""),[y,R]=re.useState(""),[T,x]=re.useState(!1),[E,I]=re.useState(null),[C,D]=re.useState({});re.useEffect(()=>{n&&(c(o[0]),v(""),d(""),A(""),R(""),I(null),D({}))},[n]);const O=re.useCallback(ee=>Tn.list(e,ee),[e]),j=In(O,[e],n&&a),P=re.useCallback(async ee=>{const fe=await oc.list({scope:"members",memberId:e,status:"ACTIVE",pageSize:1},ee);return fe.items[0]?oc.get(fe.items[0].id,ee):null},[e]),k=In(P,[e],n),$=re.useMemo(()=>{const ee=new Map(t.map(fe=>[fe.exerciseId,fe.exerciseName]));for(const fe of k.data?.days??[])for(const z of fe.items)ee.has(z.exercise.id)||ee.set(z.exercise.id,z.exercise.name);return[...ee.entries()].map(([fe,z])=>({id:fe,name:z})).sort((fe,z)=>fe.name.localeCompare(z.name,"pt-BR"))},[t,k.data]);re.useEffect(()=>{$.some(ee=>ee.id===p)||g($[0]?.id??"")},[$,p]);const V=au[l],se=j.data?.items[0]??null,W=(()=>{switch(l){case"WEIGHT":return se?.weightKg??null;case"BODY_FAT":return se?.composition.bodyFatPercent??null;case"MEASUREMENT":return se?.measurements[u]??null;case"LIFT":return t.find(ee=>ee.exerciseId===p)?.bestLoadKg??null;default:return null}})(),K=l==="LIFT"&&$.length===0;async function J(){const ee=l==="CUSTOM"?m.trim()?{}:{title:zt.required.title}:_.trim()?{}:{targetValue:zt.required.target};if(Object.keys(ee).length){D(ee),I(Object.values(ee)[0]);return}x(!0),I(null),D({});try{await ds.createGoal({memberId:e,type:l,title:m||null,deadline:S||null,notes:y||null,site:l==="MEASUREMENT"?u:null,exerciseId:l==="LIFT"&&p||null,targetValue:l==="CUSTOM"?null:ef(_)}),s()}catch(fe){const z=Un(fe);I(z.message),D(z.fieldErrors)}finally{x(!1)}}return h.jsx(vu,{open:n,title:zt.title,onClose:i,footer:h.jsxs("div",{className:"flex justify-end gap-2",children:[h.jsx(Pt,{variant:"ghost",onClick:i,children:Qt.common.cancel}),h.jsx(Pt,{variant:"primary",loading:T,disabled:K,onClick:()=>{J()},"data-testid":"goal-save",children:zt.save})]}),children:h.jsxs("form",{className:"flex flex-col gap-4",onSubmit:ee=>{ee.preventDefault(),J()},"data-testid":"goal-form",children:[E&&h.jsx(er,{message:E}),h.jsx(hn,{label:zt.type,value:l,onChange:ee=>c(ee.target.value),"data-testid":"goal-type",children:o.map(ee=>h.jsx("option",{value:ee,children:Vh.type[ee]},ee))}),!a&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:zt.bodyHidden}),l==="MEASUREMENT"&&h.jsx(hn,{label:zt.site,value:u,onChange:ee=>f(ee.target.value),"data-testid":"goal-site",children:Vs.map(ee=>h.jsx("option",{value:ee,children:Qt.ops.assessments.site[ee]},ee))}),l==="LIFT"&&(K?h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:zt.exerciseEmpty}):h.jsx(hn,{label:zt.exercise,hint:zt.exerciseHint,value:p,onChange:ee=>g(ee.target.value),error:C.exerciseId,"data-testid":"goal-exercise",children:$.map(ee=>h.jsx("option",{value:ee.id,children:ee.name},ee.id))})),l!=="CUSTOM"&&h.jsx(nn,{label:Ve(zt.target,{unit:V??""}),inputMode:"decimal",value:_,onChange:ee=>v(ee.target.value),error:C.targetValue,"data-testid":"goal-target",hint:W===null?zt.targetNoStart:Ve(zt.targetHint,{value:Os(W,V)})}),h.jsx(nn,{label:l==="CUSTOM"?zt.description:zt.titleOptional,value:m,maxLength:120,onChange:ee=>d(ee.target.value),placeholder:zt.titlePlaceholder,error:C.title,"data-testid":"goal-title"}),h.jsx(nn,{label:zt.deadline,type:"date",value:S,onChange:ee=>A(ee.target.value),error:C.deadline,"data-testid":"goal-deadline"}),h.jsxs("label",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink)]",children:zt.notes}),h.jsx("textarea",{rows:2,maxLength:1e3,value:y,onChange:ee=>R(ee.target.value),className:Qu})]})]})})}const Vt=Qt.ops.progress,ct=Vt.goals,nf="w-full rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] px-3.5 py-2.5 text-[14px] text-[var(--shapeiro-ink)] placeholder:text-[var(--shapeiro-ink-muted)] hover:border-[var(--shapeiro-border-strong)] focus:border-[var(--shapeiro-ink)] focus:bg-[var(--shapeiro-card)] focus:outline-none",lo=n=>n.toLocaleString("pt-BR",{maximumFractionDigits:1});function Ma(n){if(n.type==="CUSTOM"||n.targetValue===null)return n.title??ct.type.CUSTOM;const e=Ve(ct.auto[n.type],{value:Os(n.targetValue,n.unit),site:n.site?Qt.ops.assessments.site[n.site]:"",exercise:n.exerciseName??""});return n.title??e}function sf(n){return n.status==="ACHIEVED"?Ve(ct.achievedOn,{date:io(n.achievedAt)}):n.status==="CANCELED"?ct.canceled:n.daysLeft===null?ct.noDeadline:n.daysLeft===0?ct.today:n.daysLeft>0?Ve(ct.daysLeft,{count:n.daysLeft}):Ve(ct.late,{count:-n.daysLeft})}function X0({memberId:n,data:e,onSaved:t,onCancel:i}){const s=Vt.profile,[r,a]=re.useState(e.goal??""),[o,l]=re.useState(e.weeklyTarget?String(e.weeklyTarget):""),[c,u]=re.useState(e.notes??""),[f,p]=re.useState(!1),[g,_]=re.useState(null);async function v(){p(!0),_(null);try{await ds.saveProfile(n,{goal:r||null,weeklyTarget:o?Number(o):null,notes:c||null}),t(s.saved)}catch(m){_(Un(m).message)}finally{p(!1)}}return h.jsxs("div",{className:"flex flex-col gap-4","data-testid":"progress-profile",children:[h.jsx("p",{className:"text-[13px] leading-relaxed text-[var(--shapeiro-ink-muted)]",children:s.hint}),g&&h.jsx(er,{message:g}),h.jsxs(hn,{label:s.goal,value:r,onChange:m=>a(m.target.value),"data-testid":"profile-goal",children:[h.jsx("option",{value:"",children:s.noGoal}),ou.map(m=>h.jsx("option",{value:m,children:Qt.ops.workouts.goal[m]},m))]}),h.jsxs(hn,{label:s.weekly,value:o,onChange:m=>l(m.target.value),"data-testid":"profile-weekly",children:[h.jsx("option",{value:"",children:s.weeklyNone}),[1,2,3,4,5,6,7].map(m=>h.jsx("option",{value:m,children:Ve(s.weeklyOption,{count:m})},m))]}),h.jsxs("label",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink)]",children:s.notes}),h.jsx("textarea",{rows:3,maxLength:1e3,value:c,onChange:m=>u(m.target.value),placeholder:s.notesPlaceholder,className:nf,"data-testid":"profile-notes"})]}),h.jsxs("div",{className:"flex justify-end gap-2",children:[h.jsx(Pt,{variant:"secondary",size:"sm",onClick:i,disabled:f,children:Qt.common.cancel}),h.jsx(Pt,{variant:"primary",size:"sm",loading:f,onClick:()=>{v()},"data-testid":"profile-save",children:s.save})]})]})}function lc({goal:n,canWrite:e,onChange:t,onRemove:i}){const s=n.status==="ACTIVE",r=s&&n.daysLeft!==null&&n.daysLeft<0,a=Ma({...n,title:null});return h.jsxs("li",{className:"flex flex-col gap-2.5 py-3.5","data-testid":`goal-${n.id}`,children:[h.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[h.jsxs("div",{className:"min-w-0",children:[h.jsx("p",{className:`text-[14px] font-medium ${s?"text-[var(--shapeiro-ink)]":"text-[var(--shapeiro-ink-muted)] line-through decoration-1"}`,children:Ma(n)}),h.jsxs("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:[ct.type[n.type],n.title&&n.type!=="CUSTOM"?` · ${a}`:""," · ",h.jsx("span",{className:r?"font-medium text-[var(--shapeiro-danger)]":"",children:sf(n)})]})]}),e&&h.jsxs("div",{className:"flex flex-wrap gap-1",children:[s?h.jsxs(h.Fragment,{children:[h.jsx(Pt,{size:"sm",variant:n.reached?"primary":"secondary",onClick:()=>t("ACHIEVED"),"data-testid":"goal-complete",children:ct.complete}),h.jsx(Pt,{size:"sm",variant:"ghost",onClick:()=>t("CANCELED"),children:ct.cancel})]}):h.jsx(Pt,{size:"sm",variant:"ghost",onClick:()=>t("ACTIVE"),children:ct.reopen}),h.jsx(Pt,{size:"sm",variant:"ghost",onClick:i,"aria-label":`${ct.remove}: ${Ma(n)}`,children:ct.remove})]})]}),n.type!=="CUSTOM"&&s&&h.jsxs("div",{className:"flex flex-col gap-1.5",children:[h.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-0.5 text-[12px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:[h.jsxs("span",{children:[ct.start,": ",n.startValue===null?ct.noData:Os(n.startValue,n.unit)]}),h.jsxs("span",{className:"font-medium text-[var(--shapeiro-ink)]","data-testid":"goal-current",children:[ct.now,": ",n.currentValue===null?ct.noData:Os(n.currentValue,n.unit)]}),h.jsxs("span",{children:[ct.target,": ",Os(n.targetValue,n.unit)]})]}),n.progressPercent!==null&&h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("div",{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":n.progressPercent,"aria-label":Ve(ct.progressLabel,{percent:n.progressPercent}),className:"flex min-w-0 flex-1",children:h.jsx(bu,{percent:n.progressPercent,size:"sm"})}),h.jsx("span",{className:"w-24 text-right text-[12px] tabular-nums text-[var(--shapeiro-ink-muted)]","data-testid":"goal-progress",children:Ve(ct.progressLabel,{percent:n.progressPercent})})]}),n.reached&&h.jsx("p",{className:"text-[12px] font-medium text-[var(--shapeiro-positive)]",children:ct.reached})]}),n.notes&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:n.notes})]})}function q0({memberId:n,data:e,onChanged:t}){const{user:i}=Qs(),s=Pi(i,Zn.WORKOUTS_WRITE),[r,a]=re.useState(!1),[o,l]=re.useState(null),[c,u]=re.useState(!1),[f,p]=re.useState(null),g=e.goals.filter(m=>m.status==="ACTIVE"),_=e.goals.filter(m=>m.status!=="ACTIVE");async function v(m,d){p(null);try{await ds.updateGoal(m.id,{status:d}),t()}catch(S){p(Un(S).message)}}return h.jsxs(mi,{testId:"progress-goals",className:"gap-2",children:[h.jsx(Fi,{icon:h.jsx(Ph,{size:16}),title:ct.title,hint:ct.hint,action:s?h.jsx(Pt,{variant:"primary",size:"sm",leftIcon:h.jsx(Su,{size:14}),onClick:()=>a(!0),"data-testid":"goal-add",children:ct.add}):void 0}),f&&h.jsx(er,{message:f}),e.goals.length===0&&h.jsx(aa,{text:ct.empty}),g.length>0&&h.jsx("ul",{className:"flex flex-col divide-y divide-[var(--shapeiro-border)]","aria-label":ct.active,"data-testid":"goals-active",children:g.map(m=>h.jsx(lc,{goal:m,canWrite:s,onChange:d=>{v(m,d)},onRemove:()=>l(m)},m.id))}),_.length>0&&h.jsxs("details",{className:"text-[13px]",children:[h.jsxs("summary",{className:"cursor-pointer select-none font-medium text-[var(--shapeiro-ink-muted)]",children:[ct.closed," (",_.length,")"]}),h.jsx("ul",{className:"flex flex-col divide-y divide-[var(--shapeiro-border)]","data-testid":"goals-closed",children:_.map(m=>h.jsx(lc,{goal:m,canWrite:s,onChange:d=>{v(m,d)},onRemove:()=>l(m)},m.id))})]}),h.jsx(tf,{open:r,memberId:n,records:e.records,onClose:()=>a(!1),onCreated:()=>{a(!1),t(ct.form.created)}}),h.jsx(Lh,{open:o!==null,tone:"danger",title:ct.removeTitle,description:ct.removeText,confirmLabel:ct.remove,loading:c,onCancel:()=>l(null),onConfirm:()=>{o&&(u(!0),ds.removeGoal(o.id).then(()=>{l(null),t()}).catch(m=>{l(null),p(Un(m).message)}).finally(()=>u(!1)))}})]})}function $0({data:n}){const e=n.frequency,t=Vt.frequency;return h.jsxs(mi,{testId:"progress-frequency",children:[h.jsx(Fi,{icon:h.jsx(Mu,{size:16}),title:t.title,hint:t.hint}),h.jsxs("div",{className:"grid grid-cols-2 gap-2.5 lg:grid-cols-4",children:[h.jsx(rr,{tint:"dark",art:"dumbbell",label:t.last30Sessions,value:String(e.sessionsLast30),testId:"stat-sessions"}),h.jsx(rr,{tint:"brand",art:"treadmill",label:t.last30CheckIns,value:String(e.checkInsLast30),testId:"stat-checkins"}),h.jsx(rr,{tint:"sand",art:"stopwatch",label:t.average,value:lo(e.averagePerWeek),hint:t.averageHint,testId:"stat-average"}),h.jsx(rr,{tint:"plain",art:"kettlebell",label:t.streak,value:e.weeksOnTarget===null?"—":String(e.weeksOnTarget),hint:e.weeksOnTarget===null?t.streakNone:Ve(t.streakOf,{count:n.profile.weeklyTarget??0}),testId:"stat-streak"})]}),e.weeks.some(i=>i.sessions||i.checkIns)?h.jsx(Zu,{weeks:e.weeks,target:n.profile.weeklyTarget}):h.jsx(aa,{text:t.empty}),h.jsxs("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:[Ve(t.lastSession,{date:e.lastSessionAt?io(e.lastSessionAt,n.timezone):t.never})," · ",Ve(t.lastCheckIn,{date:e.lastCheckInAt?io(e.lastCheckInAt,n.timezone):t.never})]})]})}function Y0({data:n}){return h.jsxs(mi,{testId:"progress-records",children:[h.jsx(Fi,{icon:h.jsx(Ph,{size:16}),title:Vt.records.title,hint:n.records.length?Vt.records.hint:void 0}),n.records.length===0?h.jsx(aa,{text:Vt.records.empty}):h.jsx("div",{className:"overflow-x-auto",children:h.jsxs("table",{className:"w-full text-[13px] tabular-nums",children:[h.jsx("thead",{children:h.jsxs("tr",{className:"text-left text-[12px] text-[var(--shapeiro-ink-muted)]",children:[h.jsx("th",{className:"py-1.5 pr-3 font-medium",children:Vt.records.exercise}),h.jsx("th",{className:"pr-3 font-medium",children:Vt.records.bestLoad}),h.jsx("th",{className:"pr-3 font-medium",children:Vt.records.best1Rm}),h.jsx("th",{className:"pr-3 font-medium",children:Vt.records.maxReps})]})}),h.jsx("tbody",{children:n.records.map(e=>h.jsxs("tr",{className:"border-t border-[var(--shapeiro-border)] text-[var(--shapeiro-ink)]","data-testid":`record-${e.exerciseId}`,children:[h.jsx("td",{className:"py-2 pr-3 font-medium",children:e.exerciseName}),h.jsx("td",{className:"pr-3",children:e.bestLoadKg===null?"—":h.jsx("span",{title:Lt(e.bestLoadOn),children:Ve(Vt.records.loadReps,{load:lo(e.bestLoadKg),reps:e.bestLoadReps??0})})}),h.jsx("td",{className:"pr-3",children:e.best1RmKg===null?"—":h.jsxs("span",{title:Lt(e.best1RmOn),children:[lo(e.best1RmKg)," kg"]})}),h.jsx("td",{className:"pr-3",children:e.maxReps})]},e.exerciseId))})]})})]})}function K0({data:n}){const e=n.loads,[t,i]=re.useState(e[0]?.exerciseId??"");re.useEffect(()=>{e.some(r=>r.exerciseId===t)||i(e[0]?.exerciseId??"")},[e,t]);const s=e.find(r=>r.exerciseId===t)??null;return h.jsxs(mi,{testId:"progress-loads",children:[h.jsx(Fi,{icon:h.jsx(yu,{size:16}),title:Vt.loads.title}),e.length===0?h.jsx(aa,{text:Vt.loads.empty}):h.jsxs(h.Fragment,{children:[h.jsx(hn,{label:Vt.loads.exercise,value:t,onChange:r=>i(r.target.value),"data-testid":"loads-exercise",children:e.map(r=>h.jsx("option",{value:r.exerciseId,children:r.exerciseName},r.exerciseId))}),s&&s.points.length>1?h.jsx(zh,{title:s.exerciseName,unit:"kg",dates:s.points.map(r=>r.date),series:[{key:"load",label:Vt.loads.maxLoad,short:Vt.loads.maxShort,color:"var(--shapeiro-series-1)",values:s.points.map(r=>r.maxLoadKg)},{key:"rm",label:Vt.loads.est1Rm,short:"1RM",color:"var(--shapeiro-series-2)",values:s.points.map(r=>r.est1RmKg)}]}):h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:Vt.loads.single})]})]})}const co=Qt.ops.assessments,Gn=co.form,Ci=n=>n==null?"":String(n).replace(".",","),cc=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ci(t)]));function Fs(n,e){return{assessedOn:n?.assessedOn??oa(),sex:n?.sex??e,weight:Ci(n?.weightKg),height:Ci(n?.heightCm),heartRate:Ci(n?.restingHeartRate),systolic:Ci(n?.systolic),diastolic:Ci(n?.diastolic),protocol:n?.protocol??"NONE",bodyFat:Ci(n?.bodyFatPercentInput),skinfolds:cc(n?.skinfolds??{}),measurements:cc(n?.measurements??{}),parq:n?.anamnesis.parq??Array.from({length:lu},()=>null),activity:n?.anamnesis.activityLevel??"",smoker:n?.anamnesis.smoker===null||!n?"":n.anamnesis.smoker?"yes":"no",texts:{goals:n?.anamnesis.goals??"",injuries:n?.anamnesis.injuries??"",diseases:n?.anamnesis.diseases??"",medications:n?.anamnesis.medications??"",surgeries:n?.anamnesis.surgeries??"",notes:n?.anamnesis.notes??""},notes:n?.notes??""}}const Ws=n=>{const e=(n??"").trim().replace(",",".");if(!e)return null;const t=Number(e);return Number.isFinite(t)?t:"invalid"};function ho(n){const e=n.parq.filter(c=>c!==null).length;if(e>0&&e<n.parq.length)return Ve(Gn.parqIncomplete,{missing:n.parq.length-e});const t={},i=[["weightKg",n.weight,Gn.weight],["heightCm",n.height,Gn.height],["restingHeartRate",n.heartRate,Gn.heartRate],["systolic",n.systolic,Gn.systolic],["diastolic",n.diastolic,Gn.diastolic],["bodyFatPercentInput",n.protocol==="BIOIMPEDANCE"?n.bodyFat:"",Gn.bodyFat]];for(const[c,u,f]of i){const p=Ws(u);if(p==="invalid")return Ve(Gn.invalidNumber,{field:f});t[c]=p}const s=(c,u,f)=>{const p={};for(const[g,_]of Object.entries(c)){if(f&&!f.includes(g))continue;const v=Ws(_);if(v==="invalid")return Ve(Gn.invalidNumber,{field:u[g]});v!==null&&(p[g]=v)}return p},r=n.protocol==="POLLOCK_3"||n.protocol==="POLLOCK_7"?rl[n.protocol][n.sex]:[],a=s(n.skinfolds,co.skinfold,r);if(typeof a=="string")return a;const o=s(n.measurements,co.site);if(typeof o=="string")return o;const l=c=>c===null?null:Math.round(c);return{assessedOn:n.assessedOn,sex:n.sex,weightKg:t.weightKg??null,heightCm:t.heightCm??null,restingHeartRate:l(t.restingHeartRate??null),systolic:l(t.systolic??null),diastolic:l(t.diastolic??null),protocol:n.protocol,bodyFatPercentInput:t.bodyFatPercentInput??null,skinfolds:a,measurements:o,anamnesis:{parq:n.parq.every(c=>c!==null)?n.parq:null,activityLevel:n.activity||null,smoker:n.smoker===""?null:n.smoker==="yes",goals:n.texts.goals||null,injuries:n.texts.injuries||null,diseases:n.texts.diseases||null,medications:n.texts.medications||null,surgeries:n.texts.surgeries||null,notes:n.texts.notes||null},notes:n.notes||null}}const rf=Oh(()=>Uh(()=>Promise.resolve().then(()=>Vd),void 0,import.meta.url).then(n=>n.BodyModel),{}),ya=Qt.mannequin,ur=n=>{const e=Number((n??"").trim().replace(",","."));return n&&Number.isFinite(e)&&e>0?e:null};function af({sex:n,height:e,weight:t,measurements:i,selected:s,view:r,regionLabel:a,onSelect:o,onUnavailable:l}){const c=Hh(),u=JSON.stringify([n,e,t,i]),[f,p]=re.useState(u);re.useEffect(()=>{const m=setTimeout(()=>p(u),350);return()=>clearTimeout(m)},[u]);const g=re.useMemo(()=>{if(!c)return null;const[m,d,S,A]=JSON.parse(f),y={};for(const R of Vs){const T=ur(A[R]);T!==null&&(y[R]=T)}return kh(c,{sex:m,heightCm:ur(d),weightKg:ur(S),bodyFatPercent:null,measurements:y}).shape},[c,f]),_=s?ur(i[ll[s]]):null,v=s?`${a(s)}${_!==null?` · ${_.toLocaleString("pt-BR")} cm`:""}`:null;return c===!1?h.jsx("p",{className:"absolute inset-0 flex items-center justify-center px-6 text-center text-[13px] text-[var(--shapeiro-ink-muted)]",children:ya.failed}):!c||!g?h.jsx("div",{className:"absolute inset-0 flex animate-pulse items-center justify-center rounded-[var(--shapeiro-radius-card)] bg-[var(--shapeiro-field)] text-[13px] text-[var(--shapeiro-ink-muted)]",children:ya.loading}):h.jsx(rf,{body:c,after:g,mode:"single",view:r,look:cu(n),selected:s,tapeLabel:v,topInset:16,label:ya.label,onSelect:o,onUnavailable:l})}const ft=Qt.ops.assessments,ot=ft.form,Qe=ft.wizard,zi=["anamnese","basicos","gordura","perimetros","conferir","fotos"],Di="font-display text-[17px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]",Wh="w-full rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] px-3.5 py-2.5 text-[14px] text-[var(--shapeiro-ink)] placeholder:text-[var(--shapeiro-ink-muted)] hover:border-[var(--shapeiro-border-strong)] focus:border-[var(--shapeiro-ink)] focus:bg-[var(--shapeiro-card)] focus:outline-none",of={critical:"bg-[var(--shapeiro-accent-bg)] text-[var(--shapeiro-accent)]",warning:"bg-[var(--shapeiro-warning-bg)] text-[var(--shapeiro-warning)]",info:"bg-[var(--shapeiro-field)] text-[var(--shapeiro-ink-soft)]"};function Z0({memberId:n}){const{user:e}=Qs();return Pi(e,Zn.ASSESSMENTS_WRITE)?n?h.jsx(hf,{memberId:n}):h.jsx(lf,{}):h.jsx(Sh,{permission:Zn.ASSESSMENTS_WRITE})}function lf(){const n=nl(),[e,t]=re.useState(""),i=re.useCallback(r=>il.list({q:e.trim()||void 0,pageSize:12},r),[e]),s=In(i,[e],!0);return h.jsxs("div",{className:"flex flex-col gap-5",children:[h.jsx("h1",{className:"font-display text-[26px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]",children:Qe.pickTitle}),h.jsxs(ol,{children:[h.jsx(nn,{label:Qe.pickSearch,value:e,onChange:r=>t(r.target.value),autoFocus:!0,"data-testid":"wizard-pick-search"}),h.jsx("ul",{className:"grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",children:(s.data?.items??[]).map(r=>h.jsx("li",{children:h.jsxs("button",{type:"button",onClick:()=>n.push(`/admin/avaliacoes/nova?aluno=${r.id}`),"data-testid":"wizard-pick-member",className:"flex w-full items-center gap-3 rounded-[14px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-3 py-2.5 text-left hover:bg-[var(--shapeiro-hover)]",children:[h.jsx(bh,{name:r.socialName||r.fullName,size:36}),h.jsx("span",{className:"min-w-0 truncate text-[14px] font-medium text-[var(--shapeiro-ink)]",children:r.socialName||r.fullName})]})},r.id))}),s.data&&s.data.items.length===0&&h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:Qe.pickEmpty})]})]})}function cf(n,e){const t=Fs(null,n?.sex??e);if(!n)return{...t,protocol:"POLLOCK_7"};const i=Fs(n,n.sex);return{...t,height:i.height,protocol:n.protocol,parq:i.parq,activity:i.activity,smoker:i.smoker,texts:i.texts}}function hf({memberId:n}){const e=nl(),{user:t}=Qs(),i=t?.organization.timezone,s=re.useCallback(ae=>il.detail(n,ae),[n]),r=In(s,[n],!0),a=re.useCallback(ae=>Tn.list(n,ae),[n]),o=In(a,[n],!0),l=Pi(t,Zn.WORKOUTS_READ),c=re.useCallback(ae=>ds.get(n,4,ae),[n]),u=In(c,[n],l),[f,p]=re.useState("anamnese"),[g,_]=re.useState(new Set(["anamnese"])),[v,m]=re.useState(null),[d,S]=re.useState(!1),[A,y]=re.useState(null),[R,T]=re.useState(!1),[x,E]=re.useState(null),[I,C]=re.useState({}),D=re.useRef(null),O=o.data?.items[0]??null,j=r.data?.member;re.useEffect(()=>{!v&&j&&o.data&&m(cf(o.data.items[0]??null,j.gender==="FEMALE"?"FEMALE":"MALE"))},[v,j,o.data]),re.useEffect(()=>{if(!d||A)return;const ae=me=>{me.preventDefault()};return window.addEventListener("beforeunload",ae),()=>window.removeEventListener("beforeunload",ae)},[d,A]);const P=j?.birthDate&&v?Th(j.birthDate,v.assessedOn):null,k=re.useMemo(()=>v?ho(v):null,[v]),$=re.useMemo(()=>!v||!k||typeof k=="string"?null:Ah({sex:v.sex,age:P,weightKg:k.weightKg??null,heightCm:k.heightCm??null,protocol:v.protocol,bodyFatPercentInput:k.bodyFatPercentInput??null,skinfolds:k.skinfolds??{},measurements:k.measurements??{}}),[v,k,P]);if(r.error||o.error)return h.jsx(Mh,{error:r.error??o.error,onRetry:()=>{r.reload(),o.reload()}});if(!r.data||!o.data||!v||!j)return h.jsx(yh,{});const V=j.socialName||j.fullName,se=u.data?.profile.goal??null,W=`/admin/alunos/${n}?aba=corpo`,K=zi.indexOf(f),J=(ae,me)=>{S(!0),m(ce=>ce&&{...ce,[ae]:me})},ee=ae=>{E(null),p(ae),_(me=>new Set(me).add(ae)),D.current?.scrollIntoView({behavior:"smooth",block:"start"})},fe=()=>{if(f==="basicos"){const ae=Ws(v.weight);if(ae===null||ae==="invalid"){E(ae==="invalid"?Ve(ot.invalidNumber,{field:ot.weight}):Qe.needWeight);return}}if(typeof k=="string"){E(k);return}ee(zi[K+1])};async function z(){if(!k||typeof k=="string"){E(typeof k=="string"?k:null);return}T(!0),E(null),C({});try{const ae=await Tn.create({...k,memberId:n});y(ae),S(!1),ee("fotos")}catch(ae){const me=Un(ae);C(me.fieldErrors),E(me.message)}finally{T(!1)}}const de=O?hu(O.assessedOn,oa(i)):null;return h.jsxs("div",{className:"flex flex-col gap-5",ref:D,children:[h.jsxs(tl,{href:`/admin/alunos/${n}`,className:"inline-flex w-fit items-center gap-1.5 text-[13px] text-[var(--shapeiro-ink-muted)] hover:text-[var(--shapeiro-ink)]",onClick:ae=>{d&&!A&&!window.confirm(Qe.leaveWarning)&&ae.preventDefault()},children:[h.jsx(Dh,{size:14})," ",Ve(Qe.backTo,{name:V})]}),h.jsxs("header",{className:"flex flex-wrap items-center gap-4",children:[h.jsx(bh,{name:V,size:52}),h.jsxs("div",{className:"min-w-0",children:[h.jsx("h1",{className:"font-display text-[26px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]","data-testid":"assessment-title",children:Ve(Qe.title,{name:V})}),h.jsxs("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:[O?Ve(Qe.previous,{date:Lt(O.assessedOn),days:de??0}):Qe.first,P!==null&&` · ${P} anos`]})]})]}),h.jsx("ol",{className:"flex w-full gap-1 overflow-x-auto rounded-full border border-[var(--shapeiro-border)] bg-[var(--shapeiro-tray)] p-1","aria-label":Ve(Qe.stepOf,{n:K+1,total:zi.length}),children:zi.map((ae,me)=>{const ce=A?ae!=="fotos":g.has(ae)&&me<K,ze=A?ae==="fotos":g.has(ae);return h.jsx("li",{className:"flex-1",children:h.jsxs("button",{type:"button",disabled:!ze,onClick:()=>ee(ae),"aria-current":f===ae?"step":void 0,"data-testid":`wizard-step-${ae}`,className:`flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors disabled:cursor-default ${f===ae?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":ze?"text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]":"text-[var(--shapeiro-ink-muted)] opacity-60"}`,children:[ce?h.jsx(al,{size:13}):h.jsx("span",{className:"tabular-nums",children:me+1}),Qe.steps[ae]]})},ae)})}),h.jsxs(ol,{children:[x&&h.jsx(er,{message:x}),f==="anamnese"&&h.jsx(df,{draft:v,set:J,previous:O}),f==="basicos"&&h.jsx(uf,{draft:v,set:J,previous:O,errors:I,bmi:$?.bmi??null}),f==="gordura"&&h.jsx(ff,{draft:v,set:J,previous:O,age:P,composition:$,goal:se}),f==="perimetros"&&h.jsx(gf,{draft:v,set:J,previous:O,goal:se}),f==="conferir"&&k&&typeof k!="string"&&h.jsx(xf,{draft:v,set:J,input:k,previous:O,composition:$,goal:se}),f==="fotos"&&A&&h.jsx(_f,{assessment:A,previous:O,onChange:y,onError:E}),h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-t border-[var(--shapeiro-border)] pt-4",children:[f!=="fotos"?h.jsx(Pt,{variant:"ghost",onClick:()=>ee(zi[K-1]),disabled:K===0,children:Qe.back}):h.jsx("span",{}),f==="conferir"&&h.jsx(Pt,{variant:"primary",loading:R,onClick:()=>{z()},"data-testid":"assessment-save",children:R?Qe.saving:Qe.save}),K<zi.indexOf("conferir")&&h.jsx(Pt,{variant:"primary",onClick:fe,"data-testid":"wizard-next",children:Qe.next}),f==="fotos"&&h.jsx(Pt,{variant:"primary",onClick:()=>e.push(W),"data-testid":"wizard-finish",children:A&&A.photos.length>0?Qe.finish:Qe.skipPhotos})]})]})]})}function Zr({value:n}){return n?h.jsx("span",{className:"text-[11px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:Ve(Qe.before,{value:n})}):null}function df({draft:n,set:e,previous:t}){const i=la({systolic:null,diastolic:null,restingHeartRate:null,parq:n.parq});return h.jsxs(ln,{className:"flex flex-col gap-4","data-testid":"wizard-anamnese",children:[h.jsx("h2",{className:Di,children:ot.sections.anamnesis}),t&&h.jsx("p",{className:"rounded-[12px] bg-[var(--shapeiro-field)] px-3 py-2 text-[13px] text-[var(--shapeiro-ink-soft)]",children:Ve(Qe.copiedAnamnesis,{date:Lt(t.assessedOn)})}),h.jsxs("fieldset",{className:"flex flex-col gap-2",children:[h.jsx("legend",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:ot.parqTitle}),ft.parq.map((s,r)=>h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-[var(--shapeiro-border)] pb-2 text-[13px] last:border-0",children:[h.jsxs("span",{className:"min-w-0 flex-1 text-[var(--shapeiro-ink)]",children:[r+1,". ",s]}),h.jsx("div",{role:"radiogroup","aria-label":`${r+1}. ${s}`,className:"flex gap-1",children:[!0,!1].map(a=>h.jsx("button",{type:"button",role:"radio","aria-checked":n.parq[r]===a,onClick:()=>e("parq",n.parq.map((o,l)=>l===r?a:o)),className:`h-8 rounded-full px-3 text-[12px] font-medium transition-colors ${n.parq[r]===a?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"border border-[var(--shapeiro-border)] text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]"}`,children:a?ot.yes:ot.no},String(a)))})]},r))]}),i.map(s=>h.jsx(js,{tone:s.tone,text:Qe.vital[s.code],testId:`vital-${s.code}`},s.code)),h.jsxs("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2",children:[["goals","injuries","diseases","medications","surgeries"].map(s=>h.jsxs("label",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:ot[s]}),h.jsx("textarea",{rows:2,maxLength:s==="goals"?500:1e3,value:n.texts[s],className:Wh,onChange:r=>e("texts",{...n.texts,[s]:r.target.value})})]},s)),h.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[h.jsxs(hn,{label:ot.activityLevel,value:n.activity,onChange:s=>e("activity",s.target.value),children:[h.jsx("option",{value:"",children:ot.activityNone}),Object.keys(ft.activity).map(s=>h.jsx("option",{value:s,children:ft.activity[s]},s))]}),h.jsxs(hn,{label:ot.smoker,value:n.smoker,onChange:s=>e("smoker",s.target.value),children:[h.jsx("option",{value:"",children:ot.activityNone}),h.jsx("option",{value:"yes",children:ot.yes}),h.jsx("option",{value:"no",children:ot.no})]})]})]})]})}function uf({draft:n,set:e,previous:t,errors:i,bmi:s}){const r=l=>{const c=Ws(l);return typeof c=="number"?c:null},a=la({systolic:r(n.systolic),diastolic:r(n.diastolic),restingHeartRate:r(n.heartRate),parq:null}),o=(l,c,u,f,p,g)=>h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx(nn,{label:l,inputMode:"decimal",value:n[c],error:g,onChange:_=>e(c,_.target.value),"data-testid":p}),h.jsx(Zr,{value:u!=null?`${Bn(u)}${f}`:null})]});return h.jsxs(ln,{className:"flex flex-col gap-4","data-testid":"wizard-basicos",children:[h.jsx("h2",{className:Di,children:Qe.steps.basicos}),h.jsxs("div",{className:"grid grid-cols-2 gap-3 md:grid-cols-4",children:[h.jsx(nn,{label:ot.assessedOn,type:"date",value:n.assessedOn,max:oa(),error:i.assessedOn,onChange:l=>e("assessedOn",l.target.value)}),h.jsx(hn,{label:ot.sex,hint:ot.sexHint,value:n.sex,onChange:l=>e("sex",l.target.value),children:wh.map(l=>h.jsx("option",{value:l,children:ft.sex[l]},l))}),o(ot.weight,"weight",t?.weightKg," kg","assessment-weight",i.weightKg),o(ot.height,"height",t?.heightCm," cm","assessment-height",i.heightCm),o(ot.heartRate,"heartRate",t?.restingHeartRate," bpm",void 0,i.restingHeartRate),o(ot.systolic,"systolic",t?.systolic,"",void 0,i.systolic),o(ot.diastolic,"diastolic",t?.diastolic,"",void 0,i.diastolic),h.jsx("div",{className:"flex items-end",children:s!==null&&h.jsx("span",{className:"rounded-full bg-[var(--shapeiro-field)] px-3 py-1.5 text-[13px] font-medium tabular-nums text-[var(--shapeiro-ink)]","data-testid":"wizard-bmi",children:Ve(Qe.bmiLive,{value:Bn(s)})})})]}),a.map(l=>h.jsx(js,{tone:l.tone,text:Qe.vital[l.code],testId:`vital-${l.code}`},l.code))]})}function ff({draft:n,set:e,previous:t,age:i,composition:s,goal:r}){const a=n.protocol==="POLLOCK_3"||n.protocol==="POLLOCK_7"?rl[n.protocol][n.sex]:[],o=!t||t.protocol===n.protocol;return h.jsxs(ln,{className:"flex flex-col gap-4","data-testid":"wizard-gordura",children:[h.jsx("h2",{className:Di,children:Qe.steps.gordura}),h.jsxs("div",{className:"grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]",children:[h.jsxs("div",{className:"flex flex-col gap-3",children:[h.jsx(hn,{label:ot.protocol,value:n.protocol,onChange:l=>e("protocol",l.target.value),"data-testid":"assessment-protocol",children:Rh.map(l=>h.jsx("option",{value:l,children:ft.protocol[l]},l))}),t&&!o&&t.protocol!=="NONE"&&h.jsx(js,{tone:"info",text:Ve(Qe.sameProtocol,{protocol:ft.protocol[t.protocol]})}),n.protocol==="NONE"&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:Qe.noProtocolHint}),n.protocol==="BIOIMPEDANCE"&&h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx(nn,{label:ot.bodyFat,inputMode:"decimal",value:n.bodyFat,onChange:l=>e("bodyFat",l.target.value)}),h.jsx(Zr,{value:t?.bodyFatPercentInput!=null?`${Bn(t.bodyFatPercentInput)}%`:null})]}),a.length>0&&h.jsxs("fieldset",{className:"flex flex-col gap-2",children:[h.jsx("legend",{className:"mb-1 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:ot.skinfoldsTitle}),h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:Qe.foldsHint}),i===null&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-accent)]",children:ot.needsAge}),h.jsx("div",{className:"grid grid-cols-2 gap-2.5 sm:grid-cols-3",children:Ch.filter(l=>a.includes(l)).map(l=>h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx(nn,{label:ft.skinfold[l],inputMode:"decimal",value:n.skinfolds[l]??"",onChange:c=>e("skinfolds",{...n.skinfolds,[l]:c.target.value}),"data-testid":`skinfold-${l}`}),h.jsx(Zr,{value:t?.skinfolds[l]!==void 0&&o?`${Bn(t.skinfolds[l])} mm`:null})]},l))})]})]}),h.jsx(pf,{composition:s,previous:o?t:null,goal:r})]})]})}function pf({composition:n,previous:e,goal:t}){const i=[[ft.stats.bodyFat,n?.bodyFatPercent,e?.composition.bodyFatPercent,"%","bodyFat",1],[ft.stats.leanMass,n?.leanMassKg,e?.composition.leanMassKg," kg","leanMass",1],[ft.stats.fatMass,n?.fatMassKg,e?.composition.fatMassKg," kg","fatMass",1],[ft.stats.bmi,n?.bmi,e?.composition.bmi,"","bmi",1],[ft.stats.whr,n?.waistHipRatio,e?.composition.waistHipRatio,"","waistHip",2]];return h.jsxs("div",{className:"rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] p-3.5","data-testid":"assessment-preview",children:[h.jsx("p",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:ot.resultTitle}),h.jsx("dl",{className:"grid grid-cols-2 gap-x-4 gap-y-3 text-[13px]",children:i.map(([s,r,a,o,l,c])=>h.jsxs("div",{children:[h.jsx("dt",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:s}),h.jsx("dd",{className:"font-semibold tabular-nums text-[var(--shapeiro-ink)]",children:r==null?"—":`${r.toLocaleString("pt-BR")}${o}`}),r!=null&&a!=null&&h.jsx("dd",{className:"text-[12px]",children:h.jsx(gs,{value:r-a,unit:o==="%"?"p.p.":o.trim(),digits:c,tone:xs(l,r-a,t)})})]},s))})]})}const mf=[...Eh];function gf({draft:n,set:e,previous:t,goal:i}){const[s,r]=re.useState(null),[a,o]=re.useState("front"),[l,c]=re.useState(!1),u=re.useCallback(()=>c(!0),[]),f=re.useRef({}),p=Vs.filter(_=>(n.measurements[_]??"").trim()!=="").length,g=_=>{r(_);const v=Us[_][0],m=v?f.current[v]:null;m?.scrollIntoView({behavior:"smooth",block:"center"}),m?.focus({preventScroll:!0})};return h.jsxs(ln,{className:"flex flex-col gap-4","data-testid":"wizard-perimetros",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[h.jsxs("div",{children:[h.jsx("h2",{className:Di,children:ot.sections.measurements}),h.jsxs("p",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:[ot.measurementsHint," ",Qe.tapRegion]})]}),h.jsx("span",{className:"rounded-full bg-[var(--shapeiro-field)] px-3 py-1 text-[12px] font-medium tabular-nums text-[var(--shapeiro-ink-soft)]","data-testid":"wizard-measures-count",children:Ve(Qe.measuresCount,{done:p,total:Vs.length})})]}),h.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]",children:[h.jsxs("div",{className:"flex flex-col gap-2 lg:sticky lg:top-4 lg:self-start",children:[h.jsx("div",{role:"group","aria-label":ft.dragHint,className:"flex w-fit gap-1 rounded-full border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] p-1",children:["front","side","back"].map(_=>h.jsx("button",{type:"button","aria-pressed":a===_,onClick:()=>o(_),className:`h-7 rounded-full px-3 text-[12px] font-medium ${a===_?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]"}`,children:ft.view[_]},_))}),h.jsx("div",{className:"relative min-h-[460px] sm:min-h-[540px]",children:l?h.jsx("p",{className:"absolute inset-0 flex items-center justify-center px-6 text-center text-[13px] text-[var(--shapeiro-ink-muted)]",children:ft.noWebgl}):h.jsx(af,{sex:n.sex,height:n.height,weight:n.weight,measurements:n.measurements,selected:s,view:a,regionLabel:_=>ft.region[_],onSelect:g,onUnavailable:u})}),h.jsx("p",{className:"text-[11px] text-[var(--shapeiro-ink-muted)]",children:ft.sideNote})]}),h.jsx("div",{className:"flex flex-col gap-2",children:mf.map(_=>h.jsxs("fieldset",{onFocus:()=>r(_),className:`flex flex-col gap-2 rounded-[14px] border px-3 py-2.5 transition-colors ${s===_?"border-[var(--shapeiro-ink)] bg-[var(--shapeiro-card)]":"border-[var(--shapeiro-border)]"}`,children:[h.jsx("legend",{className:"sr-only",children:ft.region[_]}),Us[_].length>1&&h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink)]",children:ft.region[_]}),h.jsx("div",{className:"grid grid-cols-2 gap-2.5",children:Us[_].map(v=>{const m=Ws(n.measurements[v]),d=t?.measurements[v];return h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx(nn,{ref:S=>{f.current[v]=S},label:ft.site[v],inputMode:"decimal",value:n.measurements[v]??"",onChange:S=>e("measurements",{...n.measurements,[v]:S.target.value}),"data-testid":`measure-${v}`}),h.jsxs("span",{className:"flex items-center justify-between gap-2 text-[11px]",children:[h.jsx(Zr,{value:d!==void 0?`${Bn(d)} cm`:null}),typeof m=="number"&&d!==void 0&&h.jsx(gs,{value:m-d,unit:"cm",tone:xs(v,m-d,i)})]})]},v)})})]},_))})]})]})}function xf({draft:n,set:e,input:t,previous:i,composition:s,goal:r}){const a=la({systolic:t.systolic??null,diastolic:t.diastolic??null,restingHeartRate:t.restingHeartRate??null,parq:n.parq}),o=du({assessedOn:t.assessedOn,weightKg:t.weightKg??null,heightCm:t.heightCm??null,protocol:t.protocol??"NONE",bodyFatPercent:s?.bodyFatPercent??null,measurements:t.measurements??{}},i?{assessedOn:i.assessedOn,weightKg:i.weightKg,heightCm:i.heightCm,protocol:i.protocol,bodyFatPercent:i.composition.bodyFatPercent,measurements:i.measurements}:null),l=u=>u?u.endsWith("_RIGHT")?ft.region[uu[u]].replace(/ direit[oa]$/,""):ft.site[u]:"",c=i?Object.entries(t.measurements??{}).filter(([u])=>i.measurements[u]!==void 0).map(([u,f])=>({site:u,delta:f-i.measurements[u]})).sort((u,f)=>Math.abs(f.delta)-Math.abs(u.delta)).slice(0,6):[];return h.jsxs("div",{className:"flex flex-col gap-4","data-testid":"wizard-conferir",children:[h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-2",children:[h.jsx("h2",{className:Di,children:Qe.resultTitle}),i&&h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:Ve(Qe.vsPrevious,{date:Lt(i.assessedOn)})})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-2.5 md:grid-cols-4",children:[h.jsx(fr,{label:ft.stats.weight,value:t.weightKg??null,before:i?.weightKg??null,unit:"kg",metric:"weight",goal:r,testId:"review-weight"}),h.jsx(fr,{label:ft.stats.bodyFat,value:s?.bodyFatPercent??null,before:i&&i.protocol===t.protocol?i.composition.bodyFatPercent:null,unit:"%",deltaUnit:"p.p.",metric:"bodyFat",goal:r,testId:"review-bodyfat"}),h.jsx(fr,{label:ft.stats.leanMass,value:s?.leanMassKg??null,before:i&&i.protocol===t.protocol?i.composition.leanMassKg:null,unit:"kg",metric:"leanMass",goal:r}),h.jsx(fr,{label:ft.stats.fatMass,value:s?.fatMassKg??null,before:i&&i.protocol===t.protocol?i.composition.fatMassKg:null,unit:"kg",metric:"fatMass",goal:r})]}),c.length>0&&h.jsx("ul",{className:"grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3",children:c.map(({site:u,delta:f})=>h.jsxs("li",{className:"flex items-center justify-between gap-2 border-b border-[var(--shapeiro-border)] py-1.5 text-[13px]",children:[h.jsx("span",{className:"text-[var(--shapeiro-ink)]",children:ft.site[u]}),h.jsx(gs,{value:f,unit:"cm",tone:xs(u,f,r)})]},u))})]}),h.jsxs(ln,{className:"flex flex-col gap-2","data-testid":"wizard-checks",children:[h.jsx("h2",{className:Di,children:Qe.checksTitle}),a.length+o.length===0?h.jsxs("p",{className:"inline-flex items-center gap-2 text-[13px] font-medium text-[var(--shapeiro-positive)]",children:[h.jsx(al,{size:14})," ",Qe.checksNone]}):h.jsxs(h.Fragment,{children:[a.map(u=>h.jsx(js,{tone:u.tone,text:Qe.vital[u.code],testId:`vital-${u.code}`},u.code)),o.map((u,f)=>h.jsx(js,{tone:u.tone,testId:`check-${u.code}`,text:Ve(Qe.consistency[u.code],{value:u.value!==void 0?`${u.value>0?"+":""}${Bn(u.value)}`:"",days:u.days??0,site:l(u.site)})},`${u.code}-${u.site??f}`))]})]}),h.jsx(ln,{className:"flex flex-col gap-2",children:h.jsxs("label",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:Di,children:Qe.notesLabel}),h.jsx("textarea",{rows:3,maxLength:2e3,value:n.notes,className:Wh,placeholder:Qe.notesPlaceholder,onChange:u=>e("notes",u.target.value)})]})})]})}function fr({label:n,value:e,before:t,unit:i,deltaUnit:s,metric:r,goal:a,testId:o}){return h.jsxs("div",{className:"flex flex-col gap-0.5 rounded-[12px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-3 py-2.5","data-testid":o,children:[h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:n}),h.jsx("span",{className:"text-[20px] font-semibold tabular-nums text-[var(--shapeiro-ink)]",children:e===null?"—":`${Bn(e)}${i==="%"?"%":` ${i}`}`}),e!==null&&t!==null&&h.jsx(gs,{value:e-t,unit:s??i,tone:xs(r,e-t,a),pill:!0})]})}function _f({assessment:n,previous:e,onChange:t,onError:i}){const[s,r]=re.useState(null),a=re.useRef({});async function o(l,c){if(c){if(i(null),!Yr.includes(c.type)||c.size>Nh){i(ot.photosHint);return}r(l);try{t(await Tn.addPhoto(n.id,l,c))}catch(u){i(Un(u).message)}finally{r(null)}}}return h.jsxs(ln,{className:"flex flex-col gap-4","data-testid":"wizard-fotos",children:[h.jsxs("p",{className:"inline-flex items-center gap-2 text-[14px] font-medium text-[var(--shapeiro-positive)]","data-testid":"wizard-saved",children:[h.jsx(al,{size:15})," ",Qe.savedTitle]}),h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:Qe.photosIntro}),h.jsx("div",{className:"grid grid-cols-1 gap-4 md:grid-cols-3",children:sl.map(l=>{const c=n.photos.find(f=>f.pose===l),u=e?.photos.find(f=>f.pose===l);return h.jsxs("div",{className:"flex flex-col gap-2","data-testid":`photo-${l}`,children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:ft.pose[l]}),h.jsxs("div",{className:`grid gap-1.5 ${u?"grid-cols-2":"grid-cols-1"}`,children:[u&&h.jsx(hc,{url:u.url,caption:Qe.previousPhoto}),h.jsx(hc,{url:c?.url,caption:Lt(n.assessedOn)})]}),h.jsx("input",{ref:f=>{a.current[l]=f},type:"file",accept:Yr.join(","),className:"sr-only","aria-label":`${ot.upload} — ${ft.pose[l]}`,"data-testid":`photo-input-${l}`,onChange:f=>{o(l,f.target.files?.[0]),f.target.value=""}}),h.jsx(Pt,{variant:"secondary",size:"sm",loading:s===l,leftIcon:h.jsx(Kr,{size:14}),onClick:()=>a.current[l]?.click(),children:s===l?ot.uploading:c?ot.replace:ot.upload})]},l)})})]})}function hc({url:n,caption:e}){return h.jsxs("div",{className:"flex flex-col gap-1",children:[h.jsx("div",{className:"flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[10px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)]",children:n?h.jsx("img",{src:ca(n),alt:e,className:"h-full w-full object-cover",referrerPolicy:"no-referrer"}):h.jsx(Kr,{size:20,className:"text-[var(--shapeiro-ink-muted)]"})}),h.jsx("span",{className:"text-center text-[11px] tabular-nums text-[var(--shapeiro-ink-muted)]",children:e})]})}function js({tone:n,text:e,testId:t}){return h.jsxs("p",{className:`flex items-start gap-2 rounded-[12px] px-3 py-2 text-[13px] font-medium ${of[n]}`,role:"status","data-testid":t,children:[h.jsx(Ih,{size:15,className:"mt-0.5 shrink-0"})," ",e]})}const Nt=Qt.ops.assessments,Et=Nt.sheet,Tt=Nt.form,ui="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--shapeiro-ink-muted)]",Gi="font-display text-[16px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]";function Vi({title:n,value:e,wide:t}){return h.jsxs("div",{className:`flex flex-col gap-1 ${t?"col-span-2":""}`,children:[h.jsx("span",{className:ui,children:n}),h.jsx("span",{className:"border-b border-dashed border-[var(--shapeiro-border-strong)] pb-1 text-[14px] font-medium text-[var(--shapeiro-ink)]",children:e})]})}function ba({rows:n,hasPrevious:e,goal:t,groupOf:i}){return h.jsxs("table",{className:"w-full table-fixed border-collapse text-[13.5px]",children:[h.jsx("thead",{children:h.jsxs("tr",{className:`border-y border-[var(--shapeiro-ink)] text-left ${ui}`,children:[h.jsx("th",{className:"py-2 pr-2",children:Et.columns.measure}),e&&h.jsx("th",{className:"w-[22%] py-2 pr-2 text-right",children:Et.columns.previous}),h.jsx("th",{className:"w-[22%] py-2 pr-2 text-right",children:Et.columns.current}),e&&h.jsx("th",{className:"w-[24%] py-2 text-right",children:Et.columns.change})]})}),h.jsx("tbody",{children:n.map((s,r)=>{const a=i?.(s)??null,o=a&&a!==(r>0?i?.(n[r-1]):null),l=s.prev!==null&&s.now!==null?s.now-s.prev:null,c=u=>u===null?"—":`${Bn(u,s.digits??1)}${s.unit==="%"?"%":s.unit?` ${s.unit}`:""}`;return[o?h.jsx("tr",{children:h.jsx("td",{colSpan:4,className:`pb-1 pt-3 ${ui}`,children:a})},`${s.key}-g`):null,h.jsxs("tr",{className:"border-b border-dashed border-[var(--shapeiro-border-strong)]","data-testid":`sheet-row-${s.key}`,children:[h.jsxs("td",{className:"py-2 pr-2 text-[var(--shapeiro-ink-soft)]",children:[s.name,s.extra]}),e&&h.jsx("td",{className:"py-2 pr-2 text-right tabular-nums text-[var(--shapeiro-ink-muted)]",children:c(s.prev)}),h.jsx("td",{className:"py-2 pr-2 text-right font-semibold tabular-nums text-[var(--shapeiro-ink)]",children:c(s.now)}),e&&h.jsx("td",{className:"py-2 text-right text-[12.5px]",children:l===null?h.jsx("span",{className:"text-[var(--shapeiro-ink-muted)]",children:"—"}):h.jsx(gs,{value:l,unit:s.unit==="%"?"p.p.":s.unit,digits:s.digits??1,tone:xs(s.metric,l,t)})})]},s.key)]})})]})}function pr({title:n,value:e,unit:t,prev:i,metric:s,goal:r,digits:a=1,note:o,testId:l}){const c=e!==null&&i!==null?e-i:null;return h.jsxs("div",{className:"flex flex-col gap-1 rounded-[18px] border border-[var(--shapeiro-border)] px-4 py-3","data-testid":l,children:[h.jsx("span",{className:ui,children:n}),h.jsxs("span",{className:"[font-family:var(--shapeiro-font-numeric)] text-[32px] font-bold leading-none tabular-nums text-[var(--shapeiro-ink)]",children:[e===null?"—":Bn(e,a),h.jsx("span",{className:"ml-1 text-[14px] text-[var(--shapeiro-ink-muted)]",children:e===null?"":t})]}),h.jsxs("span",{className:"min-h-[18px] text-[12px]",children:[c!==null&&h.jsx(gs,{value:c,unit:t==="%"?"p.p.":t,digits:a,tone:xs(s,c,r)}),o&&h.jsx("span",{className:"ml-1.5 text-[var(--shapeiro-ink-muted)]",children:o})]})]})}const vf={NECK:Tt.trunk,SHOULDERS:Tt.trunk,CHEST:Tt.trunk,WAIST:Tt.trunk,ABDOMEN:Tt.trunk,HIPS:Tt.trunk},Sf=n=>vf[n]??(/ARM|FOREARM/.test(n)?Tt.upper:Tt.lower);function Mf({assessment:n,previous:e,memberName:t,gymName:i,goal:s}){const r=n.composition,a=e?.composition??null,o=fu(r.bmi),l=pu(n.sex,r.waistHipRatio),c=la({systolic:n.systolic,diastolic:n.diastolic,restingHeartRate:n.restingHeartRate,parq:n.anamnesis.parq}),u=(n.anamnesis.parq??[]).map((d,S)=>d?S:-1).filter(d=>d>=0),f=[{key:"weight",name:Nt.stats.weight,metric:"weight",prev:e?.weightKg??null,now:n.weightKg,unit:"kg"},{key:"bodyFat",name:Nt.stats.bodyFat,metric:"bodyFat",prev:a?.bodyFatPercent??null,now:r.bodyFatPercent,unit:"%"},{key:"fatMass",name:Nt.stats.fatMass,metric:"fatMass",prev:a?.fatMassKg??null,now:r.fatMassKg,unit:"kg"},{key:"leanMass",name:Nt.stats.leanMass,metric:"leanMass",prev:a?.leanMassKg??null,now:r.leanMassKg,unit:"kg"},{key:"bmi",name:Nt.stats.bmi,metric:"bmi",prev:a?.bmi??null,now:r.bmi,unit:""},{key:"whr",name:Nt.stats.whr,metric:"waistHip",prev:a?.waistHipRatio??null,now:r.waistHipRatio,unit:"",digits:2,extra:l?h.jsx("span",{className:`mt-1 block w-fit whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${l==="HIGH"?"bg-[var(--shapeiro-accent-bg)] text-[var(--shapeiro-accent)]":"bg-[var(--shapeiro-positive-bg)] text-[var(--shapeiro-positive)]"}`,children:Et.whrRisk[l]}):null},{key:"folds",name:Et.skinfoldSum,metric:"fatMass",prev:a?.skinfoldSumMm??null,now:r.skinfoldSumMm,unit:"mm"}].filter(d=>d.now!==null||d.prev!==null),g=Vs.filter(d=>n.measurements[d]!==void 0||e?.measurements[d]!==void 0).map(d=>({key:d,name:Nt.site[d],metric:d,prev:e?.measurements[d]??null,now:n.measurements[d]??null,unit:"cm"})),_=Object.keys(Nt.skinfold).filter(d=>n.skinfolds[d]!==void 0),m=[[Tt.goals,n.anamnesis.goals],[Tt.injuries,n.anamnesis.injuries],[Tt.diseases,n.anamnesis.diseases],[Tt.medications,n.anamnesis.medications],[Tt.surgeries,n.anamnesis.surgeries],[Tt.activityLevel,n.anamnesis.activityLevel?Nt.activity[n.anamnesis.activityLevel]:null],[Tt.smoker,n.anamnesis.smoker===null?null:n.anamnesis.smoker?Tt.yes:Tt.no]].filter(([,d])=>d);return h.jsxs("article",{className:"assessment-sheet relative isolate overflow-hidden rounded-[24px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] px-5 py-6 sm:px-9 sm:py-8 print:rounded-none print:border-0 print:p-0","data-testid":"assessment-sheet",children:[h.jsx("span",{className:"pointer-events-none absolute -bottom-10 -right-8 -z-10 text-[var(--shapeiro-tint-brand-ink)] print:hidden",style:{opacity:.1},children:h.jsx(Eu,{name:"pulse",size:200,strokeWidth:1.4})}),h.jsxs("header",{className:"flex flex-wrap items-start justify-between gap-4 border-b-2 border-[var(--shapeiro-ink)] pb-4",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx(Kd,{className:"h-10 w-10 shrink-0 text-[var(--shapeiro-accent)]"}),h.jsxs("div",{children:[h.jsx("p",{className:"font-display text-[18px] font-semibold leading-tight tracking-[-0.01em] text-[var(--shapeiro-ink)]",children:i}),h.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--shapeiro-ink-muted)]",children:Et.eyebrow})]})]}),h.jsxs("div",{className:"text-right",children:[h.jsx("p",{className:"font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-[var(--shapeiro-ink)]",children:Ve(Tt.editTitle,{date:Lt(n.assessedOn)})}),h.jsx("span",{className:"mt-1 inline-block rounded-full bg-[var(--shapeiro-tint-brand)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--shapeiro-tint-brand-ink)]",children:Nt.protocol[n.protocol]})]})]}),h.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4",children:[h.jsx(Vi,{title:Et.member,value:t,wide:!0}),h.jsx(Vi,{title:Et.age,value:n.age===null?"—":Ve(Et.years,{count:n.age})}),h.jsx(Vi,{title:Et.sex,value:Nt.sex[n.sex]}),h.jsx(Vi,{title:Et.assessor,value:n.assessedByName??"—",wide:!0}),h.jsx(Vi,{title:Et.height,value:n.heightCm===null?"—":`${Bn(n.heightCm)} cm`}),h.jsx(Vi,{title:Et.comparedWith,value:e?Lt(e.assessedOn):Et.first})]}),h.jsxs("div",{className:"mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 print:grid-cols-4",children:[h.jsx(pr,{testId:"sheet-weight",title:Nt.stats.weight,value:n.weightKg,prev:e?.weightKg??null,unit:"kg",metric:"weight",goal:s}),h.jsx(pr,{testId:"sheet-bodyfat",title:Nt.stats.bodyFat,value:r.bodyFatPercent,prev:a?.bodyFatPercent??null,unit:"%",metric:"bodyFat",goal:s}),h.jsx(pr,{testId:"sheet-lean",title:Nt.stats.leanMass,value:r.leanMassKg,prev:a?.leanMassKg??null,unit:"kg",metric:"leanMass",goal:s}),h.jsx(pr,{testId:"sheet-bmi",title:Nt.stats.bmi,value:r.bmi,prev:a?.bmi??null,unit:"",metric:"bmi",goal:s,note:o?Et.bmiCategory[o]:null})]}),c.length>0&&h.jsx("ul",{className:"mt-5 flex flex-col gap-1.5","data-testid":"sheet-alerts",children:c.map(d=>h.jsxs("li",{className:`flex items-start gap-2 rounded-[12px] px-3 py-2 text-[13px] ${d.tone==="critical"?"bg-[var(--shapeiro-accent-bg)] text-[var(--shapeiro-accent)]":"bg-[var(--shapeiro-field)] text-[var(--shapeiro-ink-soft)]"}`,children:[h.jsx(Ih,{size:15,className:"mt-0.5 shrink-0"})," ",Nt.wizard.vital[d.code]]},d.code))}),h.jsxs("div",{className:"mt-7 grid grid-cols-1 gap-8 lg:grid-cols-2 print:grid-cols-2",children:[h.jsxs("section",{className:"flex flex-col gap-6",children:[f.length>0&&h.jsxs("div",{className:"break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Tt.sections.composition}),h.jsx(ba,{rows:f,hasPrevious:!!e,goal:s})]}),h.jsxs("div",{className:"break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Et.vitals}),h.jsxs("dl",{className:"grid grid-cols-2 gap-3 text-[13.5px]",children:[h.jsxs("div",{children:[h.jsx("dt",{className:ui,children:Et.heartRate}),h.jsx("dd",{className:"mt-0.5 font-semibold tabular-nums",children:n.restingHeartRate===null?"—":`${n.restingHeartRate} bpm`})]}),h.jsxs("div",{children:[h.jsx("dt",{className:ui,children:Et.bloodPressure}),h.jsx("dd",{className:"mt-0.5 font-semibold tabular-nums",children:n.systolic===null&&n.diastolic===null?"—":`${n.systolic??"—"}/${n.diastolic??"—"} mmHg`})]})]})]}),_.length>0&&h.jsxs("div",{className:"break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Tt.skinfoldsTitle}),h.jsx(ba,{hasPrevious:!!e,goal:s,rows:_.map(d=>({key:`fold-${d}`,name:Nt.skinfold[d],metric:"fatMass",prev:e?.skinfolds[d]??null,now:n.skinfolds[d]??null,unit:"mm"}))})]})]}),h.jsx("section",{className:"flex flex-col gap-6",children:g.length>0&&h.jsxs("div",{className:"break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Tt.sections.measurements}),h.jsx(ba,{rows:g,hasPrevious:!!e,goal:s,groupOf:d=>Sf(d.key)}),h.jsx("p",{className:"mt-2 text-[11.5px] text-[var(--shapeiro-ink-muted)]",children:Et.sidesNote})]})})]}),h.jsxs("section",{className:"mt-8 break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Tt.sections.anamnesis}),h.jsx("p",{className:"text-[13.5px] text-[var(--shapeiro-ink-soft)]","data-testid":"sheet-parq",children:n.anamnesis.parq===null?Et.parqMissing:u.length===0?Et.parqAllNo:Ve(Et.parqYes,{count:u.length})}),u.length>0&&h.jsx("ol",{className:"mt-1.5 flex list-none flex-col gap-1 text-[13px] text-[var(--shapeiro-ink-soft)]",children:u.map(d=>h.jsxs("li",{children:[h.jsxs("span",{className:"font-semibold",children:[d+1,"."]})," ",Nt.parq[d]]},d))}),m.length>0&&h.jsx("dl",{className:"mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 print:grid-cols-2",children:m.map(([d,S])=>h.jsxs("div",{children:[h.jsx("dt",{className:ui,children:d}),h.jsx("dd",{className:"mt-0.5 whitespace-pre-line text-[13.5px] text-[var(--shapeiro-ink)]",children:S})]},d))})]}),n.photos.length>0&&h.jsxs("section",{className:"mt-8 break-inside-avoid",children:[h.jsx("h3",{className:`${Gi} mb-2`,children:Tt.sections.photos}),h.jsx("div",{className:"grid grid-cols-3 gap-3",children:n.photos.map(d=>h.jsxs("figure",{className:"flex flex-col gap-1",children:[h.jsx("div",{className:"aspect-[3/4] overflow-hidden rounded-[14px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)]",children:h.jsx("img",{src:ca(d.url),alt:Nt.pose[d.pose],className:"h-full w-full object-cover",referrerPolicy:"no-referrer"})}),h.jsx("figcaption",{className:"text-[11.5px] text-[var(--shapeiro-ink-muted)]",children:Nt.pose[d.pose]})]},d.id))})]}),(n.notes||n.anamnesis.notes)&&h.jsxs("section",{className:"mt-8 break-inside-avoid rounded-[14px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] px-4 py-3 print:bg-transparent",children:[h.jsx("p",{className:ui,children:Tt.notes}),h.jsx("p",{className:"mt-1 whitespace-pre-line text-[13.5px] text-[var(--shapeiro-ink-soft)]",children:[n.anamnesis.notes,n.notes].filter(Boolean).join(`

`)})]}),h.jsx("footer",{className:"mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 print:grid-cols-2",children:[Et.assessorSignature,Et.memberSignature].map(d=>h.jsxs("div",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"h-8 border-b border-[var(--shapeiro-ink)]"}),h.jsx("span",{className:"text-[11px] text-[var(--shapeiro-ink-muted)]",children:d})]},d))})]})}const xt=Qt.ops.assessments,He=xt.form,yf=[{title:He.trunk,single:["NECK","SHOULDERS","CHEST","WAIST","ABDOMEN","HIPS"]},{title:He.upper,pairs:[[xt.pair.ARM_RELAXED,"ARM_RELAXED_RIGHT","ARM_RELAXED_LEFT"],[xt.pair.ARM_FLEXED,"ARM_FLEXED_RIGHT","ARM_FLEXED_LEFT"],[xt.pair.FOREARM,"FOREARM_RIGHT","FOREARM_LEFT"]]},{title:He.lower,pairs:[[xt.pair.THIGH,"THIGH_RIGHT","THIGH_LEFT"],[xt.pair.CALF,"CALF_RIGHT","CALF_LEFT"]]}],dc="w-full rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)] px-3.5 py-2.5 text-[14px] text-[var(--shapeiro-ink)] placeholder:text-[var(--shapeiro-ink-muted)] hover:border-[var(--shapeiro-border-strong)] focus:border-[var(--shapeiro-ink)] focus:bg-[var(--shapeiro-card)] focus:outline-none",Wi="font-display text-[17px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]";function J0({assessmentId:n,memberId:e}){const t=nl(),{user:i}=Qs(),s=Pi(i,Zn.ASSESSMENTS_READ),r=Pi(i,Zn.ASSESSMENTS_WRITE),a=re.useCallback(X=>Tn.get(n,X),[n]),o=In(a,[n],s&&!!n),l=o.data?.memberId??e??null,c=re.useCallback(X=>il.detail(l,X),[l]),u=In(c,[l],s&&!!l),f=re.useCallback(X=>Tn.list(l,X),[l]),p=In(f,[l],s&&!!l),g=re.useCallback(X=>ds.get(l,12,X),[l]),_=In(g,[l],s&&!!l&&Pi(i,Zn.WORKOUTS_READ)),v=i?.organization.branding.brandName||i?.organization.name||"",[m,d]=re.useState(n?"sheet":"edit"),[S,A]=re.useState(null),[y,R]=re.useState(null),[T,x]=re.useState({}),[E,I]=re.useState(null),[C,D]=re.useState(null),[O,j]=re.useState(!1),[P,k]=re.useState(null),[$,V]=re.useState(!1),se=re.useRef({}),W=u.data?.member,K=W?.gender==="FEMALE"?"FEMALE":"MALE";re.useEffect(()=>{o.data&&(A(o.data),R(Fs(o.data,o.data.sex)))},[o.data]),re.useEffect(()=>{!n&&W&&!y&&R(Fs(null,K))},[n,W,y,K]);const J=W?.birthDate&&y?Th(W.birthDate,y.assessedOn):null,ee=re.useMemo(()=>{if(!y)return null;const X=ho(y);return typeof X=="string"?null:Ah({sex:y.sex,age:J,weightKg:X.weightKg??null,heightCm:X.heightCm??null,protocol:y.protocol,bodyFatPercentInput:X.bodyFatPercentInput??null,skinfolds:X.skinfolds??{},measurements:X.measurements??{}})},[y,J]);if(!s)return h.jsx(Sh,{permission:Zn.ASSESSMENTS_READ});if(o.error||u.error)return h.jsx(Mh,{error:o.error??u.error,onRetry:()=>{o.reload(),u.reload()}});if(!y||!W||!l)return h.jsx(yh,{});const fe=W.socialName||W.fullName,z=S?(p.data?.items??[]).filter(X=>X.id!==S.id&&(X.assessedOn<S.assessedOn||X.assessedOn===S.assessedOn&&X.createdAt<S.createdAt)).sort((X,ue)=>X.assessedOn===ue.assessedOn?ue.createdAt.localeCompare(X.createdAt):ue.assessedOn.localeCompare(X.assessedOn))[0]??null:null,de=m==="sheet"&&S!==null,ae=`/admin/alunos/${l}?aba=corpo`,me=(X,ue)=>R(Ie=>Ie&&{...Ie,[X]:ue}),ce=!r,ze=y.protocol==="POLLOCK_3"||y.protocol==="POLLOCK_7"?rl[y.protocol][y.sex]:[];async function gt(){const X=ho(y);if(x({}),D(null),typeof X=="string"){I(X);return}I(null),j(!0);try{if(S){const ue=await Tn.save(S.id,X);A(ue),R(Fs(ue,ue.sex)),D(He.saved)}else{const ue=await Tn.create({...X,memberId:l});t.replace(`/admin/avaliacoes/${ue.id}?criada=1`)}}catch(ue){const Ie=Un(ue);x(Ie.fieldErrors),I(Ie.message)}finally{j(!1)}}async function Be(X,ue){if(!(!ue||!S)){if(I(null),D(null),!Yr.includes(ue.type)||ue.size>Nh){I(He.photosHint);return}k(X);try{A(await Tn.addPhoto(S.id,X,ue))}catch(Ie){I(Un(Ie).message)}finally{k(null)}}}const tt=(X,ue,Ie,lt={})=>h.jsx(nn,{label:X,inputMode:lt.mode??"decimal",value:ue,error:lt.error,onChange:bt=>Ie(bt.target.value),"data-testid":lt.testId});return h.jsxs("div",{className:"flex flex-col gap-5",children:[h.jsxs(tl,{href:ae,className:"inline-flex items-center gap-1.5 print:hidden text-[13px] text-[var(--shapeiro-ink-muted)] hover:text-[var(--shapeiro-ink)]",children:[h.jsx(Dh,{size:14})," ",xt.back]}),h.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-4 print:hidden",children:[h.jsxs("div",{children:[S&&h.jsx("p",{className:"text-[13px] font-medium text-[var(--shapeiro-ink-muted)]",children:fe}),h.jsx("h1",{className:"font-display text-[26px] font-semibold tracking-[-0.01em] text-[var(--shapeiro-ink)]","data-testid":"assessment-title",children:S?Ve(He.editTitle,{date:Lt(S.assessedOn)}):Ve(He.newTitle,{name:fe})})]}),S&&h.jsxs("div",{className:"flex flex-wrap gap-2",children:[de&&h.jsx(Pt,{variant:"secondary",onClick:()=>window.print(),"data-testid":"assessment-print",children:xt.sheet.print}),r&&(de?h.jsx(Pt,{variant:"primary",leftIcon:h.jsx(Tu,{size:14}),onClick:()=>d("edit"),"data-testid":"assessment-edit",children:xt.sheet.edit}):h.jsx(Pt,{variant:"secondary",onClick:()=>d("sheet"),"data-testid":"assessment-view-sheet",children:xt.sheet.view})),r&&!de&&h.jsx(Pt,{variant:"ghost",leftIcon:h.jsx($l,{size:14}),onClick:()=>V(!0),children:He.remove})]})]}),C&&h.jsx("div",{className:"print:hidden",children:h.jsx(Zd,{message:C,onDismiss:()=>D(null)})}),h.jsx(bf,{onShow:X=>{D(X),d("edit")}}),ce&&!de&&h.jsx("p",{className:"text-[13px] text-[var(--shapeiro-ink-muted)]",children:He.readOnly}),de?h.jsx(Mf,{assessment:S,previous:z,memberName:fe,gymName:v,goal:_.data?.profile.goal??null}):h.jsxs(ol,{children:[E&&h.jsx(er,{message:E}),h.jsxs("fieldset",{disabled:ce,className:"flex flex-col gap-4",children:[h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsx("h2",{className:Wi,children:He.sections.data}),h.jsxs("div",{className:"grid grid-cols-2 gap-3 md:grid-cols-4",children:[h.jsx(nn,{label:He.assessedOn,type:"date",value:y.assessedOn,max:oa(),error:T.assessedOn,onChange:X=>me("assessedOn",X.target.value)}),h.jsx(hn,{label:He.sex,hint:He.sexHint,value:y.sex,onChange:X=>me("sex",X.target.value),children:wh.map(X=>h.jsx("option",{value:X,children:xt.sex[X]},X))}),tt(He.weight,y.weight,X=>me("weight",X),{error:T.weightKg,testId:"assessment-weight"}),tt(He.height,y.height,X=>me("height",X),{error:T.heightCm,testId:"assessment-height"}),tt(He.heartRate,y.heartRate,X=>me("heartRate",X),{error:T.restingHeartRate,mode:"numeric"}),tt(He.systolic,y.systolic,X=>me("systolic",X),{error:T.systolic,mode:"numeric"}),tt(He.diastolic,y.diastolic,X=>me("diastolic",X),{error:T.diastolic,mode:"numeric"})]})]}),h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsx("h2",{className:Wi,children:He.sections.anamnesis}),h.jsxs("fieldset",{className:"flex flex-col gap-2",children:[h.jsx("legend",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:He.parqTitle}),xt.parq.map((X,ue)=>h.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-[var(--shapeiro-border)] pb-2 text-[13px] last:border-0",children:[h.jsxs("span",{className:"min-w-0 flex-1 text-[var(--shapeiro-ink)]",children:[ue+1,". ",X]}),h.jsx("div",{role:"radiogroup","aria-label":`${ue+1}. ${X}`,className:"flex gap-1",children:[!0,!1].map(Ie=>h.jsx("button",{type:"button",role:"radio","aria-checked":y.parq[ue]===Ie,onClick:()=>me("parq",y.parq.map((lt,bt)=>bt===ue?Ie:lt)),className:`h-8 rounded-full px-3 text-[12px] font-medium transition-colors ${y.parq[ue]===Ie?"bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"border border-[var(--shapeiro-border)] text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]"}`,children:Ie?He.yes:He.no},String(Ie)))})]},ue)),y.parq.some(X=>X===!0)&&h.jsx("p",{role:"status",className:"text-[13px] font-medium text-[var(--shapeiro-accent)]",children:He.parqWarning})]}),h.jsxs("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-2",children:[["goals","injuries","diseases","medications","surgeries"].map(X=>h.jsxs("label",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:He[X]}),h.jsx("textarea",{rows:2,maxLength:X==="goals"?500:1e3,value:y.texts[X],className:dc,onChange:ue=>me("texts",{...y.texts,[X]:ue.target.value})})]},X)),h.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[h.jsxs(hn,{label:He.activityLevel,value:y.activity,onChange:X=>me("activity",X.target.value),children:[h.jsx("option",{value:"",children:He.activityNone}),Object.keys(xt.activity).map(X=>h.jsx("option",{value:X,children:xt.activity[X]},X))]}),h.jsxs(hn,{label:He.smoker,value:y.smoker,onChange:X=>me("smoker",X.target.value),children:[h.jsx("option",{value:"",children:He.activityNone}),h.jsx("option",{value:"yes",children:He.yes}),h.jsx("option",{value:"no",children:He.no})]})]})]})]}),h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsx("h2",{className:Wi,children:He.sections.composition}),h.jsxs("div",{className:"grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",children:[h.jsxs("div",{className:"flex flex-col gap-3",children:[h.jsx(hn,{label:He.protocol,value:y.protocol,onChange:X=>me("protocol",X.target.value),"data-testid":"assessment-protocol",children:Rh.map(X=>h.jsx("option",{value:X,children:xt.protocol[X]},X))}),y.protocol==="BIOIMPEDANCE"&&tt(He.bodyFat,y.bodyFat,X=>me("bodyFat",X),{error:T.bodyFatPercentInput}),ze.length>0&&h.jsxs("fieldset",{className:"flex flex-col gap-2",children:[h.jsx("legend",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:He.skinfoldsTitle}),J===null&&h.jsx("p",{className:"text-[12px] text-[var(--shapeiro-accent)]",children:He.needsAge}),h.jsx("div",{className:"grid grid-cols-2 gap-2.5 sm:grid-cols-3",children:Ch.filter(X=>ze.includes(X)).map(X=>h.jsx(nn,{label:xt.skinfold[X],inputMode:"decimal",value:y.skinfolds[X]??"",onChange:ue=>me("skinfolds",{...y.skinfolds,[X]:ue.target.value}),"data-testid":`skinfold-${X}`},X))}),T.skinfolds&&h.jsx("p",{role:"alert",className:"text-[12px] text-[var(--shapeiro-accent)]",children:T.skinfolds})]})]}),h.jsxs("div",{className:"rounded-[var(--shapeiro-radius-control)] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-card)] p-3.5","data-testid":"assessment-preview",children:[h.jsx("p",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:He.resultTitle}),h.jsx("dl",{className:"grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]",children:[[xt.stats.bmi,ee?.bmi,""],[xt.stats.bodyFat,ee?.bodyFatPercent,"%"],[xt.stats.fatMass,ee?.fatMassKg," kg"],[xt.stats.leanMass,ee?.leanMassKg," kg"],[xt.stats.whr,ee?.waistHipRatio,""]].map(([X,ue,Ie])=>h.jsxs("div",{children:[h.jsx("dt",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:X}),h.jsx("dd",{className:"font-semibold tabular-nums text-[var(--shapeiro-ink)]",children:ue==null?"—":`${ue.toLocaleString("pt-BR")}${Ie}`})]},X))})]})]})]}),h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsxs("div",{children:[h.jsx("h2",{className:Wi,children:He.sections.measurements}),h.jsx("p",{className:"mt-0.5 text-[12px] text-[var(--shapeiro-ink-muted)]",children:He.measurementsHint})]}),yf.map(X=>h.jsxs("fieldset",{className:"flex flex-col gap-2",children:[h.jsx("legend",{className:"mb-2 text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:X.title}),X.single&&h.jsx("div",{className:"grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6",children:X.single.map(ue=>h.jsx(nn,{label:xt.site[ue],inputMode:"decimal",value:y.measurements[ue]??"",onChange:Ie=>me("measurements",{...y.measurements,[ue]:Ie.target.value}),"data-testid":`measure-${ue}`},ue))}),X.pairs&&h.jsx("div",{className:"grid grid-cols-1 gap-2.5 md:grid-cols-3",children:X.pairs.map(([ue,Ie,lt])=>h.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[h.jsx(nn,{label:`${ue} — ${xt.right}`,inputMode:"decimal",value:y.measurements[Ie]??"",onChange:bt=>me("measurements",{...y.measurements,[Ie]:bt.target.value}),"data-testid":`measure-${Ie}`}),h.jsx(nn,{label:`${ue} — ${xt.left}`,inputMode:"decimal",value:y.measurements[lt]??"",onChange:bt=>me("measurements",{...y.measurements,[lt]:bt.target.value}),"data-testid":`measure-${lt}`})]},Ie))})]},X.title)),T.measurements&&h.jsx("p",{role:"alert",className:"text-[12px] text-[var(--shapeiro-accent)]",children:T.measurements})]}),h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsx("h2",{className:Wi,children:He.notes}),h.jsx("textarea",{rows:2,maxLength:2e3,value:y.notes,className:dc,"aria-label":He.notes,onChange:X=>me("notes",X.target.value)})]})]}),h.jsxs(ln,{className:"flex flex-col gap-3",children:[h.jsxs("div",{children:[h.jsx("h2",{className:Wi,children:He.sections.photos}),h.jsx("p",{className:"mt-0.5 text-[12px] text-[var(--shapeiro-ink-muted)]",children:S?He.photosHint:He.photosAfterSave})]}),S&&h.jsx("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:sl.map(X=>{const ue=S.photos.find(Ie=>Ie.pose===X);return h.jsxs("div",{className:"flex flex-col gap-2","data-testid":`photo-${X}`,children:[h.jsx("span",{className:"text-[13px] font-medium text-[var(--shapeiro-ink-soft)]",children:xt.pose[X]}),h.jsx("div",{className:"flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[10px] border border-[var(--shapeiro-border)] bg-[var(--shapeiro-field)]",children:ue?h.jsx("img",{src:ca(ue.url),alt:xt.pose[X],className:"h-full w-full object-cover",referrerPolicy:"no-referrer"}):h.jsx(Kr,{size:20,className:"text-[var(--shapeiro-ink-muted)]"})}),r&&h.jsxs("div",{className:"flex gap-1.5",children:[h.jsx("input",{ref:Ie=>{se.current[X]=Ie},type:"file",accept:Yr.join(","),className:"sr-only","aria-label":`${He.upload} — ${xt.pose[X]}`,"data-testid":`photo-input-${X}`,onChange:Ie=>{Be(X,Ie.target.files?.[0]),Ie.target.value=""}}),h.jsx(Pt,{variant:"secondary",size:"sm",loading:P===X,leftIcon:h.jsx(Kr,{size:14}),onClick:()=>se.current[X]?.click(),children:P===X?He.uploading:ue?He.replace:He.upload}),ue&&h.jsx(Pt,{variant:"ghost",size:"sm","aria-label":`${He.removePhoto} — ${xt.pose[X]}`,onClick:()=>{Tn.removePhoto(S.id,ue.id).then(A).catch(Ie=>I(Un(Ie).message))},children:h.jsx($l,{size:14})})]})]},X)})})]}),r&&h.jsx("div",{className:"flex justify-end",children:h.jsx(Pt,{variant:"primary",loading:O,onClick:()=>{gt()},"data-testid":"assessment-save",children:O?He.saving:He.save})})]}),S&&h.jsx(Lh,{open:$,tone:"danger",title:Ve(He.removeTitle,{date:Lt(S.assessedOn)}),description:He.removeDescription,confirmLabel:He.remove,onCancel:()=>V(!1),onConfirm:()=>{Tn.remove(S.id).then(()=>t.push(ae)).catch(X=>{V(!1),I(Un(X).message)})}})]})}function bf({onShow:n}){return re.useEffect(()=>{const e=new URL(window.location.href);e.searchParams.get("criada")==="1"&&(n(He.created),e.searchParams.delete("criada"),window.history.replaceState(null,"",e.pathname+e.search))},[n]),null}const jh={MANNEQUIN:"#e6e0d6",LIGHT:"#f1d3bc",MEDIUM_LIGHT:"#ddb08b",MEDIUM:"#c2895f",TAN:"#95603f",DARK:"#5f3b2a"},Jr={BLACK:"#1d1f24",CORAL:"#d95838",BLUE:"#2f6f9f",GREEN:"#4f7a2a",LILAC:"#7a6cc9",SAND:"#e3dccf",MUSTARD:"#c9a227"};function Ef(n,e){const t=n.rest,i=T=>{const x=n.joint[T]*3;return[t[x],t[x+1],t[x+2]]},s=T=>i(T)[1],r=(T,x,E)=>T+(x-T)*E,a=(T,x)=>Math.hypot(T[0]-x[0],T[1]-x[1],T[2]-x[2]),o=(T,x,E)=>{const I=[E[0]-x[0],E[1]-x[1],E[2]-x[2]],C=I[0]**2+I[1]**2+I[2]**2;return Math.min(1,Math.max(0,((T[0]-x[0])*I[0]+(T[1]-x[1])*I[1]+(T[2]-x[2])*I[2])/C))},l=a(i("l-shoulder"),i("l-elbow")),c=a(i("l-elbow"),i("l-hand")),u=a(i("l-upper-leg"),i("l-knee")),f=a(i("l-knee"),i("l-ankle")),p={waist:r(s("pelvis"),s("spine-2"),.6),hem:.45*u},g={hem:s("pelvis")+.3,neck:r(s("spine-1"),s("l-shoulder"),.7),collar:.78,sleeve:.4*l,armhole:!1},_={hem:s("pelvis")+.3,neck:r(s("spine-1"),s("l-shoulder"),.6),collar:.85,sleeve:-1,armhole:!0},v={hem:r(s("spine-2"),s("spine-1"),.42),neck:r(s("spine-1"),s("l-shoulder"),.55),collar:.95,sleeve:-1,armhole:!0},m={TEE_SHORTS:{top:g,bottom:p},TANK_SHORTS:{top:_,bottom:p},TOP_LEGGINGS:{top:v,bottom:{waist:r(s("pelvis"),s("spine-2"),.75),hem:u+.88*f}},SHORTS:{top:null,bottom:p}}[e],d=s("neck"),S=i("neck")[2],A=i("l-shoulder")[0]*.62,y=r(s("spine-1"),s("l-shoulder"),.3),R=new Float32Array(n.nBody*2);for(let T=0;T<n.nBody;T+=1){const x=[t[T*3],t[T*3+1],t[T*3+2]],E=n.partNames[n.partOf[T]],I=E.endsWith("_l")?"l":"r";let C=-9,D=-9;if(E==="neck")m.top&&x[1]<d&&(C=m.top.neck-x[1]);else if(E==="torso"){if(m.top){const O=Math.hypot(x[0],x[2]-S)-m.top.collar-Math.max(0,x[2]-S)*.25;C=Math.min(x[1]-m.top.hem,Math.max(m.top.neck-x[1],O),d-.2-x[1]),m.top.armhole&&(C=Math.min(C,A-Math.abs(x[0])+Math.max(0,y-x[1])*2))}D=m.bottom.waist-x[1]}else if(E.startsWith("upperarm")||E.startsWith("forearm")){const O=E.startsWith("upperarm")?o(x,i(`${I}-shoulder`),i(`${I}-elbow`))*l:l+o(x,i(`${I}-elbow`),i(`${I}-hand`))*c;m.top&&(C=m.top.sleeve-O)}else if(E.startsWith("thigh")||E.startsWith("calf")){const O=E.startsWith("thigh")?o(x,i(`${I}-upper-leg`),i(`${I}-knee`))*u:u+o(x,i(`${I}-knee`),i(`${I}-ankle`))*f;D=m.bottom.hem-O}R[T*2]=C,R[T*2+1]=D}return R}const Vn=Qt.mannequin.look;function Ea({label:n,keys:e,hex:t,names:i,value:s,onChange:r,testId:a}){return h.jsxs("div",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:n}),h.jsx("div",{role:"radiogroup","aria-label":n,className:"flex flex-wrap gap-2","data-testid":a,children:e.map(o=>h.jsx("button",{type:"button",role:"radio","aria-checked":s===o,"aria-label":i[o],title:i[o],onClick:()=>r(o),className:`size-8 rounded-full border-2 border-[var(--shapeiro-card)] transition-shadow ${s===o?"shadow-[0_0_0_2px_var(--shapeiro-ink)]":"shadow-[0_0_0_1px_var(--shapeiro-border)]"}`,style:{background:t[o]},"data-value":o},o))})]})}function Q0({look:n,onChange:e}){return h.jsxs("div",{className:"flex flex-col gap-3","data-testid":"mannequin-look",children:[h.jsx(Ea,{label:Vn.skin,keys:mu,hex:jh,names:Vn.skins,value:n.skin,onChange:t=>e({...n,skin:t}),testId:"look-skin"}),h.jsxs("div",{className:"flex flex-col gap-1.5",children:[h.jsx("span",{className:"text-[12px] text-[var(--shapeiro-ink-muted)]",children:Vn.outfit}),h.jsx("div",{role:"radiogroup","aria-label":Vn.outfit,className:"flex flex-wrap gap-1.5","data-testid":"look-outfit",children:gu.map(t=>h.jsx("button",{type:"button",role:"radio","aria-checked":n.outfit===t,onClick:()=>e({...n,outfit:t}),"data-value":t,className:`h-8 rounded-full border px-3 text-[13px] transition-colors ${n.outfit===t?"border-[var(--shapeiro-ink)] bg-[var(--shapeiro-ink)] text-[var(--shapeiro-card)]":"border-[var(--shapeiro-border)] text-[var(--shapeiro-ink-soft)] hover:bg-[var(--shapeiro-hover)]"}`,children:Vn.outfits[t]},t))})]}),n.outfit!=="SHORTS"&&h.jsx(Ea,{label:Vn.top,keys:ql,hex:Jr,names:Vn.colors,value:n.top,onChange:t=>e({...n,top:t}),testId:"look-top"}),h.jsx(Ea,{label:Vn.bottom,keys:ql,hex:Jr,names:Vn.colors,value:n.bottom,onChange:t=>e({...n,bottom:t}),testId:"look-bottom"})]})}const cl="187",ls={ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tf=0,uc=1,Af=2,zr=1,wf=2,Ds=3,Ii=0,sn=1,Kn=2,cs=0,Bs=1,fc=2,pc=3,mc=4,Rf=5,rs=100,Cf=101,Nf=102,Pf=103,Lf=104,Df=200,If=201,Uf=202,Of=203,Xh=204,qh=205,Ff=206,Bf=207,kf=208,Hf=209,zf=210,Gf=211,Vf=212,Wf=213,jf=214,uo=0,fo=1,po=2,Xs=3,mo=4,go=5,xo=6,_o=7,hl=0,Xf=1,qf=2,Qn=0,$h=1,Yh=2,Kh=3,Zh=4,Jh=5,Qh=6,dl=7,ed=300,us=301,qs=302,Ta=303,Aa=304,vo=1e3,Jn=1001,So=1002,qt=1003,$f=1004,mr=1005,dn=1006,wa=1007,fi=1008,mn=1009,td=1010,nd=1011,$s=1012,ul=1013,kn=1014,wn=1015,Hn=1016,fl=1017,pl=1018,fs=1020,id=35902,sd=35899,rd=1021,ad=1022,On=1023,gi=1026,pi=1027,ml=1028,gl=1029,Ui=1030,xl=1031,_l=1033,Gr=33776,Vr=33777,Wr=33778,jr=33779,Mo=35840,yo=35841,bo=35842,Eo=35843,To=36196,Ao=37492,wo=37496,Ro=37488,Co=37489,Qr=37490,No=37491,Po=37808,Lo=37809,Do=37810,Io=37811,Uo=37812,Oo=37813,Fo=37814,Bo=37815,ko=37816,Ho=37817,zo=37818,Go=37819,Vo=37820,Wo=37821,jo=36492,Xo=36494,qo=36495,$o=36283,Yo=36284,ea=36285,Ko=36286,Yf=3200,ta=0,Kf=1,di="",_n="srgb",na="srgb-linear",ia="linear",mt="srgb",Ra=7680,Zf=519,Jf=512,Qf=513,ep=514,od=515,tp=516,np=517,ld=518,cd=519,ip=35044,gc="300 es",Rn=2e3,Ys=2001;function sp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){const n=sa("canvas");return n.style.display="block",n}const xc={};function _c(...n){const e="THREE."+n.shift();console.log(e,...n)}function hd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=hd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=hd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xr(...n){const e=n.join(" ");e in xc||(xc[e]=!0,Ge(...n))}function ap(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const op={[uo]:uo,[po]:xo,[mo]:mo,[Xs]:go,[fo]:fo,[xo]:po,[_o]:_o,[go]:Xs};class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vc=1234567;const ks=Math.PI/180,Ks=180/Math.PI;function _s(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function vl(n,e){return(n%e+e)%e}function lp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cp(n,e,t){return n!==e?(t-n)/(e-n):0}function Hs(n,e,t){return(1-t)*n+t*e}function hp(n,e,t,i){return Hs(n,e,1-Math.exp(-t*i))}function dp(n,e=1){return e-Math.abs(vl(n,e*2)-e)}function up(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mp(n,e){return n+Math.random()*(e-n)}function gp(n){return n*(.5-Math.random())}function xp(n){n!==void 0&&(vc=n);let e=vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(n){return n*ks}function vp(n){return n*Ks}function Sp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),p=a((e-i)/2),g=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*g,o*c);break;case"YXY":n.set(l*g,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*g,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(n,e){if(e.constructor===Float32Array)return n;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function fd(n,e){if(e.constructor===Float32Array)return n;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const pd={DEG2RAD:ks,RAD2DEG:Ks,generateUUID:_s,clamp:et,euclideanModulo:vl,mapLinear:lp,inverseLerp:cp,lerp:Hs,damp:hp,pingpong:dp,smoothstep:up,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:xp,degToRad:_p,radToDeg:vp,isPowerOfTwo:Sp,ceilPowerOfTwo:Mp,floorPowerOfTwo:dd,setQuaternionFromProperEuler:yp,normalize:fd,denormalize:ud},Pl=class Pl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pl.prototype.isVector2=!0;let Re=Pl;class xi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[a+0],g=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||l!==p||c!==g||u!==_){let m=l*p+c*g+u*_+f*v;m<0&&(p=-p,g=-g,_=-_,v=-v,m=-m);let d=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);d=Math.sin(d*S)/A,o=Math.sin(o*S)/A,l=l*d+p*o,c=c*d+g*o,u=u*d+_*o,f=f*d+v*o}else{l=l*d+p*o,c=c*d+g*o,u=u*d+_*o,f=f*d+v*o;const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],p=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*g-c*p,e[t+1]=l*_+u*p+c*f-o*g,e[t+2]=c*_+u*g+o*p-l*f,e[t+3]=u*_-o*f-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),p=l(i/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*u*f+c*g*_,this._y=c*g*f-p*u*_,this._z=c*u*_+p*g*f,this._w=c*u*f-p*g*_;break;case"YXZ":this._x=p*u*f+c*g*_,this._y=c*g*f-p*u*_,this._z=c*u*_-p*g*f,this._w=c*u*f+p*g*_;break;case"ZXY":this._x=p*u*f-c*g*_,this._y=c*g*f+p*u*_,this._z=c*u*_+p*g*f,this._w=c*u*f-p*g*_;break;case"ZYX":this._x=p*u*f-c*g*_,this._y=c*g*f+p*u*_,this._z=c*u*_-p*g*f,this._w=c*u*f+p*g*_;break;case"YZX":this._x=p*u*f+c*g*_,this._y=c*g*f+p*u*_,this._z=c*u*_-p*g*f,this._w=c*u*f-p*g*_;break;case"XZY":this._x=p*u*f-c*g*_,this._y=c*g*f-p*u*_,this._z=c*u*_+p*g*f,this._w=c*u*f+p*g*_;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=i+o+f;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>f){const g=2*Math.sqrt(1+i-o-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){const g=2*Math.sqrt(1+o-i-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+f-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ll=class Ll{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ll.prototype.isVector3=!0;let F=Ll;const Ca=new F,Sc=new xi,Dl=class Dl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],g=i[5],_=i[8],v=s[0],m=s[3],d=s[6],S=s[1],A=s[4],y=s[7],R=s[2],T=s[5],x=s[8];return r[0]=a*v+o*S+l*R,r[3]=a*m+o*A+l*T,r[6]=a*d+o*y+l*x,r[1]=c*v+u*S+f*R,r[4]=c*m+u*A+f*T,r[7]=c*d+u*y+f*x,r[2]=p*v+g*S+_*R,r[5]=p*m+g*A+_*T,r[8]=p*d+g*y+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*r,g=c*r-a*l,_=t*f+i*p+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=p*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dl.prototype.isMatrix3=!0;let Xe=Dl;const Na=new Xe,Mc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){const n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const st=bp();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class Ep{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ji===void 0&&(ji=sa("canvas")),ji.width=e.width,ji.height=e.height;const s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tp=0;class Ml{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ep.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Ap=0;const La=new F;class rn extends _i{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=Jn,s=Jn,r=dn,a=fi,o=On,l=mn,c=rn.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=_s(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ed;rn.DEFAULT_ANISOTROPY=1;const Il=class Il{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],g=l[5],_=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,y=(g+1)/2,R=(d+1)/2,T=(u+p)/4,x=(f+v)/4,E=(_+m)/4;return A>y&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-v)/S,this.z=(p-u)/S,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;let Ct=Il;class wp extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends wp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class md extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rp extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ra=class ra{constructor(e,t,i,s,r,a,o,l,c,u,f,p,g,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,p,g,_,v,m)}set(e,t,i,s,r,a,o,l,c,u,f,p,g,_,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=g,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ra().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=a*u,g=a*f,_=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=g+_*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,g=l*f,_=c*u,v=c*f;t[0]=p+v*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=g*o-_,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,g=l*f,_=c*u,v=c*f;t[0]=p-v*o,t[4]=-a*f,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,g=a*f,_=o*u,v=o*f;t[0]=l*u,t[4]=_*c-g,t[8]=p*c+v,t[1]=l*f,t[5]=v*c+p,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=v-p*f,t[8]=_*f+g,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*f+_,t[10]=p-v*f}else if(e.order==="XZY"){const p=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+v,t[5]=a*u,t[9]=g*f-_,t[2]=_*f-g,t[6]=o*u,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Np)}lookAt(e,t,i){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ai.crossVectors(i,fn),ai.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ai.crossVectors(i,fn)),ai.normalize(),gr.crossVectors(fn,ai),s[0]=ai.x,s[4]=gr.x,s[8]=fn.x,s[1]=ai.y,s[5]=gr.y,s[9]=fn.y,s[2]=ai.z,s[6]=gr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],g=i[13],_=i[2],v=i[6],m=i[10],d=i[14],S=i[3],A=i[7],y=i[11],R=i[15],T=s[0],x=s[4],E=s[8],I=s[12],C=s[1],D=s[5],O=s[9],j=s[13],P=s[2],k=s[6],$=s[10],V=s[14],se=s[3],W=s[7],K=s[11],J=s[15];return r[0]=a*T+o*C+l*P+c*se,r[4]=a*x+o*D+l*k+c*W,r[8]=a*E+o*O+l*$+c*K,r[12]=a*I+o*j+l*V+c*J,r[1]=u*T+f*C+p*P+g*se,r[5]=u*x+f*D+p*k+g*W,r[9]=u*E+f*O+p*$+g*K,r[13]=u*I+f*j+p*V+g*J,r[2]=_*T+v*C+m*P+d*se,r[6]=_*x+v*D+m*k+d*W,r[10]=_*E+v*O+m*$+d*K,r[14]=_*I+v*j+m*V+d*J,r[3]=S*T+A*C+y*P+R*se,r[7]=S*x+A*D+y*k+R*W,r[11]=S*E+A*O+y*$+R*K,r[15]=S*I+A*j+y*V+R*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],g=e[14],_=e[3],v=e[7],m=e[11],d=e[15],S=l*g-c*p,A=o*g-c*f,y=o*p-l*f,R=a*g-c*u,T=a*p-l*u,x=a*f-o*u;return t*(v*S-m*A+d*y)-i*(_*S-m*R+d*T)+s*(_*A-v*R+d*x)-r*(_*y-v*T+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],g=e[11],_=e[12],v=e[13],m=e[14],d=e[15],S=t*o-i*a,A=t*l-s*a,y=t*c-r*a,R=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=u*v-f*_,I=u*m-p*_,C=u*d-g*_,D=f*m-p*v,O=f*d-g*v,j=p*d-g*m,P=S*j-A*O+y*D+R*C-T*I+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return e[0]=(o*j-l*O+c*D)*k,e[1]=(s*O-i*j-r*D)*k,e[2]=(v*x-m*T+d*R)*k,e[3]=(p*T-f*x-g*R)*k,e[4]=(l*C-a*j-c*I)*k,e[5]=(t*j-s*C+r*I)*k,e[6]=(m*y-_*x-d*A)*k,e[7]=(u*x-p*y+g*A)*k,e[8]=(a*O-o*C+c*E)*k,e[9]=(i*C-t*O-r*E)*k,e[10]=(_*T-v*y+d*S)*k,e[11]=(f*y-u*T-g*S)*k,e[12]=(o*I-a*D-l*E)*k,e[13]=(t*D-i*I+s*E)*k,e[14]=(v*A-_*R-m*S)*k,e[15]=(u*R-f*A+p*S)*k,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,p=r*c,g=r*u,_=r*f,v=a*u,m=a*f,d=o*f,S=l*c,A=l*u,y=l*f,R=i.x,T=i.y,x=i.z;return s[0]=(1-(v+d))*R,s[1]=(g+y)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(g-y)*T,s[5]=(1-(p+d))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(_+A)*x,s[9]=(m-S)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length();const o=Xi.set(s[4],s[5],s[6]).length(),l=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,u=1/o,f=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,t.setFromRotationMatrix(yn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),g=(i+s)/(i-s);let _,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Rn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ys)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),g=-(i+s)/(i-s);let _,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Rn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ys)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ra.prototype.isMatrix4=!0;let _t=ra;const Xi=new F,yn=new _t,Cp=new F(0,0,0),Np=new F(1,1,1),ai=new F,gr=new F,fn=new F,bc=new _t,Ec=new xi;class ti{constructor(e=0,t=0,i=0,s=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pp=0;const Tc=new F,qi=new xi,Wn=new _t,xr=new F,As=new F,Lp=new F,Dp=new xi,Ac=new F(1,0,0),wc=new F(0,1,0),Rc=new F(0,0,1),Cc={type:"added"},Ip={type:"removed"},$i={type:"childadded",child:null},Da={type:"childremoved",child:null};class Wt extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new F,t=new ti,i=new xi,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Xe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xr.copy(e):xr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(As,xr,this.up):Wn.lookAt(xr,As,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Wn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),$i.child=e,this.dispatchEvent($i),$i.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.DEFAULT_UP=new F(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class os extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Up={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&p>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new os;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=vl(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ua(a,r,e+1/3),this.g=Ua(a,r,e),this.b=Ua(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=gd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return st.workingToColorSpace(Zt.copy(this),e),Math.round(et(Zt.r*255,0,255))*65536+Math.round(et(Zt.g*255,0,255))*256+Math.round(et(Zt.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Zt.copy(this),t);const i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=_n){st.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,s=Zt.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(_r);const i=Hs(oi.h,_r.h,t),s=Hs(oi.s,_r.s,t),r=Hs(oi.l,_r.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new $e;$e.NAMES=gd;class xd extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new F,jn=new F,Oa=new F,Xn=new F,Yi=new F,Ki=new F,Nc=new F,Fa=new F,Ba=new F,ka=new F,Ha=new Ct,za=new Ct,Ga=new Ct;class An{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),jn.subVectors(i,t),Oa.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(jn),l=bn.dot(Oa),c=jn.dot(jn),u=jn.dot(Oa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,g=(c*l-o*u)*p,_=(a*u-o*l)*p;return r.set(1-g-_,_,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ha.setScalar(0),za.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ha,r.x),a.addScaledVector(za,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),jn.subVectors(e,t),bn.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),bn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return An.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Yi.subVectors(s,i),Ki.subVectors(r,i),Fa.subVectors(e,i);const l=Yi.dot(Fa),c=Ki.dot(Fa);if(l<=0&&c<=0)return t.copy(i);Ba.subVectors(e,s);const u=Yi.dot(Ba),f=Ki.dot(Ba);if(u>=0&&f<=u)return t.copy(s);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Yi,a);ka.subVectors(e,r);const g=Yi.dot(ka),_=Ki.dot(ka);if(_>=0&&g<=_)return t.copy(r);const v=g*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ki,o);const m=u*_-g*f;if(m<=0&&f-u>=0&&g-_>=0)return Nc.subVectors(r,s),o=(f-u)/(f-u+(g-_)),t.copy(s).addScaledVector(Nc,o);const d=1/(m+v+p);return a=v*d,o=p*d,t.copy(i).addScaledVector(Yi,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vr.copy(i.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),Sr.subVectors(this.max,ws),Zi.subVectors(e.a,ws),Ji.subVectors(e.b,ws),Qi.subVectors(e.c,ws),li.subVectors(Ji,Zi),ci.subVectors(Qi,Ji),Ti.subVectors(Zi,Qi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ti.z,Ti.y,li.z,0,-li.x,ci.z,0,-ci.x,Ti.z,0,-Ti.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ti.y,Ti.x,0];return!Va(t,Zi,Ji,Qi,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Zi,Ji,Qi,Sr))?!1:(Mr.crossVectors(li,ci),t=[Mr.x,Mr.y,Mr.z],Va(t,Zi,Ji,Qi,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,vr=new Bi,Zi=new F,Ji=new F,Qi=new F,li=new F,ci=new F,Ti=new F,ws=new F,Sr=new F,Mr=new F,Ai=new F;function Va(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ai.fromArray(n,r);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),u=i.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const It=new F,yr=new Re;let Op=0;class cn extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ip,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ud(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.array)}}class _d extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vd extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class an extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Fp=new Bi,Rs=new F,Wa=new F;class tr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Fp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Wa)),this.expandByPoint(Rs.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bp=0;const xn=new _t,ja=new Wt,es=new F,pn=new Bi,Cs=new Bi,Gt=new F;class Cn extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?vd:_d)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(pn.min,Cs.min),pn.expandByPoint(Gt),Gt.addVectors(pn.max,Cs.max),pn.expandByPoint(Gt)):(pn.expandByPoint(Cs.min),pn.expandByPoint(Cs.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gt.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Gt.add(es)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;const u=new F,f=new F,p=new F,g=new Re,_=new Re,v=new Re,m=new F,d=new F;function S(I,C,D){c[I]=c[C]=c[D]=1,u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),p.fromBufferAttribute(i,D),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),f.sub(u),p.sub(u),_.sub(g),v.sub(g);const O=1/(_.x*v.y-v.x*_.y);isFinite(O)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-_.y).multiplyScalar(O),d.copy(p).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(O),o[I].add(m),o[C].add(m),o[D].add(m),l[I].add(d),l[C].add(d),l[D].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,C=A.length;I<C;++I){const D=A[I],O=D.start,j=D.count;for(let P=O,k=O+j;P<k;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new F,R=new F,T=new F,x=new F;function E(I){T.fromBufferAttribute(s,I),x.copy(T);const C=o[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),R.crossVectors(x,C);const O=R.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,C=i.count;I<C;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let p=0,g=e.count;p<g;p+=3){const _=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u);let g=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let d=0;d<u;d++)p[_++]=c[g++]}return new cn(p,u,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const p=c[u],g=e(p,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let p=0,g=f.length;p<g;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xa=new F,kp=new F,Hp=new Xe;class Yn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Xa.subVectors(i,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Xa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zp=0;class vs extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Bs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $n=new F,qa=new F,br=new F,Er=new F;class bl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qa.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(br),o=Er.dot(this.direction),l=-Er.dot(br),c=Er.lengthSq(),u=Math.abs(1-a*a);let f,p,g,_;if(u>0)if(f=a*l-o,p=a*o-l,_=r*u,f>=0)if(p>=-_)if(p<=_){const v=1/u;f*=v,p*=v,g=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),g=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qa).addScaledVector(br,p),g}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);const i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,p=e.y-a.y,g=e.z-a.z,_=t.x-a.x,v=t.y-a.y,m=t.z-a.z,d=i.x-a.x,S=i.y-a.y,A=i.z-a.z,y=Math.abs(l),R=Math.abs(c),T=Math.abs(u);let x,E,I,C,D,O,j,P,k,$,V,se;if(y>=R&&y>=T?(I=l,O=f,k=_,se=d,l>=0?(x=c,E=u,C=p,D=g,j=v,P=m,$=S,V=A):(x=u,E=c,C=g,D=p,j=m,P=v,$=A,V=S)):R>=T?(I=c,O=p,k=v,se=S,c>=0?(x=u,E=l,C=g,D=f,j=m,P=_,$=A,V=d):(x=l,E=u,C=f,D=g,j=_,P=m,$=d,V=A)):(I=u,O=g,k=m,se=A,u>=0?(x=l,E=c,C=f,D=p,j=_,P=v,$=d,V=S):(x=c,E=l,C=p,D=f,j=v,P=_,$=S,V=d)),I===0)return null;const W=x/I,K=E/I,J=1/I,ee=C-W*O,fe=D-K*O,z=j-W*k,de=P-K*k,ae=$-W*se,me=V-K*se,ce=ae*de-me*z,ze=ee*me-fe*ae,gt=z*fe-de*ee;if(s){if(ce<0||ze<0||gt<0)return null}else if((ce<0||ze<0||gt<0)&&(ce>0||ze>0||gt>0))return null;const Be=ce+ze+gt;if(Be===0)return null;const tt=J*(ce*O+ze*k+gt*se);return(Be>0?tt<0:tt>0)?null:this.at(tt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qr extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pc=new _t,wi=new bl,Tr=new tr,Lc=new F,Ar=new F,wr=new F,Rr=new F,$a=new F,Cr=new F,Dc=new F,Nr=new F;class Ut extends Wt{constructor(e=new Cn,t=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&($a.fromBufferAttribute(f,e),a?Cr.addScaledVector($a,u):Cr.addScaledVector($a.sub(t),u))}t.add(Cr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Tr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Tr,Lc)===null||wi.origin.distanceToSquared(Lc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Pc),!(i.boundingBox!==null&&wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const m=p[_],d=a[m.materialIndex],S=Math.max(m.start,g.start),A=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=S,R=A;y<R;y+=3){const T=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);s=Pr(this,d,e,i,c,u,f,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let m=_,d=v;m<d;m+=3){const S=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);s=Pr(this,a,e,i,c,u,f,S,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const m=p[_],d=a[m.materialIndex],S=Math.max(m.start,g.start),A=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let y=S,R=A;y<R;y+=3){const T=y,x=y+1,E=y+2;s=Pr(this,d,e,i,c,u,f,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let m=_,d=v;m<d;m+=3){const S=m,A=m+1,y=m+2;s=Pr(this,a,e,i,c,u,f,S,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Gp(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:n}}function Pr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ar),n.getVertexPosition(l,wr),n.getVertexPosition(c,Rr);const u=Gp(n,e,t,i,Ar,wr,Rr,Dc);if(u){const f=new F;An.getBarycoord(Dc,Ar,wr,Rr,f),s&&(u.uv=An.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(u.uv1=An.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(u.normal=An.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new F,materialIndex:0};An.getNormal(Ar,wr,Rr,p.normal),u.face=p,u.barycoord=f}return u}class Sd extends rn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=qt,u=qt,f,p){super(null,a,o,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new _t,Uc=new _t,Lr=[],Oc=new Bi,Vp=new _t,Ns=new Ut,Ps=new tr;class Wp extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Oc.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Oc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Ps.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Uc.multiplyMatrices(i,ts),Ns.matrixWorld=Uc,Ns.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,t.push(l)}Lr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(s*this.count),s,this.count,ml,wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ri=new tr,jp=new Re(.5,.5),Dr=new F;class Zs{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],g=r[7],_=r[8],v=r[9],m=r[10],d=r[11],S=r[12],A=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,g-u,d-_,R-S).normalize(),s[1].setComponents(c+a,g+u,d+_,R+S).normalize(),s[2].setComponents(c+o,g+f,d+v,R+A).normalize(),s[3].setComponents(c-o,g-f,d-v,R-A).normalize(),i)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,g-p,d-m,R-y).normalize();else if(s[4].setComponents(c-l,g-p,d-m,R-y).normalize(),t===Rn)s[5].setComponents(c+l,g+p,d+m,R+y).normalize();else if(t===Ys)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=jp.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fc=new _t;class El{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new El().copy(this)}}class Md extends rn{constructor(e=[],t=us,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ps extends rn{constructor(e,t,i=kn,s,r,a,o=qt,l=qt,c,u=gi,f=1){if(u!==gi&&u!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yd extends ps{constructor(e,t=kn,i=us,s,r,a=qt,o=qt,l,c=gi){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bd extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ss extends Cn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let p=0,g=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(u,3)),this.setAttribute("uv",new an(f,2));function _(v,m,d,S,A,y,R,T,x,E,I){const C=y/x,D=R/E,O=y/2,j=R/2,P=T/2,k=x+1,$=E+1;let V=0,se=0;const W=new F;for(let K=0;K<$;K++){const J=K*D-j;for(let ee=0;ee<k;ee++){const fe=ee*C-O;W[v]=fe*S,W[m]=J*A,W[d]=P,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[d]=T>0?1:-1,u.push(W.x,W.y,W.z),f.push(ee/x),f.push(1-K/E),V+=1}}for(let K=0;K<E;K++)for(let J=0;J<x;J++){const ee=p+J+k*K,fe=p+J+k*(K+1),z=p+(J+1)+k*(K+1),de=p+(J+1)+k*K;l.push(ee,fe,de),l.push(fe,z,de),se+=6}o.addGroup(g,se,I),g+=se,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tl extends Cn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,u=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const g=i+f/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new an(a,3)),this.setAttribute("normal",new an(o,3)),this.setAttribute("uv",new an(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],p=i[s+1]-u,g=(a-u)/p;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,s=[],r=[],a=[],o=new F,l=new _t;for(let g=0;g<=e;g++){const _=g/e;s[g]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(et(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,_))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(et(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ed extends ni{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*u-g*f+this.aX,c=p*f+g*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xp extends Ed{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,g*=u,s(a,o,p,g)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Bc=new F,kc=new F,Ya=new Al,Ka=new Al,Za=new Al;class Td extends ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(kc.subVectors(s[0],s[1]).add(s[0]),c=kc);const f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),g),v=Math.pow(f.distanceToSquared(p),g),m=Math.pow(p.distanceToSquared(u),g);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Ya.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,_,v,m),Ka.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,_,v,m),Za.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,_,v,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Ka.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Za.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(Ya.calc(l),Ka.calc(l),Za.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function qp(n,e){const t=1-n;return t*t*e}function $p(n,e){return 2*(1-n)*n*e}function Yp(n,e){return n*n*e}function zs(n,e,t,i){return qp(n,e)+$p(n,t)+Yp(n,i)}function Kp(n,e){const t=1-n;return t*t*t*e}function Zp(n,e){const t=1-n;return 3*t*t*n*e}function Jp(n,e){return 3*(1-n)*n*n*e}function Qp(n,e){return n*n*n*e}function Gs(n,e,t,i,s){return Kp(n,e)+Zp(n,t)+Jp(n,i)+Qp(n,s)}class em extends ni{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tm extends ni{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y),Gs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nm extends ni{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends ni{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends ni{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ad extends ni{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y),zs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rm extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Hc(o,l.x,c.x,u.x,f.x),Hc(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Re().fromArray(s))}return this}}var am=Object.freeze({__proto__:null,ArcCurve:Xp,CatmullRomCurve3:Td,CubicBezierCurve:em,CubicBezierCurve3:tm,EllipseCurve:Ed,LineCurve:nm,LineCurve3:im,QuadraticBezierCurve:sm,QuadraticBezierCurve3:Ad,SplineCurve:rm});class da extends Cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,p=t/l,g=[],_=[],v=[],m=[];for(let d=0;d<u;d++){const S=d*p-a;for(let A=0;A<c;A++){const y=A*f-r;_.push(y,-S,0),v.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){const A=S+c*d,y=S+c*(d+1),R=S+1+c*(d+1),T=S+1+c*d;g.push(A,y,T),g.push(y,R,T)}this.setIndex(g),this.setAttribute("position",new an(_,3)),this.setAttribute("normal",new an(v,3)),this.setAttribute("uv",new an(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}class wl extends Cn{constructor(e=new Ad(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Re;let u=new F;const f=[],p=[],g=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new an(f,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(g,2));function v(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),S(),d()}function m(A){u=e.getPointAt(A/t,u);const y=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){const x=T/s*Math.PI*2,E=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+E*R.x,l.y=I*y.y+E*R.y,l.z=I*y.z+E*R.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){const R=(s+1)*(A-1)+(y-1),T=(s+1)*A+(y-1),x=(s+1)*A+y,E=(s+1)*(A-1)+y;_.push(R,T,E),_.push(T,x,E)}}function S(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)c.x=A/t,c.y=y/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wl(new am[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ms(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(zc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(zc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function tn(n){const e={};for(let t=0;t<n.length;t++){const i=ms(n[t]);for(const s in i)e[s]=i[s]}return e}function zc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function om(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const lm={clone:ms,merge:tn};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class dm extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zo extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class um extends vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fm extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pm extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rl extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mm extends Rl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ja=new _t,Gc=new F,Vc=new F;class Rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ir=new F,Ur=new xi,Nn=new F;class Cd extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ir,Ur,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Ur,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ir,Ur,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Ur,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hi=new F,Wc=new Re,jc=new Re;class vn extends Cd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,jc),t.subVectors(jc,Wc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gm extends Rd{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class xm extends Rl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nd extends Cd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _m extends Rd{constructor(){super(new Nd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vm extends Rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ns=-90,is=1;class Jo extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ns,is,e,t);s.layers=this.layers,this.add(s);const r=new vn(ns,is,e,t);r.layers=this.layers,this.add(r);const a=new vn(ns,is,e,t);a.layers=this.layers,this.add(a);const o=new vn(ns,is,e,t);o.layers=this.layers,this.add(o);const l=new vn(ns,is,e,t);l.layers=this.layers,this.add(l);const c=new vn(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Sm extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Xc=new _t;class Mm{constructor(e,t,i=0,s=1/0){this.ray=new bl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,i=[]){return Qo(e,this,i,t),i.sort(qc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qo(e[s],this,i,t);return i.sort(qc),i}}function qc(n,e){return n.distance-e.distance}function Qo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Qo(r[a],e,t,!0)}}class $c{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ym extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Yc(n,e,t,i){const s=bm(i);switch(t){case rd:return n*e;case ml:return n*e/s.components*s.byteLength;case gl:return n*e/s.components*s.byteLength;case Ui:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case ad:return n*e*3/s.components*s.byteLength;case On:return n*e*4/s.components*s.byteLength;case _l:return n*e*4/s.components*s.byteLength;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case Eo:return Math.max(n,16)*Math.max(e,8)/4;case Mo:case bo:return Math.max(n,8)*Math.max(e,8)/2;case To:case Ao:case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wo:case Qr:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jo:case Xo:case qo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $o:case Yo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ea:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(n){switch(n){case mn:case td:return{byteLength:1,components:1};case $s:case nd:case Hn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case kn:case ul:case wn:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);function Pd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Em(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<f.length;g++){const _=f[p],v=f[g];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,f[p]=v)}f.length=p+1;for(let g=0,_=f.length;g<_;g++){const v=f[g];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,bg=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,zx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Kx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:wm,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Nm,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Im,begin_vertex:Um,beginnormal_vertex:Om,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:jm,color_pars_vertex:Xm,color_vertex:qm,common:$m,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Km,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Qm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:Sg,lights_physical_fragment:Mg,lights_physical_pars_fragment:yg,lights_fragment_begin:bg,lights_fragment_maps:Eg,lights_fragment_end:Tg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Ng,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Og,morphinstance_vertex:Fg,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:Hg,morphtarget_vertex:zg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:jg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Qg,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:dx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:_x,transmission_pars_fragment:vx,uv_pars_fragment:Sx,uv_pars_vertex:Mx,uv_vertex:yx,worldpos_vertex:bx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:wx,cube_vert:Rx,cube_frag:Cx,depth_vert:Nx,depth_frag:Px,distance_vert:Lx,distance_frag:Dx,equirect_vert:Ix,equirect_frag:Ux,linedashed_vert:Ox,linedashed_frag:Fx,meshbasic_vert:Bx,meshbasic_frag:kx,meshlambert_vert:Hx,meshlambert_frag:zx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Wx,meshnormal_frag:jx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:$x,meshphysical_frag:Yx,meshtoon_vert:Kx,meshtoon_frag:Zx,points_vert:Jx,points_frag:Qx,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},Te={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ln={basic:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:tn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:tn([Te.lights,Te.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ln.physical={uniforms:tn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Or={r:0,b:0,g:0},s_=new _t,Ld=new Xe;Ld.set(-1,0,0,0,1,0,0,0,1);function r_(n,e,t,i,s,r){const a=new $e(0);let o=s===!0?0:1,l,c,u=null,f=0,p=null;function g(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const y=S.backgroundBlurriness>0;A=e.get(A,y)}return A}function _(S){let A=!1;const y=g(S);y===null?m(a,o):y&&y.isColor&&(m(y,1),A=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,A){const y=g(A);y&&y.isCubeTexture?(c===void 0&&(c=new Ut(new Ss(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:ms(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=st.getTransfer(y.colorSpace)!==mt,(u!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ut(new da(2,2),new Oi({name:"BackgroundMaterial",uniforms:ms(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(Or,wd(n)),t.buffers.color.setClear(Or.r,Or.g,Or.b,A,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:_,addToRenderList:v,dispose:d}}function a_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(D,O,j,P,k){let $=!1;const V=f(D,P,j,O);r!==V&&(r=V,c(r.object)),$=g(D,P,j,k),$&&_(D,P,j,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(D,O,j,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function f(D,O,j,P){const k=P.wireframe===!0;let $=i[O.id];$===void 0&&($={},i[O.id]=$);const V=D.isInstancedMesh===!0?D.id:0;let se=$[V];se===void 0&&(se={},$[V]=se);let W=se[j.id];W===void 0&&(W={},se[j.id]=W);let K=W[k];return K===void 0&&(K=p(l()),W[k]=K),K}function p(D){const O=[],j=[],P=[];for(let k=0;k<t;k++)O[k]=0,j[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:j,attributeDivisors:P,object:D,attributes:{},index:null}}function g(D,O,j,P){const k=r.attributes,$=O.attributes;let V=0;const se=j.getAttributes();for(const W in se)if(se[W].location>=0){const J=k[W];let ee=$[W];if(ee===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),J===void 0||J.attribute!==ee||ee&&J.data!==ee.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function _(D,O,j,P){const k={},$=O.attributes;let V=0;const se=j.getAttributes();for(const W in se)if(se[W].location>=0){let J=$[W];J===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));const ee={};ee.attribute=J,J&&J.data&&(ee.data=J.data),k[W]=ee,V++}r.attributes=k,r.attributesNum=V,r.index=P}function v(){const D=r.newAttributes;for(let O=0,j=D.length;O<j;O++)D[O]=0}function m(D){d(D,0)}function d(D,O){const j=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;j[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),k[D]!==O&&(n.vertexAttribDivisor(D,O),k[D]=O)}function S(){const D=r.newAttributes,O=r.enabledAttributes;for(let j=0,P=O.length;j<P;j++)O[j]!==D[j]&&(n.disableVertexAttribArray(j),O[j]=0)}function A(D,O,j,P,k,$,V){V===!0?n.vertexAttribIPointer(D,O,j,k,$):n.vertexAttribPointer(D,O,j,P,k,$)}function y(D,O,j,P){v();const k=P.attributes,$=j.getAttributes(),V=O.defaultAttributeValues;for(const se in $){const W=$[se];if(W.location>=0){let K=k[se];if(K===void 0&&(se==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),se==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const J=K.normalized,ee=K.itemSize,fe=e.get(K);if(fe===void 0)continue;const z=fe.buffer,de=fe.type,ae=fe.bytesPerElement,me=de===n.INT||de===n.UNSIGNED_INT||K.gpuType===ul;if(K.isInterleavedBufferAttribute){const ce=K.data,ze=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,gt=K.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Be=0;Be<W.locationSize;Be++)d(W.location+Be,ce.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<W.locationSize;Be++)m(W.location+Be);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Be=0;Be<W.locationSize;Be++)A(W.location+Be,ee/W.locationSize,de,J,ze*ae,(gt+ee/W.locationSize*Be)*ae,me)}else{if(K.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)d(W.location+ce,K.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ce=0;ce<W.locationSize;ce++)A(W.location+ce,ee/W.locationSize,de,J,ee*ae,ee/W.locationSize*ce*ae,me)}}else if(V!==void 0){const J=V[se];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(W.location,J);break;case 3:n.vertexAttrib3fv(W.location,J);break;case 4:n.vertexAttrib4fv(W.location,J);break;default:n.vertexAttrib1fv(W.location,J)}}}}S()}function R(){I();for(const D in i){const O=i[D];for(const j in O){const P=O[j];for(const k in P){const $=P[k];for(const V in $)u($[V].object),delete $[V];delete P[k]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const O=i[D.id];for(const j in O){const P=O[j];for(const k in P){const $=P[k];for(const V in $)u($[V].object),delete $[V];delete P[k]}}delete i[D.id]}function x(D){for(const O in i){const j=i[O];for(const P in j){const k=j[P];if(k[D.id]===void 0)continue;const $=k[D.id];for(const V in $)u($[V].object),delete $[V];delete k[D.id]}}}function E(D){for(const O in i){const j=i[O],P=D.isInstancedMesh===!0?D.id:0,k=j[P];if(k!==void 0){for(const $ in k){const V=k[$];for(const se in V)u(V[se].object),delete V[se];delete k[$]}delete j[P],Object.keys(j).length===0&&delete i[O]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function o_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==On&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==wn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,maxSamples:R,samples:T}}function c_(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Yn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const g=f.length!==0||p||i!==0||s;return s=p,i=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,g){const _=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const S=r?0:i,A=S*4;let y=d.clippingState||null;l.value=y,y=u(_,p,A,g);for(let R=0;R!==A;++R)y[R]=t[R];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,g,_){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const d=g+v*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,y=g;A!==v;++A,y+=4)a.copy(f[A]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Cl extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Md(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:cs});r.uniforms.tEquirect.value=t;const a=new Ut(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=dn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Kc=256,h_=3,d_=20,Dd=256,Id=16,u_=3,f_=new F,p_=new $e;class Js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jo(1,10,null),this._boxMesh=new Ut(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=f_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(p_));const m=new Jo(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=_,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kc,dd(e))}_fromTexture(e,t){e.mapping===us||e.mapping===qs?this._setSize(e.image.length===0?Kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Zc(e,!1,!1),i=Math.log2(e)-h_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m_(),this._integrationMaterial=g_());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let a=0;a<=i;a++){const o=Js.lodToRoughness(a,i);if(a>i-u_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x_());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Zc(n,e,t){return new Cl(n,{minFilter:fi,generateMipmaps:e,type:Hn,colorSpace:na,depthBuffer:t})}function nr(n,e,t){return new Oi({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:sn,blending:cs,depthTest:!1,depthWrite:!1})}function m_(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g_(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x_(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jc(){return nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qc(){return nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function __(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,g=!1){return p==null?null:g?a(p):r(p)}function r(p){if(p&&p.isTexture){const g=p.mapping;if(g===Ta||g===Aa)if(e.has(p)){const _=e.get(p).texture;return o(_,p.mapping)}else{const _=p.image;if(_&&_.height>0){const v=new Cl(_.height);return v.fromEquirectangularTexture(n,p),e.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const g=p.mapping,_=g===Ta||g===Aa,v=g===us||g===qs;if(_||v){let m=t.get(p);const d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Js(n)),m=_?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{const S=p.image;return _&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Js(n)),m=_?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function o(p,g){return g===Ta?p.mapping=us:g===Aa&&(p.mapping=qs),p}function l(p){let g=0;const _=6;for(let v=0;v<_;v++)p[v]!==void 0&&g++;return g===_}function c(p){const g=p.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function u(p){const g=p.target;g.removeEventListener("dispose",u);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function v_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Xr("WebGLRenderer: "+i+" extension not supported."),s}}}function S_(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const v=r.get(_);v&&(e.remove(v),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(_){const v=_.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(_){const v=_.index,m=_.attributes.position;let d=0;if(m===void 0)return;const S=v!==null?v.array.length:m.array.length/3-1,A=m.count>=65535?vd:_d,y=new A(Math.ceil(S/3)*6,1),R=y.array;if(v!==null){const x=v.array;d=v.version;for(let E=0,I=0;E<S;E+=3){const C=x[E+0],D=x[E+1],O=x[E+2];R[I++]=C,R[I++]=D,R[I++]=D,R[I++]=O,R[I++]=O,R[I++]=C}}else{d=m.version;for(let x=0,E=0;x<S;x+=3){const I=x+0,C=x+1,D=x+2;R[E++]=I,R[E++]=C,R[E++]=C,R[E++]=D,R[E++]=D,R[E++]=I}}y.version=d;const T=r.get(_);T&&e.remove(T),r.set(_,y)}function p(_){const v=r.get(_);if(v){const m=_.index;m!==null&&v.version<m.version&&f(_)}else f(_);return r.get(_)}function g(){for(const _ in s){const v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:p,dispose:g}}function M_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let v=0;for(let m=0;m<g;m++)v+=p[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function y_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b_(n,e,t){const i=new WeakMap,s=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;g===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let y=o.attributes.position.count*A,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*R*4*f),x=new md(T,y,R,f);x.type=wn,x.needsUpdate=!0;const E=A*4;for(let C=0;C<f;C++){const D=m[C],O=d[C],j=S[C],P=y*R*4*C;for(let k=0;k<D.count;k++){const $=k*E;g===!0&&(s.fromBufferAttribute(D,k),T[P+$+0]=s.x,T[P+$+1]=s.y,T[P+$+2]=s.z,T[P+$+3]=0),_===!0&&(s.fromBufferAttribute(O,k),T[P+$+4]=s.x,T[P+$+5]=s.y,T[P+$+6]=s.z,T[P+$+7]=0),v===!0&&(s.fromBufferAttribute(j,k),T[P+$+8]=s.x,T[P+$+9]=s.y,T[P+$+10]=s.z,T[P+$+11]=j.itemSize===4?s.w:1)}}p={count:f,texture:x,size:new Re(y,R)},i.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function E_(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return p}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const T_={[$h]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function A_(n,e,t,i,s,r){const a=new Fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Cn;u.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new an([0,2,0,0,2,0],2));const f=new dm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ut(u,f),g=new Nd(-1,1,1,-1,0,1);let _=null,v=null,m=!1,d,S=null,A=[],y=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),l!==null&&l.setSize(R,T);for(let x=0;x<A.length;x++){const E=A[x];E.setSize&&E.setSize(R,T)}},this.setEffects=function(R){A=R,y=A.length>0&&A[0].isRenderPass===!0;const T=a.width,x=a.height;A.length>0&&o===null&&(o=new Fn(T,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(T,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&A.some(I=>I.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ps(T,x),r===!0&&(c.format=pi,c.type=fs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let I=0;I<A.length;I++){const C=A[I];C.setSize&&C.setSize(T,x),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,T){if(m||R.toneMapping===Qn&&A.length===0)return!1;if(S=T,T!==null){const x=T.width,E=T.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return y===!1&&R.setRenderTarget(a),d=R.toneMapping,R.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(R,T){R.toneMapping=d,m=!0;let x=a,E=o;for(let I=0;I<A.length;I++){const C=A[I];C.enabled!==!1&&(C.render(R,E,x,T),C.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(_!==R.outputColorSpace||v!==R.toneMapping){_=R.outputColorSpace,v=R.toneMapping,f.defines={},st.getTransfer(_)===mt&&(f.defines.SRGB_TRANSFER="");const I=T_[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(S),R.render(p,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Ud=new rn,Od=new ps(1,1),Fd=new yd(1),Bd=new md,kd=new Rp,Hd=new Md,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ua(n,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function C_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function N_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function P_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;sh.set(i),n.uniformMatrix2fv(this.addr,!1,sh),Bt(t,i)}}function L_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;ih.set(i),n.uniformMatrix3fv(this.addr,!1,ih),Bt(t,i)}}function D_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;nh.set(i),n.uniformMatrix4fv(this.addr,!1,nh),Bt(t,i)}}function I_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function O_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function F_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function B_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function fa(n){return n.version===0&&(n.compareFunction=cd,n.needsUpdate=!0),n}function G_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fa(Od):r=Ud,t.setTexture2D(e||r,s)}function V_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kd,s)}function W_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fa(Fd):r=Hd,t.setTextureCube(e||r,s)}function j_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bd,s)}function X_(n){switch(n){case 5126:return w_;case 35664:return R_;case 35665:return C_;case 35666:return N_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return I_;case 35667:case 35671:return U_;case 35668:case 35672:return O_;case 35669:case 35673:return F_;case 5125:return B_;case 36294:return k_;case 36295:return H_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return j_}}function q_(n,e){n.uniform1fv(this.addr,e)}function $_(n,e){const t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function Y_(n,e){const t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function K_(n,e){const t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function Z_(n,e){const t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function J_(n,e){const t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q_(n,e){const t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ev(n,e){n.uniform1iv(this.addr,e)}function tv(n,e){n.uniform2iv(this.addr,e)}function nv(n,e){n.uniform3iv(this.addr,e)}function iv(n,e){n.uniform4iv(this.addr,e)}function sv(n,e){n.uniform1uiv(this.addr,e)}function rv(n,e){n.uniform2uiv(this.addr,e)}function av(n,e){n.uniform3uiv(this.addr,e)}function ov(n,e){n.uniform4uiv(this.addr,e)}function lv(n,e,t){const i=this.cache,s=e.length,r=ua(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fa(Od):a=Ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cv(n,e,t){const i=this.cache,s=e.length,r=ua(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kd,r[a])}function hv(n,e,t){const i=this.cache,s=e.length,r=ua(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fa(Fd):a=Hd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function dv(n,e,t){const i=this.cache,s=e.length,r=ua(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bd,r[a])}function uv(n){switch(n){case 5126:return q_;case 35664:return $_;case 35665:return Y_;case 35666:return K_;case 35674:return Z_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return dv}}class fv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}}class pv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}}class mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function gv(n,e,t){const i=n.name,s=i.length;for(Qa.lastIndex=0;;){const r=Qa.exec(i),a=Qa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rh(t,c===void 0?new fv(o,n,e):new pv(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new mv(o),rh(t,f)),t=f}}}class $r{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ah(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const xv=37297;let _v=0;function vv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const oh=new Xe;function Sv(n){st._getMatrix(oh,st.workingColorSpace,n);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vv(n.getShaderSource(e),o)}else return r}function Mv(n,e){const t=Sv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yv={[$h]:"Linear",[Yh]:"Reinhard",[Kh]:"Cineon",[Zh]:"ACESFilmic",[Qh]:"AgX",[dl]:"Neutral",[Jh]:"Custom"};function bv(n,e){const t=yv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new F;function Ev(){st.getLuminanceCoefficients(Fr);const n=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Av(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Is(n){return n!==""}function ch(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(n){return n.replace(Rv,Cv)}function Cv(n,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return el(t)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(n){return n.replace(Nv,Pv)}function Pv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Lv={[zr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Dv(n){return Lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Iv={[qs]:"ENVMAP_MODE_REFRACTION"};function Uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ov={[hl]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function Fv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[n.combine]||"ENVMAP_BLENDING_NONE"}function Bv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Dv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Uv(t),f=Fv(t),p=Tv(t),g=Av(r),_=s.createProgram();let v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`)):(v=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Qn?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=el(a),a=ch(a,t),a=hh(a,t),o=el(o),o=ch(o,t),o=hh(o,t),a=dh(a),o=dh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=d+v+a,A=d+m+o,y=ah(s,s.VERTEX_SHADER,S),R=ah(s,s.FRAGMENT_SHADER,A);s.attachShader(_,y),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(y)||"",j=s.getShaderInfoLog(R)||"",P=D.trim(),k=O.trim(),$=j.trim();let V=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,y,R);else{const W=lh(s,y,"vertex"),K=lh(s,R,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+W+`
`+K)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(k===""||$==="")&&(se=!1);se&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:k,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(y),s.deleteShader(R),x=new $r(s,_),E=wv(s,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,xv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=R,this}let kv=0;class Hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zv(e),t.set(e,i)),i}}class zv{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}}function Gv(n){return n===Ui||n===Qr||n===ea}function Vv(n,e,t,i,s,r){const a=new yl,o=new Hv,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,I,C,D,O){const j=C.fog,P=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||k,$),se=p[x.type];let W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=K!==void 0?K.length:0;let ee=0;P.morphAttributes.position!==void 0&&(ee=1),P.morphAttributes.normal!==void 0&&(ee=2),P.morphAttributes.color!==void 0&&(ee=3);let fe,z,de,ae;if(se){const Ee=Ln[se];fe=Ee.vertexShader,z=Ee.fragmentShader}else{fe=x.vertexShader,z=x.fragmentShader;const Ee=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,Ee,pt),de=Ee.id,ae=pt.id}const me=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,Be=!!x.map,tt=!!x.matcap,X=!!V,ue=X&&V.isPMREMTexture===!0,Ie=!!x.aoMap,lt=!!x.lightMap,bt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,un=!!x.displacementMap,ne=!!x.emissiveMap,Se=!!x.metalnessMap,Oe=!!x.roughnessMap,je=x.anisotropy>0,L=x.clearcoat>0,Ye=x.diffuseRoughness>0,We=x.dispersion>0,Fe=x.retroreflectivity>0,oe=x.iridescence>0,rt=x.sheen>0,we=x.transmission>0,Le=je&&!!x.anisotropyMap,w=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,H=L&&!!x.clearcoatRoughnessMap,le=Ye&&!!x.diffuseRoughnessMap,ie=oe&&!!x.iridescenceMap,ge=oe&&!!x.iridescenceThicknessMap,ye=rt&&!!x.sheenColorMap,Z=rt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,_e=!!x.specularColorMap,N=!!x.specularIntensityMap,te=we&&!!x.transmissionMap,Y=we&&!!x.thicknessMap,ve=!!x.gradientMap,pe=!!x.alphaMap,xe=x.alphaTest>0,Ue=!!x.alphaHash,Ze=!!x.extensions;let he=Qn;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(he=n.toneMapping);const ke=ue?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ke={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:z,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:tt,envMap:X,envMapMode:X&&V.mapping,envMapPMREM:ue,envMapMaxLod:ue?ke.length-1:null,envMapSize:ue?ke[0].width:null,aoMap:Ie,lightMap:lt,bumpMap:bt,normalMap:Mt,displacementMap:un,emissiveMap:ne,normalMapObjectSpace:Mt&&x.normalMapType===Kf,normalMapTangentSpace:Mt&&x.normalMapType===ta,packedNormalMap:Mt&&x.normalMapType===ta&&Gv(x.normalMap.format),metalnessMap:Se,roughnessMap:Oe,anisotropy:je,anisotropyMap:Le,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Ye,diffuseRoughnessMap:le,dispersion:We,retroreflection:Fe,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:rt,sheenColorMap:ye,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:_e,specularIntensityMap:N,transmission:we,transmissionMap:te,thicknessMap:Y,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:Ue,combine:x.combine,mapUv:Be&&g(x.map.channel),aoMapUv:Ie&&g(x.aoMap.channel),lightMapUv:lt&&g(x.lightMap.channel),bumpMapUv:bt&&g(x.bumpMap.channel),normalMapUv:Mt&&g(x.normalMap.channel),displacementMapUv:un&&g(x.displacementMap.channel),emissiveMapUv:ne&&g(x.emissiveMap.channel),metalnessMapUv:Se&&g(x.metalnessMap.channel),roughnessMapUv:Oe&&g(x.roughnessMap.channel),anisotropyMapUv:Le&&g(x.anisotropyMap.channel),clearcoatMapUv:w&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(x.sheenRoughnessMap.channel),specularMapUv:Q&&g(x.specularMap.channel),specularColorMapUv:_e&&g(x.specularColorMap.channel),specularIntensityMapUv:N&&g(x.specularIntensityMap.channel),transmissionMapUv:te&&g(x.transmissionMap.channel),thicknessMapUv:Y&&g(x.thicknessMap.channel),alphaMapUv:pe&&g(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Mt||je),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Be||pe),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function v(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(E,x),d(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function d(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const E=p[x.type];let I;if(E){const C=Ln[E];I=lm.clone(C.uniforms)}else I=x.uniforms;return I}function A(x,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new Bv(n,E,x,s),c.push(I),u.set(E,I)),I}function y(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:T}}function Wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function fh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ph(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function o(p,g,_,v,m,d){let S=n[e];return S===void 0?(S={id:p.id,object:p,geometry:g,material:_,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},n[e]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=_,S.materialVariant=a(p),S.groupOrder=v,S.renderOrder=p.renderOrder,S.z=m,S.group=d),e++,S}function l(p,g,_,v,m,d,S){S.reversedDepth===!0&&(m=-m);const A=o(p,g,_,v,m,d);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(p,g,_,v,m,d){const S=o(p,g,_,v,m,d);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(p,g){t.length>1&&t.sort(p||jv),i.length>1&&i.sort(g||fh),s.length>1&&s.sort(g||fh)}function f(){for(let p=e,g=n.length;p<g;p++){const _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Xv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ph,n.set(i,[a])):s>=r.length?(a=new ph,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function qv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function $v(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Yv=0;function Kv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zv(n){const e=new qv,t=$v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new _t,a=new _t;function o(c){let u=0,f=0,p=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let g=0,_=0,v=0,m=0,d=0,S=0,A=0,y=0,R=0,T=0,x=0,E=0,I=0,C=0;c.sort(Kv);for(let O=0,j=c.length;O<j;O++){const P=c[O],k=P.color,$=P.intensity,V=P.distance;let se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*$,f+=k.g*$,p+=k.b*$;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],$);C++}else if(P.isSunLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,J=t.get(P);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=se;const ee=K.getViewportCount();for(let fe=0;fe<ee;fe++)i.sunShadowMatrix[v+fe]=K.getMatrix(fe),i.sunShadowCascade[v+fe]=K._cascadeData[fe];v+=ee,_++}i.sun[g]=W,g++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,J=t.get(P);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=W,m++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(k).multiplyScalar($),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[S]=W;const K=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,K.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[S]=K.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,i.spotShadow[S]=J,i.spotShadowMap[S]=se,x++}S++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(k).multiplyScalar($),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=W,A++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const K=P.shadow,J=t.get(P);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=se,i.pointShadowMatrix[d]=P.shadow.matrix,T++}i.point[d]=W,d++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar($),W.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[y]=W,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;const D=i.hash;(D.sunLength!==g||D.directionalLength!==m||D.pointLength!==d||D.spotLength!==S||D.rectAreaLength!==A||D.hemiLength!==y||D.numSunShadows!==_||D.numDirectionalShadows!==R||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==E||D.numLightProbes!==C)&&(i.sun.length=g,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=d,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,D.sunLength=g,D.directionalLength=m,D.pointLength=d,D.spotLength=S,D.rectAreaLength=A,D.hemiLength=y,D.numSunShadows=_,D.numDirectionalShadows=R,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=E,D.numLightProbes=C,i.version=Yv++)}function l(c,u){let f=0,p=0,g=0,_=0,v=0,m=0;const d=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const y=c[S];if(y.isSunLight){const R=i.sun[f];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(d),f++}else if(y.isDirectionalLight){const R=i.directional[p];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),p++}else if(y.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),_++}else if(y.isRectAreaLight){const R=i.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const R=i.point[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),g++}else if(y.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function mh(n){const e=new Zv(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new mh(n),e.set(s,[o])):r>=a.length?(o=new mh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`,t0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],n0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gh=new _t,Ls=new F,eo=new F;function i0(n,e,t){let i=new Zs;const s=new Re,r=new Re,a=new Ct,o=new fm,l=new pm,c={},u=t.maxTextureSize,f={[Ii]:sn,[sn]:Ii,[Kn]:Kn},p=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Qv,fragmentShader:e0}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const _=new Cn;_.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let d=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===wf&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);const I=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(cs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const j=d!==this.type;j&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=T.length;P<k;P++){const $=T[P],V=$.shadow;if(V===void 0){Ge("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const se=V.getFrameExtents();s.multiply(se),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,V.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||j===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ds){if($.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Fn(s.x,s.y,{format:Ui,type:Hn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new ps(s.x,s.y,wn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=qt,V.map.depthTexture.magFilter=qt}else $.isPointLight?(V.map=new Cl(s.x),V.map.depthTexture=new yd(s.x,kn)):(V.map=new Fn(s.x,s.y),V.map.depthTexture=new ps(s.x,s.y,kn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=gi,this.type===zr?(V.map.depthTexture.compareFunction=W?ld:od,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=qt,V.map.depthTexture.magFilter=qt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,E);const J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let ee=0;ee<K;ee++){const fe=V.getCamera(ee);if($.isPointLight){const z=V.camera,de=V.matrix,ae=$.distance||z.far;ae!==z.far&&(z.far=ae,z.updateProjectionMatrix()),Ls.setFromMatrixPosition($.matrixWorld),z.position.copy(Ls),eo.copy(z.position),eo.add(t0[ee]),z.up.copy(n0[ee]),z.lookAt(eo),z.updateMatrixWorld(),de.makeTranslation(-Ls.x,-Ls.y,-Ls.z),gh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(gh,z.coordinateSystem,z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(V.map),n.clear());const z=V.getViewport(ee);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(a)}i=V.getFrustum(ee),y(x,E,fe,$,J,this.type)}V.isPointLightShadow!==!0&&this.type===Ds&&S(V,E),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,D)};function S(T,x){const E=e.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Fn(s.x,s.y,{format:Ui,type:Hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,p,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,g,v,null)}function A(T,x,E,I){let C=null;const D=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=C.uuid,j=x.uuid;let P=c[O];P===void 0&&(P={},c[O]=P);let k=P[j];k===void 0&&(k=C.clone(),P[j]=k,x.addEventListener("dispose",R)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Ds?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=n.properties.get(C);O.light=E}return C}function y(T,x,E,I,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Ds)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const P=e.update(T),k=T.material;if(Array.isArray(k)){const $=P.groups;for(let V=0,se=$.length;V<se;V++){const W=$[V],K=k[W.materialIndex];if(K&&K.visible){const J=A(T,K,I,D);T.onBeforeShadow(n,T,x,E,P,J,W),n.renderBufferDirect(E,null,P,J,T,W),T.onAfterShadow(n,T,x,E,P,J,W)}}}else if(k.visible){const $=A(T,k,I,D);T.onBeforeShadow(n,T,x,E,P,$,null),n.renderBufferDirect(E,null,P,$,T,null),T.onAfterShadow(n,T,x,E,P,$,null)}}const j=T.children;for(let P=0,k=j.length;P<k;P++)y(j[P],x,E,I,C,D)}function R(T){T.target.removeEventListener("dispose",R);for(const E in c){const I=c[E],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function s0(n,e){function t(){let N=!1;const te=new Ct;let Y=null;const ve=new Ct(0,0,0,0);return{setMask:function(pe){Y!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){N=pe},setClear:function(pe,xe,Ue,Ze,he){he===!0&&(pe*=Ze,xe*=Ze,Ue*=Ze),te.set(pe,xe,Ue,Ze),ve.equals(te)===!1&&(n.clearColor(pe,xe,Ue,Ze),ve.copy(te))},reset:function(){N=!1,Y=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,Y=null,ve=null,pe=null;return{setReversed:function(xe){if(te!==xe){const Ue=e.get("EXT_clip_control");xe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),te=xe;const Ze=pe;pe=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(xe){xe?ce(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(xe){Y!==xe&&!N&&(n.depthMask(xe),Y=xe)},setFunc:function(xe){if(te&&(xe=op[xe]),ve!==xe){switch(xe){case uo:n.depthFunc(n.NEVER);break;case fo:n.depthFunc(n.ALWAYS);break;case po:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case _o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=xe}},setLocked:function(xe){N=xe},setClear:function(xe){pe!==xe&&(pe=xe,te&&(xe=1-xe),n.clearDepth(xe))},reset:function(){N=!1,Y=null,ve=null,pe=null,te=!1}}}function s(){let N=!1,te=null,Y=null,ve=null,pe=null,xe=null,Ue=null,Ze=null,he=null;return{setTest:function(ke){N||(ke?ce(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(ke){te!==ke&&!N&&(n.stencilMask(ke),te=ke)},setFunc:function(ke,Ke,Ee){(Y!==ke||ve!==Ke||pe!==Ee)&&(n.stencilFunc(ke,Ke,Ee),Y=ke,ve=Ke,pe=Ee)},setOp:function(ke,Ke,Ee){(xe!==ke||Ue!==Ke||Ze!==Ee)&&(n.stencilOp(ke,Ke,Ee),xe=ke,Ue=Ke,Ze=Ee)},setLocked:function(ke){N=ke},setClear:function(ke){he!==ke&&(n.clearStencil(ke),he=ke)},reset:function(){N=!1,te=null,Y=null,ve=null,pe=null,xe=null,Ue=null,Ze=null,he=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},f={},p={},g=new WeakMap,_=[],v=null,m=!1,d=null,S=null,A=null,y=null,R=null,T=null,x=null,E=new $e(0,0,0),I=0,C=!1,D=null,O=null,j=null,P=null,k=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,se=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=se>=2);let K=null,J={};const ee=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),z=new Ct().fromArray(ee),de=new Ct().fromArray(fe);function ae(N,te,Y,ve){const pe=new Uint8Array(4),xe=n.createTexture();n.bindTexture(N,xe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<Y;Ue++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(te+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return xe}const me={};me[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Xs),bt(!1),Mt(uc),ce(n.CULL_FACE),Ie(cs);function ce(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ze(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function gt(N,te){return p[N]!==te?(n.bindFramebuffer(N,te),p[N]=te,N===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(N,te){let Y=_,ve=!1;if(N){Y=g.get(te),Y===void 0&&(Y=[],g.set(te,Y));const pe=N.textures;if(Y.length!==pe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ue=pe.length;xe<Ue;xe++)Y[xe]=n.COLOR_ATTACHMENT0+xe;Y.length=pe.length,ve=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ve=!0);ve&&n.drawBuffers(Y)}function tt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const X={[rs]:n.FUNC_ADD,[Cf]:n.FUNC_SUBTRACT,[Nf]:n.FUNC_REVERSE_SUBTRACT};X[Pf]=n.MIN,X[Lf]=n.MAX;const ue={[Df]:n.ZERO,[If]:n.ONE,[Uf]:n.SRC_COLOR,[Xh]:n.SRC_ALPHA,[zf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[qh]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Gf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[jf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(N,te,Y,ve,pe,xe,Ue,Ze,he,ke){if(N===cs){m===!0&&(ze(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),N!==Rf){if(N!==d||ke!==C){if((S!==rs||R!==rs)&&(n.blendEquation(n.FUNC_ADD),S=rs,R=rs),ke)switch(N){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",N);break}A=null,y=null,T=null,x=null,E.set(0,0,0),I=0,d=N,C=ke}return}pe=pe||te,xe=xe||Y,Ue=Ue||ve,(te!==S||pe!==R)&&(n.blendEquationSeparate(X[te],X[pe]),S=te,R=pe),(Y!==A||ve!==y||xe!==T||Ue!==x)&&(n.blendFuncSeparate(ue[Y],ue[ve],ue[xe],ue[Ue]),A=Y,y=ve,T=xe,x=Ue),(Ze.equals(E)===!1||he!==I)&&(n.blendColor(Ze.r,Ze.g,Ze.b,he),E.copy(Ze),I=he),d=N,C=!1}function lt(N,te){N.side===Kn?ze(n.CULL_FACE):ce(n.CULL_FACE);let Y=N.side===sn;te&&(Y=!Y),bt(Y),N.blending===Bs&&N.transparent===!1?Ie(cs):Ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Mt(N){N!==Tf?(ce(n.CULL_FACE),N!==O&&(N===uc?n.cullFace(n.BACK):N===Af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),O=N}function un(N){N!==j&&(V&&n.lineWidth(N),j=N)}function ne(N,te,Y){N?(ce(n.POLYGON_OFFSET_FILL),(P!==te||k!==Y)&&(P=te,k=Y,a.getReversed()&&(te=-te,Y=-Y),n.polygonOffset(te,Y))):ze(n.POLYGON_OFFSET_FILL)}function Se(N){N?ce(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Oe(N){N===void 0&&(N=n.TEXTURE0+$-1),K!==N&&(n.activeTexture(N),K=N)}function je(N,te,Y){Y===void 0&&(K===null?Y=n.TEXTURE0+$-1:Y=K);let ve=J[Y];ve===void 0&&(ve={type:void 0,texture:void 0},J[Y]=ve),(ve.type!==N||ve.texture!==te)&&(K!==Y&&(n.activeTexture(Y),K=Y),n.bindTexture(N,te||me[N]),ve.type=N,ve.texture=te)}function L(){const N=J[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ye(){try{n.compressedTexImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function oe(){try{n.texSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function Le(){try{n.texStorage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function le(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ie(N,te){f[N]!==te&&(n.pixelStorei(N,te),f[N]=te)}function ge(N){z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function ye(N){de.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function Z(N,te){let Y=c.get(te);Y===void 0&&(Y=new WeakMap,c.set(te,Y));let ve=Y.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,ve,ve),Y.set(N,ve))}function Q(N,te,Y){const pe=c.get(te).get(N);l[pe]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,Y),l[pe]=Y)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,J={},p={},l={},g=new WeakMap,_=[],v=null,m=!1,d=null,S=null,A=null,y=null,R=null,T=null,x=null,E=new $e(0,0,0),I=0,C=!1,D=null,O=null,j=null,P=null,k=null,z.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ze,bindFramebuffer:gt,drawBuffers:Be,useProgram:tt,setBlending:Ie,setMaterial:lt,setFlipSided:bt,setCullFace:Mt,setLineWidth:un,setPolygonOffset:ne,setScissorTest:Se,activeTexture:Oe,bindTexture:je,unbindTexture:L,compressedTexImage2D:Ye,compressedTexImage3D:We,texImage2D:M,texImage3D:H,pixelStorei:ie,getParameter:le,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:Le,texStorage3D:w,texSubImage2D:Fe,texSubImage3D:oe,compressedTexSubImage2D:rt,compressedTexSubImage3D:we,scissor:ge,viewport:ye,reset:_e}}function r0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set;let p;const g=new WeakMap,_=new Set,v=new FinalizationRegistry(w=>_.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,M){return m?new OffscreenCanvas(w,M):sa("canvas")}function S(w,M,H){let le=1;const ie=Le(w);if((ie.width>H||ie.height>H)&&(le=H/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ge=Math.floor(le*ie.width),ye=Math.floor(le*ie.height);p===void 0&&(p=d(ge,ye));const Z=M?d(ge,ye):p;return Z.width=ge,Z.height=ye,Z.getContext("2d").drawImage(w,0,0,ge,ye),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+ye+")."),Z}else return"data"in w&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function A(w){return w.generateMipmaps}function y(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,M,H,le,ie,ge=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye;le&&(ye=e.get("EXT_texture_norm16"),ye||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8),H===n.UNSIGNED_SHORT&&ye&&(Z=ye.R16_EXT),H===n.SHORT&&ye&&(Z=ye.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8),H===n.UNSIGNED_SHORT&&ye&&(Z=ye.RG16_EXT),H===n.SHORT&&ye&&(Z=ye.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&ye&&(Z=ye.RGB16_EXT),H===n.SHORT&&ye&&(Z=ye.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){const Q=ge?ia:st.getTransfer(ie);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Q===mt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ye&&(Z=ye.RGBA16_EXT),H===n.SHORT&&ye&&(Z=ye.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(w,M){let H;return w?M===null||M===kn||M===fs?H=n.DEPTH24_STENCIL8:M===wn?H=n.DEPTH32F_STENCIL8:M===$s&&(H=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===kn||M===fs?H=n.DEPTH_COMPONENT24:M===wn?H=n.DEPTH_COMPONENT32F:M===$s&&(H=n.DEPTH_COMPONENT16),H}function E(w,M){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==qt&&w.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function I(w){const M=new WeakRef(w);i.get(w).__ref=M,_.add(M),v.register(w,M,M)}function C(w){const M=i.get(w).__ref;M!==void 0&&(_.delete(M),v.unregister(M))}function D(w){j(w.target)}function O(w){P(w.target)}function j(w){w.removeEventListener("dispose",D),C(w),$(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function P(w){w.removeEventListener("dispose",O),C(w),se(w)}function k(){for(const w of _){const M=w.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):j(M))}_.clear(),f.clear()}function $(w){const M=i.get(w);if(M.__webglInit===void 0)return;const H=w.source,le=g.get(H);if(le){const ie=le[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(w),Object.keys(le).length===0&&g.delete(H)}i.remove(w)}function V(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const H=w.source,le=g.get(H);delete le[M.__cacheKey],a.memory.textures--}function se(w){const M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=w.depthTexture;if(H&&H.renderTarget===w&&j(H),w.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let ge=0;ge<M.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(M.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const le=w.textures;for(let ie=0,ge=le.length;ie<ge;ie++){const ye=i.get(le[ie]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(w)}let W=0;function K(){W=0}function J(){return W}function ee(w){W=w}function fe(){const w=W;return w>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function z(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function de(w,M){const H=i.get(w);if(w.isVideoTexture&&rt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const le=w.image;if(le===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(H,w,M);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function ae(w,M){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){lt(H,w,M);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function me(w,M){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){lt(H,w,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function ce(w,M){const H=i.get(w);if(w.version>0&&H.__version!==w.version){bt(H,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const ze={[vo]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},gt={[qt]:n.NEAREST,[$f]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},Be={[Jf]:n.NEVER,[cd]:n.ALWAYS,[Qf]:n.LESS,[od]:n.LEQUAL,[ep]:n.EQUAL,[ld]:n.GEQUAL,[tp]:n.GREATER,[np]:n.NOTEQUAL};function tt(w,M){if(M.type===wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===dn||M.magFilter===wa||M.magFilter===mr||M.magFilter===fi||M.minFilter===dn||M.minFilter===wa||M.minFilter===mr||M.minFilter===fi)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ze[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ze[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ze[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,gt[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qt||M.minFilter!==mr&&M.minFilter!==fi||M.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function X(w,M){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",D),I(M));const le=M.source;let ie=g.get(le);ie===void 0&&(ie={},g.set(le,ie));const ge=z(M);if(ge!==w.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[ge].usedTimes++;const ye=ie[w.__cacheKey];ye!==void 0&&(ie[w.__cacheKey].usedTimes--,ye.usedTimes===0&&V(M)),w.__cacheKey=ge,w.__webglTexture=ie[ge].texture}return H}function ue(w,M,H){return Math.floor(Math.floor(w/H)/M)}function Ie(w,M,H,le){const ge=w.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,le,M.data);else{ge.sort((N,te)=>N.start-te.start);let ye=0;for(let N=1;N<ge.length;N++){const te=ge[ye],Y=ge[N],ve=te.start+te.count,pe=ue(Y.start,M.width,4),xe=ue(te.start,M.width,4);Y.start<=ve+1&&pe===xe&&ue(Y.start+Y.count-1,M.width,4)===pe?te.count=Math.max(te.count,Y.start+Y.count-te.start):(++ye,ge[ye]=Y)}ge.length=ye+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,te=ge.length;N<te;N++){const Y=ge[N],ve=Math.floor(Y.start/4),pe=Math.ceil(Y.count/4),xe=ve%M.width,Ue=Math.floor(ve/M.width),Ze=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,xe,Ue,Ze,he,H,le,M.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function lt(w,M,H){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);const ie=X(w,M),ge=M.source;t.bindTexture(le,w.__webglTexture,n.TEXTURE0+H);const ye=i.get(ge);if(ge.version!==ye.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const he=st.getPrimaries(st.workingColorSpace),ke=M.colorSpace===di?null:st.getPrimaries(M.colorSpace),Ke=M.colorSpace===di||he===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=S(M.image,!1,s.maxTextureSize);Q=we(M,Q);const _e=r.convert(M.format,M.colorSpace),N=r.convert(M.type);let te=T(M.internalFormat,_e,N,M.normalized,M.colorSpace,M.isVideoTexture);tt(le,M);let Y;const ve=M.mipmaps,pe=M.isVideoTexture!==!0,xe=ye.__version===void 0||ie===!0,Ue=ge.dataReady,Ze=E(M,Q);if(M.isDepthTexture)te=x(M.format===pi,M.type),xe&&(pe?t.texStorage2D(n.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,_e,N,null));else if(M.isDataTexture)if(ve.length>0){pe&&xe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,ve[0].width,ve[0].height);for(let he=0,ke=ve.length;he<ke;he++)Y=ve[he],pe?Ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,_e,N,Y.data):t.texImage2D(n.TEXTURE_2D,he,te,Y.width,Y.height,0,_e,N,Y.data);M.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,Q.width,Q.height),Ue&&Ie(M,Q,_e,N)):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,_e,N,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,ve[0].width,ve[0].height,Q.depth);for(let he=0,ke=ve.length;he<ke;he++)if(Y=ve[he],M.format!==On)if(_e!==null)if(pe){if(Ue)if(M.layerUpdates.size>0){const Ke=Yc(Y.width,Y.height,M.format,M.type);for(const Ee of M.layerUpdates){const pt=Y.data.subarray(Ee*Ke/Y.data.BYTES_PER_ELEMENT,(Ee+1)*Ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ee,Y.width,Y.height,1,_e,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Q.depth,_e,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,te,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Q.depth,_e,N,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,te,Y.width,Y.height,Q.depth,0,_e,N,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(n.TEXTURE_2D,Ze,te,ve[0].width,ve[0].height);for(let he=0,ke=ve.length;he<ke;he++)Y=ve[he],M.format!==On?_e!==null?pe?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,_e,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,he,te,Y.width,Y.height,0,Y.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,_e,N,Y.data):t.texImage2D(n.TEXTURE_2D,he,te,Y.width,Y.height,0,_e,N,Y.data)}else if(M.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,Q.width,Q.height,Q.depth),Ue)if(M.layerUpdates.size>0){const he=Yc(Q.width,Q.height,M.format,M.type);for(const ke of M.layerUpdates){const Ke=Q.data.subarray(ke*he/Q.data.BYTES_PER_ELEMENT,(ke+1)*he/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,Q.width,Q.height,1,_e,N,Ke)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,N,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,_e,N,Q.data);else if(M.isData3DTexture)pe?(xe&&t.texStorage3D(n.TEXTURE_3D,Ze,te,Q.width,Q.height,Q.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,N,Q.data)):t.texImage3D(n.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,_e,N,Q.data);else if(M.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(n.TEXTURE_2D,Ze,te,Q.width,Q.height);else{let he=Q.width,ke=Q.height;for(let Ke=0;Ke<Ze;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,te,he,ke,0,_e,N,null),he>>=1,ke>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),Q.parentNode!==he){he.appendChild(Q),f.add(M),he.onpaint=ke=>{const Ke=ke.changedElements;for(const Ee of f)Ke.includes(Ee.image)&&(Ee.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Ke=n.RGBA,Ee=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,Ee,pt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&xe){const he=Le(ve[0]);t.texStorage2D(n.TEXTURE_2D,Ze,te,he.width,he.height)}for(let he=0,ke=ve.length;he<ke;he++)Y=ve[he],pe?Ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e,N,Y):t.texImage2D(n.TEXTURE_2D,he,te,_e,N,Y);M.generateMipmaps=!1}else if(pe){if(xe){const he=Le(Q);t.texStorage2D(n.TEXTURE_2D,Ze,te,he.width,he.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,N,Q)}else t.texImage2D(n.TEXTURE_2D,0,te,_e,N,Q);A(M)&&M.mipmapsAutoUpdate===!0&&y(le),ye.__version=ge.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function bt(w,M,H){if(M.image.length!==6)return;const le=X(w,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const ge=i.get(ie);if(ie.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+H);const ye=st.getPrimaries(st.workingColorSpace),Z=M.colorSpace===di?null:st.getPrimaries(M.colorSpace),Q=M.colorSpace===di||ye===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const _e=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!_e&&!N?te[Ee]=S(M.image[Ee],!0,s.maxCubemapSize):te[Ee]=N?M.image[Ee].image:M.image[Ee],te[Ee]=we(M,te[Ee]);const Y=te[0],ve=r.convert(M.format,M.colorSpace),pe=r.convert(M.type);let xe=T(M.internalFormat,ve,pe,M.normalized,M.colorSpace);const Ue=M.isVideoTexture!==!0,Ze=ge.__version===void 0||le===!0,he=ie.dataReady;let ke=E(M,Y);tt(n.TEXTURE_CUBE_MAP,M);let Ke;if(M.isDepthTexture){if(xe=x(M.format===pi,M.type),Ze)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,Y.width,Y.height,0,ve,pe,null)}else if(_e){Ue&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,xe,Y.width,Y.height);for(let Ee=0;Ee<6;Ee++){Ke=te[Ee].mipmaps;for(let pt=0;pt<Ke.length;pt++){const kt=Ke[pt];M.format!==On?ve!==null?Ue?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,kt.width,kt.height,ve,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,xe,kt.width,kt.height,0,kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,kt.width,kt.height,ve,pe,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,xe,kt.width,kt.height,0,ve,pe,kt.data)}}}else{if(Ke=M.mipmaps,Ue&&Ze){Ke.length>0&&ke++;const Ee=Le(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,xe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(N){Ue?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,ve,pe,te[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,te[Ee].width,te[Ee].height,0,ve,pe,te[Ee].data);for(let pt=0;pt<Ke.length;pt++){const ii=Ke[pt].image[Ee].image;Ue?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,ii.width,ii.height,ve,pe,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,xe,ii.width,ii.height,0,ve,pe,ii.data)}}else{Ue?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ve,pe,te[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,ve,pe,te[Ee]);for(let pt=0;pt<Ke.length;pt++){const kt=Ke[pt];Ue?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,ve,pe,kt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,xe,ve,pe,kt.image[Ee])}}}A(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Mt(w,M,H,le,ie,ge){const ye=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),Q=T(H.internalFormat,ye,Z,H.normalized,H.colorSpace),_e=i.get(M),N=i.get(H);if(N.__renderTarget=M,!_e.__hasExternalTextures){const te=Math.max(1,M.width>>ge),Y=Math.max(1,M.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,Q,te,Y,M.depth,0,ye,Z,null):t.texImage2D(ie,ge,Q,te,Y,0,ye,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,N.__webglTexture,0,Fe(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,N.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function un(w,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const le=M.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ge=x(M.stencilBuffer,ie),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(M),ge,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(M),ge,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ge,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,w)}else{const le=M.textures;for(let ie=0;ie<le.length;ie++){const ge=le[ie],ye=r.convert(ge.format,ge.colorSpace),Z=r.convert(ge.type),Q=T(ge.internalFormat,ye,Z,ge.normalized,ge.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(M),Q,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(w,M,H){const le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(M.depthTexture);ie.__renderTarget=M;const ge=le?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),le?ce(M.depthTexture,0):de(M.depthTexture,0);const ye=ie.__webglTexture,Z=Fe(M),Q=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_e=M.depthTexture.format===pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===gi)oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,Q,ye,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,_e,Q,ye,0);else if(M.depthTexture.format===pi)oe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,Q,ye,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,_e,Q,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(w){const M=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const le=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=le}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)ne(M.__webglFramebuffer[le],w,le);else w.texture.mipmaps.length>0?ne(M.__webglFramebuffer[0],w,0):ne(M.__webglFramebuffer,w,0);else if(H){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=n.createRenderbuffer(),un(M.__webglDepthbuffer[le],w,!1);else{const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),un(M.__webglDepthbuffer,w,!1);else{const ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(w,M,H){const le=i.get(w);M!==void 0&&Mt(le.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Se(w)}function je(w){const M=w.texture,H=i.get(w),le=i.get(M);w.addEventListener("dispose",O),I(w);const ie=w.textures,ge=w.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,a.memory.textures++),ge){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[Z][Q]=n.createFramebuffer()}else H.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ye)for(let Z=0,Q=ie.length;Z<Q;Z++){const _e=i.get(ie[Z]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&oe(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){const Q=ie[Z];H.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);const _e=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),te=T(Q.internalFormat,_e,N,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),Y=Fe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,te,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),un(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),tt(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Mt(H.__webglFramebuffer[Z][Q],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Mt(H.__webglFramebuffer[Z],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Z=0,Q=ie.length;Z<Q;Z++){const _e=ie[Z],N=i.get(_e);let te=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(te=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),tt(te,_e),Mt(H.__webglFramebuffer,w,_e,n.COLOR_ATTACHMENT0+Z,te,0),A(_e)&&y(te)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,le.__webglTexture),tt(Z,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Mt(H.__webglFramebuffer[Q],w,M,n.COLOR_ATTACHMENT0,Z,Q);else Mt(H.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,Z,0);A(M)?y(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Se(w)}function L(w){const M=w.textures;for(let H=0,le=M.length;H<le;H++){const ie=M[H];if(A(ie)&&ie.mipmapsAutoUpdate===!0){const ge=R(w),ye=i.get(ie).__webglTexture;t.bindTexture(ge,ye),y(ge),t.unbindTexture()}}}const Ye=[];function We(w){if(w.samples>0){if(oe(w)===!1){const M=w.textures,H=w.width,le=w.height;let ie=n.COLOR_BUFFER_BIT;const ge=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(w),Z=M.length>1;if(Z)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const N=i.get(M[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,ie,n.NEAREST),l===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ye.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const N=i.get(M[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Fe(w){return Math.min(s.maxSamples,w.samples)}function oe(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function rt(w){const M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function we(w,M){const H=w.colorSpace,le=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==na&&H!==di&&(st.getTransfer(H)===mt?(le!==On||ie!==mn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",H)),M}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=K,this.getTextureUnits=J,this.setTextureUnits=ee,this.setTexture2D=de,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=Oe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=oe,this.dispose=k}function a0(n,e){function t(i,s=di){let r;const a=st.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===nd)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===ul)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===rd)return n.ALPHA;if(i===ad)return n.RGB;if(i===On)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===pi)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Gr||i===Vr||i===Wr||i===jr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===bo||i===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===Ao||i===wo||i===Ro||i===Co||i===Qr||i===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===To||i===Ao)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ro)return r.COMPRESSED_R11_EAC;if(i===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Po||i===Lo||i===Do||i===Io||i===Uo||i===Oo||i===Fo||i===Bo||i===ko||i===Ho||i===zo||i===Go||i===Vo||i===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Do)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jo||i===Xo||i===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$o||i===Yo||i===ea||i===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`;class c0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new bd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Oi({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h0 extends _i{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,g=null,_=null;const v=typeof XRWebGLBinding<"u",m=new c0,d={},S=t.getContextAttributes();let A=null,y=null;const R=[],T=[],x=new Re;let E=null,I=null;const C=new vn;C.viewport=new Ct;const D=new vn;D.viewport=new Ct;const O=[C,D],j=new Sm;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let de=R[z];return de===void 0&&(de=new Ia,R[z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(z){let de=R[z];return de===void 0&&(de=new Ia,R[z]=de),de.getGripSpace()},this.getHand=function(z){let de=R[z];return de===void 0&&(de=new Ia,R[z]=de),de.getHandSpace()};function $(z){const de=T.indexOf(z.inputSource);if(de===-1)return;const ae=R[de];ae!==void 0&&(ae.update(z.inputSource,z.frame,c||a),ae.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let z=0;z<R.length;z++){const de=T[z];de!==null&&(T[z]=null,R[z].disconnect(de))}P=null,k=null,m.reset();for(const z in d)delete d[z];if(e.setRenderTarget(A),g=null,p=null,f=null,s=null,y=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),I!==null){const z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,ce=null;S.depth&&(ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?pi:gi,me=S.stencil?fs:kn);const ze={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ze),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Fn(p.textureWidth,p.textureHeight,{format:On,type:mn,depthTexture:new ps(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Fn(g.framebufferWidth,g.framebufferHeight,{format:On,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(z){for(let de=0;de<z.removed.length;de++){const ae=z.removed[de],me=T.indexOf(ae);me>=0&&(T[me]=null,R[me].disconnect(ae))}for(let de=0;de<z.added.length;de++){const ae=z.added[de];let me=T.indexOf(ae);if(me===-1){for(let ze=0;ze<R.length;ze++)if(ze>=T.length){T.push(ae),me=ze;break}else if(T[ze]===null){T[ze]=ae,me=ze;break}if(me===-1)break}const ce=R[me];ce&&ce.connect(ae)}}function W(z,de){de===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(de.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let de=z.near,ae=z.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),j.near=D.near=C.near=de,j.far=D.far=C.far=ae,(P!==j.near||k!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),P=j.near,k=j.far),j.layers.mask=z.layers.mask|6,C.layers.mask=j.layers.mask&-5,D.layers.mask=j.layers.mask&-3;const me=z.parent,ce=j.cameras;W(j,me);for(let ze=0;ze<ce.length;ze++)W(ce[ze],me);j.projectionMatrix.copy(C.projectionMatrix),j.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),K(z,j,me)};function K(z,de,ae){ae===null?z.matrix.copy(de.matrixWorld):(z.matrix.copy(ae.matrixWorld),z.matrix.invert(),z.matrix.multiply(de.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(de.projectionMatrix),z.projectionMatrixInverse.copy(de.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ks*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(z){l=z,p!==null&&(p.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(z){return d[z]};let J=null;function ee(z,de){if(u=de.getViewerPose(c||a),_=de,u!==null){const ae=u.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let me=!1;ae.length!==j.cameras.length&&(j.cameras.length=0,me=!0);for(let Be=0;Be<ae.length;Be++){const tt=ae[Be];let X=null;if(g!==null)X=g.getViewport(tt);else{const Ie=f.getViewSubImage(p,tt);X=Ie.viewport,Be===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let ue=O[Be];ue===void 0&&(ue=new vn,ue.layers.enable(Be),ue.viewport=new Ct,O[Be]=ue),ue.matrix.fromArray(tt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(tt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(X.x,X.y,X.width,X.height),Be===0&&(j.matrix.copy(ue.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),me===!0&&j.cameras.push(ue)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Be=f.getDepthInformation(ae[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Be=0;Be<ae.length;Be++){const tt=ae[Be].camera;if(tt){let X=d[tt];X||(X=new bd,d[tt]=X);const ue=f.getCameraImage(tt);X.sourceTexture=ue}}}}for(let ae=0;ae<R.length;ae++){const me=T[ae],ce=R[ae];me!==null&&ce!==void 0&&ce.update(me,de,c||a)}J&&J(z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const fe=new Pd;fe.setAnimationLoop(ee),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}}const d0=new _t,zd=new Xe;zd.set(-1,0,0,0,1,0,0,0,1);function u0(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,wd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,A,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&g(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=e.get(d),A=S.envMap,y=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=A*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,S){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f0(n,e,t,i){let s={},r={};function a(S,A){const y=A.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,A){let y=s[S.id];y===void 0&&(_(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",m));const R=A.program;i.updateUBOMapping(S,R);const T=e.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){const A=n.createBuffer(),y=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,y,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],y=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=y.length;T<x;T++){const E=y[T];if(Array.isArray(E))for(let I=0,C=E.length;I<C;I++)u(E[I],T,I,R);else u(E,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,y,R){if(p(S,A,y,R)===!0){const T=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){const C=x[I],D=v(C,!0);f(C,S.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function f(S,A,y){typeof S=="number"||typeof S=="boolean"?A[y]=S:S.isMatrix3?(A[y]=S.elements[0],A[y+1]=S.elements[1],A[y+2]=S.elements[2],A[y+3]=0,A[y+4]=S.elements[3],A[y+5]=S.elements[4],A[y+6]=S.elements[5],A[y+7]=0,A[y+8]=S.elements[6],A[y+9]=S.elements[7],A[y+10]=S.elements[8],A[y+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-y),y):S.toArray(A,y)}function p(S,A,y,R){const T=S.value,x=A+"_"+y;if(Array.isArray(T)){R[x]===void 0&&(R[x]=[]);const E=R[x];let I=!1;for(let C=0;C<T.length;C++)g(T[C],E,C)===!0&&(I=!0);return I}return g(T,R,x)}function g(S,A,y){if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:ArrayBuffer.isView(S)?A[y]=S.slice():A[y]=S.clone(),!0;{const R=A[y];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let y=0;const R=16;for(let x=0,E=A.length;x<E;x++){const I=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,D=I.length;C<D;C++){const O=I[C],j=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(A[x])||Array.isArray(O.value);let k=y;for(let V=0,se=j.length;V<se;V++){const W=j[V],K=v(W,P),J=y%R,ee=J%K.boundary,fe=J+ee;y+=ee,fe!==0&&R-fe<K.storage&&(y+=R-fe),V===0&&(k=y),y+=K.storage}const $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((y-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}const T=y%R;return T>0&&(y+=R-T),S.__size=y,S.__cache={},this}function v(S,A){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:d}}const p0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function m0(){return Pn===null&&(Pn=new Sd(p0,16,16,Ui,Hn),Pn.name="DFG_LUT",Pn.minFilter=dn,Pn.magFilter=dn,Pn.wrapS=Jn,Pn.wrapT=Jn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class g0{constructor(e={}){const{canvas:t=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:g=mn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const v=g,m=new Set([_l,xl,gl]),d=new Set([mn,kn,$s,fs,fl,pl]),S=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,T=null;const x=[],E=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,O=null,j=null,P=null,k=null;this._outputColorSpace=_n;let $=0,V=0,se=null,W=-1,K=null;const J=new Ct,ee=new Ct;let fe=null;const z=new $e(0);let de=0,ae=t.width,me=t.height,ce=1,ze=null,gt=null;const Be=new Ct(0,0,ae,me),tt=new Ct(0,0,ae,me);let X=!1;const ue=new Zs,Ie=new El;let lt=!1,bt=!1;const Mt=new _t,un=new F,ne=new Ct,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function je(){return se===null?ce:1}let L=i;function Ye(b,U){return t.getContext(b,U)}let We,Fe,oe,rt,we,Le,w,M,H,le,ie,ge,ye,Z,Q,_e,N,te,Y,ve,pe,xe,Ue;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cl}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),L===null){const U="webgl2";if(L=Ye(U,b),L===null)throw Ye(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(b){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ht("WebGLRenderer: "+b.message),b}function Ze(){We=new v_(L),We.init(),pe=new a0(L,We),Fe=new l_(L,We,e,pe),oe=new s0(L,We),Fe.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),j=L.createFramebuffer(),P=L.createFramebuffer(),k=L.createFramebuffer(),rt=new y_(L),we=new Wv,Le=new r0(L,We,oe,we,Fe,pe,rt),w=new __(C),M=new Em(L),xe=new a_(L,M),H=new S_(L,M,rt,xe),le=new E_(L,H,M,xe,rt),te=new b_(L,Fe,Le),Q=new c_(we),ie=new Vv(C,w,We,Fe,xe,Q),ge=new u0(C,we),ye=new Xv,Z=new Jv(We),N=new r_(C,w,oe,le,_,l),_e=new i0(C,le,Fe),Ue=new f0(L,rt,Fe,oe),Y=new o_(L,We,rt),ve=new M_(L,We,rt),rt.programs=ie.programs,C.capabilities=Fe,C.extensions=We,C.properties=we,C.renderLists=ye,C.shadowMap=_e,C.state=oe,C.info=rt}v!==mn&&(I=new A_(v,t.width,t.height,o,s,r));const he=new h0(C,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=We.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=We.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(ae,me,!1))},this.getSize=function(b){return b.set(ae,me)},this.setSize=function(b,U,q=!0){if(he.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,me=U,t.width=Math.floor(b*ce),t.height=Math.floor(U*ce),q===!0&&(t.style.width=b+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(ae*ce,me*ce).floor()},this.setDrawingBufferSize=function(b,U,q){ae=b,me=U,ce=q,t.width=Math.floor(b*q),t.height=Math.floor(U*q),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(v===mn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,U,q,B){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,U,q,B),oe.viewport(J.copy(Be).multiplyScalar(je()).round())},this.getScissor=function(b){return b.copy(tt)},this.setScissor=function(b,U,q,B){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,U,q,B),oe.scissor(ee.copy(tt).multiplyScalar(je()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(b){oe.setScissorTest(X=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){gt=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,q=!0){let B=0;if(b){let G=!1;if(se!==null){const be=se.texture.format;G=m.has(be)}if(G){const be=se.texture.type,Ce=d.has(be),Me=N.getClearColor(),Ae=N.getClearAlpha(),De=Me.r,qe=Me.g,nt=Me.b;Ce?(S[0]=De,S[1]=qe,S[2]=nt,S[3]=Ae,L.clearBufferuiv(L.COLOR,0,S)):(A[0]=De,A[1]=qe,A[2]=nt,A[3]=Ae,L.clearBufferiv(L.COLOR,0,A))}else B|=L.COLOR_BUFFER_BIT}U&&(B|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N.dispose(),ye.dispose(),Z.dispose(),Le.dispose(),we.dispose(),w.dispose(),le.dispose(),H.dispose(),xe.dispose(),Ue.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ol),he.removeEventListener("sessionend",Fl),vi.stop()};function ke(b){b.preventDefault(),_c("WebGLRenderer: Context Lost."),D=!0}function Ke(){_c("WebGLRenderer: Context Restored."),D=!1;const b=rt.autoReset,U=_e.enabled,q=_e.autoUpdate,B=_e.needsUpdate,G=_e.type;Ze(),rt.autoReset=b,_e.enabled=U,_e.autoUpdate=q,_e.needsUpdate=B,_e.type=G}function Ee(b){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){const U=b.target;U.removeEventListener("dispose",pt),kt(U)}function kt(b){ii(b),we.remove(b)}function ii(b){const U=we.get(b).programs;U!==void 0&&(U.forEach(function(q){ie.releaseProgram(q)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,q,B,G,be){U===null&&(U=Se);const Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,Me=Xd(b,U,q,B,G);oe.setMaterial(B,Ce);let Ae=q.index,De=1;if(B.wireframe===!0){if(Ae=H.getWireframeAttribute(q),Ae===void 0)return;De=2}const qe=q.drawRange,nt=q.attributes.position;let Ne=qe.start*De,it=(qe.start+qe.count)*De;be!==null&&(Ne=Math.max(Ne,be.start*De),it=Math.min(it,(be.start+be.count)*De)),Ae!==null?(Ne=Math.max(Ne,0),it=Math.min(it,Ae.count)):nt!=null&&(Ne=Math.max(Ne,0),it=Math.min(it,nt.count));const Dt=it-Ne;if(Dt<0||Dt===1/0)return;xe.setup(G,B,Me,q,Ae);let yt,vt=Y;if(Ae!==null&&(yt=M.get(Ae),vt=ve,vt.setIndex(yt)),G.isMesh)B.wireframe===!0?(oe.setLineWidth(B.wireframeLinewidth*je()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(G.isLine){let $t=B.linewidth;$t===void 0&&($t=1),oe.setLineWidth($t*je()),G.isLineSegments?vt.setMode(L.LINES):G.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else G.isPoints?vt.setMode(L.POINTS):G.isSprite&&vt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(We.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const $t=G._multiDrawStarts,Pe=G._multiDrawCounts,en=G._multiDrawCount,dt=Ae?M.get(Ae).bytesPerElement:1,Si=we.get(B).currentProgram.getUniforms();for(let Yt=0;Yt<en;Yt++)Si.setValue(L,"_gl_DrawID",Yt),vt.render($t[Yt]/dt,Pe[Yt])}else if(G.isInstancedMesh)vt.renderInstances(Ne,Dt,G.count);else if(q.isInstancedBufferGeometry){const $t=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,$t);vt.renderInstances(Ne,Dt,Pe)}else vt.render(Ne,Dt)};function Ul(b,U,q,B){O!==null&&b.isNodeMaterial&&O.setObject(B,b),lt===!0&&Q.setState(b,q,!1),b.transparent===!0&&b.side===Kn&&b.forceSinglePass===!1?(b.side=sn,b.needsUpdate=!0,ys(b,U,B),b.side=Ii,b.needsUpdate=!0,ys(b,U,B),b.side=Kn):ys(b,U,B)}this.compile=function(b,U,q=null){q===null&&(q=b),O!==null&&O.renderStart(b,U,q),T=Z.get(q),T.init(U),E.push(T),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),bt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,bt),lt===!0&&Q.setGlobalState(this.clippingPlanes,U),O!==null&&_e.render(T.state.shadowsArray,q,U);const B=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const be=G.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){const Me=be[Ce];Ul(Me,q,U,G),B.add(Me)}else Ul(be,q,U,G),B.add(be)}),T=E.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(b,U,q=null){const B=this.compile(b,U,q);return new Promise(G=>{function be(){if(B.forEach(function(Ce){const Ae=we.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&B.delete(Ce)}),B.size===0){G(b);return}setTimeout(be,10)}We.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let pa=null;function Wd(b){pa&&pa(b)}function Ol(){vi.stop()}function Fl(){vi.start()}const vi=new Pd;vi.setAnimationLoop(Wd),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(b){pa=b,he.setAnimationLoop(b),b===null?vi.stop():vi.start()},he.addEventListener("sessionstart",Ol),he.addEventListener("sessionend",Fl),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(b,U);const q=he.enabled===!0&&he.isPresenting===!0,B=I!==null&&(se===null||q)&&I.begin(C,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,U,se),T=Z.get(b,E.length),T.init(U),T.state.textureUnits=Le.getTextureUnits(),E.push(T),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ie.setFromArrayCamera(U):ue.setFromProjectionMatrix(Mt,Rn,U.reversedDepth),bt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,bt),R=ye.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&ma(Ce,U,-1/0,C.sortObjects)}ma(b,U,0,C.sortObjects),R.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(ze,gt),Oe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Oe&&N.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Q.beginShadows();const G=T.state.shadowsArray;if(_e.render(G,b,U),lt===!0&&Q.endShadows(),(B&&I.hasRenderPass())===!1){const Ce=R.opaque,Me=R.transmissive;if(T.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(Me.length>0)for(let De=0,qe=Ae.length;De<qe;De++){const nt=Ae[De];kl(Ce,Me,b,nt)}Oe&&N.render(b);for(let De=0,qe=Ae.length;De<qe;De++){const nt=Ae[De];Bl(R,b,nt,nt.viewport)}}else Me.length>0&&kl(Ce,Me,b,U),Oe&&N.render(b),Bl(R,b,U)}se!==null&&V===0&&(Le.updateMultisampleRenderTarget(se),Le.updateRenderTargetMipmap(se)),B&&I.end(C),b.isScene===!0&&b.onAfterRender(C,b,U),xe.resetDefaultState(),W=-1,K=null,E.pop(),E.length>0?(T=E[E.length-1],Le.setTextureUnits(T.state.textureUnits),lt===!0&&Q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,O!==null&&O.renderEnd()};function ma(b,U,q,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Ce=U.isArrayCamera?Ie:ue;if(!b.frustumCulled||b.intersectsFrustum(Ce)){B&&ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const Me=le.update(b),Ae=b.material;Ae.visible&&R.push(b,Me,Ae,q,ne.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Ce=U.isArrayCamera?Ie:ue;if(!b.frustumCulled||b.intersectsFrustum(Ce)){const Me=le.update(b),Ae=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ne.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ne.copy(Me.boundingSphere.center)),ne.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ae)){const De=Me.groups;for(let qe=0,nt=De.length;qe<nt;qe++){const Ne=De[qe],it=Ae[Ne.materialIndex];it&&it.visible&&R.push(b,Me,it,q,ne.z,Ne,U)}}else Ae.visible&&R.push(b,Me,Ae,q,ne.z,null,U)}}}const be=b.children;for(let Ce=0,Me=be.length;Ce<Me;Ce++)ma(be[Ce],U,q,B)}function Bl(b,U,q,B){const{opaque:G,transmissive:be,transparent:Ce}=b;T.setupLightsView(q),lt===!0&&Q.setGlobalState(C.clippingPlanes,q),B&&oe.viewport(J.copy(B)),G.length>0&&ir(G,U,q),be.length>0&&ir(be,U,q),Ce.length>0&&ir(Ce,U,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function kl(b,U,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){const Ne=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Fn(1,1,{generateMipmaps:!0,type:Ne?Hn:mn,minFilter:fi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const be=T.state.transmissionRenderTarget[B.id],Ce=B.viewport||J;be.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const Me=C.getRenderTarget(),Ae=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(z),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Oe&&N.render(q);const qe=C.toneMapping;C.toneMapping=Qn;const nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),lt===!0&&Q.setGlobalState(C.clippingPlanes,B),ir(b,q,B),Le.updateMultisampleRenderTarget(be),Le.updateRenderTargetMipmap(be),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let it=0,Dt=U.length;it<Dt;it++){const yt=U[it],{object:vt,geometry:$t,material:Pe,group:en}=yt;if(Pe.side===Kn&&vt.layers.test(B.layers)){const dt=Pe.side;Pe.side=sn,Pe.needsUpdate=!0,Hl(vt,q,B,$t,Pe,en),Pe.side=dt,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Le.updateMultisampleRenderTarget(be),Le.updateRenderTargetMipmap(be))}C.setRenderTarget(Me,Ae,De),C.setClearColor(z,de),nt!==void 0&&(B.viewport=nt),C.toneMapping=qe}function ir(b,U,q){const B=U.isScene===!0?U.overrideMaterial:null;for(let G=0,be=b.length;G<be;G++){const Ce=b[G],{object:Me,geometry:Ae,group:De}=Ce;let qe=Ce.material;qe.allowOverride===!0&&B!==null&&(qe=B),Me.layers.test(q.layers)&&Hl(Me,U,q,Ae,qe,De)}}function Hl(b,U,q,B,G,be){O!==null&&G.isNodeMaterial&&O.setObject(b,G),b.onBeforeRender(C,U,q,B,G,be),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(C,U,q,B,b,be),G.transparent===!0&&G.side===Kn&&G.forceSinglePass===!1?(G.side=sn,G.needsUpdate=!0,C.renderBufferDirect(q,U,B,G,b,be),G.side=Ii,G.needsUpdate=!0,C.renderBufferDirect(q,U,B,G,b,be),G.side=Kn):C.renderBufferDirect(q,U,B,G,b,be),b.onAfterRender(C,U,q,B,G,be)}function zl(b){let U=0;for(const q of b)q.texture!==null&&U++;return U}function ys(b,U,q){U.isScene!==!0&&(U=Se);const B=we.get(b),G=T.state.lights,be=T.state.shadowsArray,Ce=G.state.version,Me=ie.getParameters(b,G.state,be,U,q,T.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(Me);let De=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=w.get(b.envMap||B.environment,qe),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",pt),De=new Map,B.programs=De,B.programVariants=new Map);let nt=De.get(Ae);if(nt!==void 0){if(B.currentProgram===nt&&B.lightsStateVersion===Ce)return Vl(b,Me),nt}else Me.uniforms=ie.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,q,Me),b.onBeforeCompile(Me,C),nt=ie.acquireProgram(Me,Ae),De.set(Ae,nt),B.uniforms=Me.uniforms;const Ne=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Vl(b,Me),B.needsLights=$d(b),B.lightsStateVersion=Ce,B.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.sunLights.value=G.state.sun,Ne.sunLightShadows.value=G.state.sunShadow,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.sunShadowMatrix.value=G.state.sunShadowMatrix,Ne.sunShadowCascade.value=G.state.sunShadowCascade,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=zl(T.state.lightProbeGridArray),B.currentProgram=nt,B.uniformsList=null,nt}function jd(b,U,q,B,G){const be=we.get(b),Ce=be.currentProgram.id+","+B+","+G;let Me=be.programVariants.get(Ce);return Me===void 0?(Me=ys(b,U,q),be.programVariants.set(Ce,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=B,be.toneMapping=G),Me}function Gl(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=$r.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Vl(b,U){const q=we.get(b);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Xd(b,U,q,B,G){U.isScene!==!0&&(U=Se),Le.resetTextureUnits();const be=U.fog,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,Me=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,De=w.get(B.envMap||Ce,Ae),qe=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ne=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color;let yt=Qn;B.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=C.toneMapping);const vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$t=vt!==void 0?vt.length:0,Pe=we.get(B),en=T.state.lights;if(lt===!0&&(bt===!0||b!==K)){const At=b===K&&B.id===W;Q.setState(B,b,At)}let dt=!1,Si=!1;B.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==en.state.version||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==De||B.fog===!0&&Pe.fog!==be||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==nt||Pe.morphTargets!==Ne||Pe.morphNormals!==it||Pe.morphColors!==Dt||Pe.morphTargetsCount!==$t||Pe.numLightProbeGrids!==zl(T.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==Me||Pe.toneMapping!==yt)&&(Si=!0):(dt=!0,Pe.__version=B.version);let Yt=Pe.currentProgram;(dt===!0||Si===!0)&&(Yt=Si===!0?jd(B,U,G,Me,yt):ys(B,U,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Yt,Pe));let sr=!1,si=!1,Mi=!1;const at=Yt.getUniforms(),jt=Pe.uniforms;if(oe.useProgram(Yt.program)&&(sr=!0,si=!0,Mi=!0),B.id!==W&&(W=B.id,si=!0),sr||K!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(L,"projectionMatrix",b.projectionMatrix),at.setValue(L,"viewMatrix",b.matrixWorldInverse);const Ht=at.map.cameraPosition;Ht!==void 0&&Ht.setValue(L,un.setFromMatrixPosition(b.matrixWorld)),Fe.logarithmicDepthBuffer&&at.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&at.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,si=!0,Mi=!0)}if(Pe.needsLights&&(en.state.sunShadowMap.length>0&&at.setValue(L,"sunShadowMap",en.state.sunShadowMap,Le),en.state.directionalShadowMap.length>0&&at.setValue(L,"directionalShadowMap",en.state.directionalShadowMap,Le),en.state.spotShadowMap.length>0&&at.setValue(L,"spotShadowMap",en.state.spotShadowMap,Le),en.state.pointShadowMap.length>0&&at.setValue(L,"pointShadowMap",en.state.pointShadowMap,Le)),G.isSkinnedMesh){at.setOptional(L,G,"bindMatrix"),at.setOptional(L,G,"bindMatrixInverse");const At=G.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),at.setValue(L,"boneTexture",At.boneTexture,Le))}G.isBatchedMesh&&(at.setOptional(L,G,"batchingTexture"),at.setValue(L,"batchingTexture",G._matricesTexture,Le),at.setOptional(L,G,"batchingIdTexture"),at.setValue(L,"batchingIdTexture",G._indirectTexture,Le),at.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(L,"batchingColorTexture",G._colorsTexture,Le));const Sn=q.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&te.update(G,q,Yt),(si||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,at.setValue(L,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=m0()),si){if(at.setValue(L,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&qd(jt,Mi),be&&B.fog===!0&&ge.refreshFogUniforms(jt,be),ge.refreshMaterialUniforms(jt,B,ce,me,T.state.transmissionRenderTarget[b.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const At=y;let Ht=0;for(const zn of T.state.lightProbeGridArray)zn.texture!==null&&(At.textures[Ht]=zn.texture,At.min[Ht]=zn.boundingBox.min,At.max[Ht]=zn.boundingBox.max,At.resolution[Ht]=zn.resolution,Ht++);for(const zn in At)At[zn].length=Ht;jt.probesSH.value=At.textures,jt.probesMin.value=At.min,jt.probesMax.value=At.max,jt.probesResolution.value=At.resolution}$r.upload(L,Gl(Pe),jt,Le)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($r.upload(L,Gl(Pe),jt,Le),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&at.setValue(L,"center",G.center),at.setValue(L,"modelViewMatrix",G.modelViewMatrix),at.setValue(L,"normalMatrix",G.normalMatrix),at.setValue(L,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const At=B.uniformsGroups;for(let Ht=0,zn=At.length;Ht<zn;Ht++){const jl=At[Ht];Ue.update(jl,Yt),Ue.bind(jl,Yt)}}return Yt}function qd(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function $d(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,U,q){const B=we.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),we.get(b.texture).__webglTexture=U,we.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const q=we.get(b);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,q=0){se=b,$=U,V=q;let B=null,G=!1,be=!1;if(b){const Me=we.get(b);if(Me.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(L.FRAMEBUFFER,Me.__webglFramebuffer),J.copy(b.viewport),ee.copy(b.scissor),fe=b.scissorTest,oe.viewport(J),oe.scissor(ee),oe.setScissorTest(fe),W=-1;return}else if(Me.__webglFramebuffer===void 0)Le.setupRenderTarget(b);else if(Me.__hasExternalTextures)Le.rebindTextures(b,we.get(b.texture).__webglTexture,we.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const qe=b.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&we.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(b)}}const Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(be=!0);const De=we.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[U])?B=De[U][q]:B=De[U],G=!0):b.samples>0&&Le.useMultisampledRTT(b)===!1?B=we.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[q]:B=De,J.copy(b.viewport),ee.copy(b.scissor),fe=b.scissorTest}else J.copy(Be).multiplyScalar(ce).floor(),ee.copy(tt).multiplyScalar(ce).floor(),fe=X;if(q!==0&&(B=j),oe.bindFramebuffer(L.FRAMEBUFFER,B)&&oe.drawBuffers(b,B),oe.viewport(J),oe.scissor(ee),oe.setScissorTest(fe),G){const Me=we.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,q)}else if(be){const Me=U;for(let Ae=0;Ae<b.textures.length;Ae++){const De=we.get(b.textures[Ae]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ae,De.__webglTexture,q,Me)}}else if(b!==null&&q!==0){const Me=we.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,q)}W=-1};function Wl(b){const U=we.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Fe.textureFormatReadable(b.format),U.__typeReadable=Fe.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,q,B,G,be,Ce,Me=0){if(!(b&&b.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){oe.bindFramebuffer(L.FRAMEBUFFER,Ae);try{const De=b.textures[Me],qe=De.format,nt=De.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me);const Ne=Wl(De);if(Ne.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&q>=0&&q<=b.height-G&&L.readPixels(U,q,B,G,pe.convert(qe),pe.convert(nt),be)}finally{const De=se!==null?we.get(se).__webglFramebuffer:null;oe.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,U,q,B,G,be,Ce,Me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=b.width-B&&q>=0&&q<=b.height-G){oe.bindFramebuffer(L.FRAMEBUFFER,Ae);const De=b.textures[Me],qe=De.format,nt=De.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me);const Ne=Wl(De);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),L.readPixels(U,q,B,G,pe.convert(qe),pe.convert(nt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const Dt=se!==null?we.get(se).__webglFramebuffer:null;oe.bindFramebuffer(L.FRAMEBUFFER,Dt);const yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ap(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(it),L.deleteSync(yt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,q=0){const B=Math.pow(2,-q),G=Math.floor(b.image.width*B),be=Math.floor(b.image.height*B),Ce=U!==null?U.x:0,Me=U!==null?U.y:0;Le.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ce,Me,G,be),oe.unbindTexture()},this.copyTextureToTexture=function(b,U,q=null,B=null,G=0,be=0){let Ce,Me,Ae,De,qe,nt,Ne,it,Dt;const yt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(q!==null)Ce=q.max.x-q.min.x,Me=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,qe=q.min.y,nt=q.isBox3?q.min.z:0;else{const at=Math.pow(2,-G);Ce=Math.floor(yt.width*at),Me=Math.floor(yt.height*at),b.isDataArrayTexture?Ae=yt.depth:b.isData3DTexture?Ae=Math.floor(yt.depth*at):Ae=1,De=0,qe=0,nt=0}B!==null?(Ne=B.x,it=B.y,Dt=B.z):(Ne=0,it=0,Dt=0);const vt=pe.convert(U.format),$t=pe.convert(U.type);let Pe;U.isData3DTexture?(Le.setTexture3D(U,0),Pe=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Le.setTexture2DArray(U,0),Pe=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(U,0),Pe=L.TEXTURE_2D),oe.activeTexture(L.TEXTURE0),oe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const en=oe.getParameter(L.UNPACK_ROW_LENGTH),dt=oe.getParameter(L.UNPACK_IMAGE_HEIGHT),Si=oe.getParameter(L.UNPACK_SKIP_PIXELS),Yt=oe.getParameter(L.UNPACK_SKIP_ROWS),sr=oe.getParameter(L.UNPACK_SKIP_IMAGES);oe.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,De),oe.pixelStorei(L.UNPACK_SKIP_ROWS,qe),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,nt);const si=b.isDataArrayTexture||b.isData3DTexture,Mi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const at=we.get(b),jt=we.get(U),Sn=we.get(at.__renderTarget),At=we.get(jt.__renderTarget);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ht=0;Ht<Ae;Ht++)si&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(b).__webglTexture,G,nt+Ht),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(U).__webglTexture,be,Dt+Ht)),L.blitFramebuffer(De,qe,De+Ce,qe+Me,Ne,it,Ne+Ce,it+Me,L.DEPTH_BUFFER_BIT,L.NEAREST);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||we.has(b)){const at=we.get(b),jt=we.get(U);oe.bindFramebuffer(L.READ_FRAMEBUFFER,P),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let Sn=0;Sn<Ae;Sn++)si?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.__webglTexture,G,nt+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,at.__webglTexture,G),Mi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,be,Dt+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,be),G!==0?L.blitFramebuffer(De,qe,De+Ce,qe+Me,Ne,it,Ne+Ce,it+Me,L.COLOR_BUFFER_BIT,L.NEAREST):Mi?L.copyTexSubImage3D(Pe,be,Ne,it,Dt+Sn,De,qe,Ce,Me):L.copyTexSubImage2D(Pe,be,Ne,it,De,qe,Ce,Me);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Mi?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Pe,be,Ne,it,Dt,Ce,Me,Ae,vt,$t,yt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,be,Ne,it,Dt,Ce,Me,Ae,vt,yt.data):L.texSubImage3D(Pe,be,Ne,it,Dt,Ce,Me,Ae,vt,$t,yt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,be,Ne,it,Ce,Me,vt,$t,yt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,be,Ne,it,yt.width,yt.height,vt,yt.data):L.texSubImage2D(L.TEXTURE_2D,be,Ne,it,Ce,Me,vt,$t,yt);oe.pixelStorei(L.UNPACK_ROW_LENGTH,en),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,Si),oe.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,sr),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&L.generateMipmap(Pe),oe.unbindTexture()},this.initRenderTarget=function(b){we.get(b).__webglFramebuffer===void 0&&Le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Le.setTextureCube(b,0):b.isData3DTexture?Le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Le.setTexture2DArray(b,0):Le.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){$=0,V=0,se=null,oe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const xh={type:"change"},Nl={type:"start"},Gd={type:"end"},Br=new bl,_h=new Yn,x0=Math.cos(70*pd.DEG2RAD),Ot=new F,on=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},to=1e-6;class _0 extends ym{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new xi,this._lastTargetPosition=new F,this._quat=new xi().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $c,this._sphericalDelta=new $c,this._scale=1,this._panOffset=new F,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new F,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S0.bind(this),this._onPointerDown=v0.bind(this),this._onPointerUp=M0.bind(this),this._onContextMenu=R0.bind(this),this._onMouseWheel=E0.bind(this),this._onKeyDown=T0.bind(this),this._onTouchStart=A0.bind(this),this._onTouchMove=w0.bind(this),this._onMouseDown=y0.bind(this),this._onMouseMove=b0.bind(this),this._interceptControlDown=C0.bind(this),this._interceptControlUp=N0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xh),this.update(),this.state=ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Ot.copy(t).sub(this.target),Ot.applyQuaternion(this._quat),this._spherical.setFromVector3(Ot),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ot.setFromSpherical(this._spherical),Ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ot.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Br.origin.copy(this.object.position),Br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Br.direction))<x0?this.object.lookAt(this.target):(_h.setFromNormalAndCoplanarPoint(this.object.up,this.target),Br.intersectPlane(_h,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>to||8*(1-this._lastQuaternion.dot(this.object.quaternion))>to||this._lastTargetPosition.distanceToSquared(this.target)>to?(this.dispatchEvent(xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ot.setFromMatrixColumn(t,0),Ot.multiplyScalar(-e),this._panOffset.add(Ot)}_panUp(e,t){this.screenSpacePanning===!0?Ot.setFromMatrixColumn(t,1):(Ot.setFromMatrixColumn(t,0),Ot.crossVectors(this.object.up,Ot)),Ot.multiplyScalar(e),this._panOffset.add(Ot)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ot.copy(s).sub(this.target);let r=Ot.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function v0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function S0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function M0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gd),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function y0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ut.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ut.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Nl)}function b0(n){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function E0(n){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(n.preventDefault(),this.dispatchEvent(Nl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Gd))}function T0(n){this.enabled!==!1&&this._handleKeyDown(n)}function A0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(n),this.state=ut.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(n),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ut.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Nl)}function w0(n){switch(this._trackPointer(n),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ut.NONE}}function R0(n){this.enabled!==!1&&n.preventDefault()}function C0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class P0 extends xd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Ss;e.deleteAttribute("uv");const t=new Zo({side:sn}),i=new Zo,s=new xm(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Wp(e,i,6),o=new Wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new Ut(e,ss(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Ut(e,ss(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Ut(e,ss(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new Ut(e,ss(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const p=new Ut(e,ss(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const g=new Ut(e,ss(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ss(n){return new um({color:0,emissive:16777215,emissiveIntensity:n})}const L0={front:0,side:Math.PI/2,back:Math.PI},kr=new $e("#ddd7cd"),D0=new $e("#1f78b4"),I0=new $e("#e4572e"),U0=15774761,O0=14243896,vh=.52;function F0(n,e){const t=new Zo({roughness:.55,metalness:0});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,{uSkin:{value:n.skin},uTop:{value:n.top},uBottom:{value:n.bottom},uHeat:e}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 garment;
attribute vec3 heat;
varying vec2 vGarment;
varying vec3 vHeat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGarment = garment;
vHeat = heat;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkin;
uniform vec3 uTop;
uniform vec3 uBottom;
uniform float uHeat;
varying vec2 vGarment;
varying vec3 vHeat;
float clothMask;`).replace("#include <color_fragment>",`#include <color_fragment>
        float aT = max(fwidth(vGarment.x), 1e-4);
        float aB = max(fwidth(vGarment.y), 1e-4);
        float isTop = smoothstep(-aT, aT, vGarment.x);
        float isBottom = smoothstep(-aB, aB, vGarment.y);
        vec3 col = mix(mix(uSkin, uBottom, isBottom), uTop, isTop);
        clothMask = max(isTop, isBottom);
        diffuseColor.rgb = mix(col, vHeat, uHeat);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(0.5, 0.9, clothMask), 0.65, uHeat);`)},t}function B0(n){const e=re.useRef(null),t=re.useRef(null),i=re.useRef(n);i.current=n;const s=re.useRef(null);re.useEffect(()=>{const v=e.current;if(!v)return;let m;try{m=new g0({antialias:!0,alpha:!0})}catch{i.current.onUnavailable?.();return}const{body:d}=i.current;m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.toneMapping=dl,m.domElement.style.touchAction="none",m.domElement.setAttribute("role","img"),m.domElement.setAttribute("aria-label",i.current.label),v.prepend(m.domElement);const S=new xd,A=new Js(m),y=A.fromScene(new P0,.04).texture;S.environment=y,S.environmentIntensity=.75;const R=new vm(16777215,1.6);R.position.set(1.5,3,2.5),S.add(R,new mm(16777215,14275270,.5));const T=new Ut(new Tl(1.6,64),new qr({color:0,transparent:!0,opacity:.05}));T.rotation.x=-Math.PI/2,S.add(T);const x=new vn(26,1,.1,50);x.position.set(0,.95,6);const E=new _0(x,m.domElement);Object.assign(E,{enablePan:!1,enableDamping:!0,minPolarAngle:Math.PI*.32,maxPolarAngle:Math.PI*.56,rotateSpeed:.7});const I={skin:new $e,top:new $e,bottom:new $e},C=()=>{const ne=new Cn;ne.setIndex(new cn(d.index,1)),ne.setAttribute("position",new cn(new Float32Array(d.nBody*3),3)),ne.setAttribute("garment",new cn(new Float32Array(d.nBody*2),2)),ne.setAttribute("heat",new cn(new Float32Array(d.nBody*3),3));const Se={value:0},Oe=new Ut(ne,F0(I,Se)),je=new os,L=new os;return je.add(Oe),Oe.add(L),S.add(je),{geo:ne,mesh:Oe,holder:je,tapes:L,heatOn:Se,P:null,shape:null,scale:1,lift:0}},D=C(),O=C(),j=new Cn;j.setIndex(new cn(d.index,1)),j.setAttribute("position",new cn(new Float32Array(d.nBody*3),3));const P=new Ut(j,new qr({color:8087776,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));S.add(P);const k=(ne,Se)=>{if(ne.shape===Se)return!1;ne.shape=Se,ne.P=ao(d,Se,ne.P??void 0);const Oe=ne.geo.attributes.position;Oe.array.set(ne.P.subarray(0,d.nBody*3)),Oe.needsUpdate=!0,ne.geo.computeVertexNormals(),ne.geo.computeBoundingSphere();const{minY:je,height:L}=oo(d,ne.P);return ne.scale=Se.heightCm/100/L,ne.lift=-je*ne.scale,ne.mesh.scale.setScalar(ne.scale),ne.mesh.position.y=ne.lift,!0},$=(ne,Se,Oe)=>{for(const L of ne.tapes.children){const Ye=L;Ye.geometry.dispose(),Ye.material.dispose()}ne.tapes.clear();let je=null;if(!ne.P||!ne.shape)return je;for(const L of Se){const Ye=ha(d,ne.P,L,ne.shape.levels[L]).ring;if(Ye.length<3)continue;const We=Ye.reduce((we,Le)=>[we[0]+Le[0]/Ye.length,we[1]+Le[1]/Ye.length,we[2]+Le[2]/Ye.length],[0,0,0]),Fe=Ye.map(we=>new F(We[0]+(we[0]-We[0])*1.012,We[1]+(we[1]-We[1])*1.012,We[2]+(we[2]-We[2])*1.012)),oe=L===Oe,rt=new wl(new Td(Fe,!0,"centripetal"),96,(oe?.006:.0035)/ne.scale,6,!0);ne.tapes.add(new Ut(rt,new qr({color:oe?O0:U0}))),oe&&(je=Fe.reduce((we,Le)=>Le.x>we.x?Le:we))}return je},V=()=>{const ne=D,Se=O;if(!ne.P||!Se.P)return;const Oe=Se.geo.attributes.normal.array,je=Se.geo.attributes.heat,L=je.array,Ye=new $e;for(let We=0;We<d.nBody;We+=1){const Fe=We*3,oe=Se.P[Fe]*Se.scale-ne.P[Fe]*ne.scale,rt=Se.P[Fe+1]*Se.scale+Se.lift-(ne.P[Fe+1]*ne.scale+ne.lift),we=Se.P[Fe+2]*Se.scale-ne.P[Fe+2]*ne.scale,Le=(oe*Oe[Fe]+rt*Oe[Fe+1]+we*Oe[Fe+2])*100,w=Math.max(-1,Math.min(1,Le/3));Ye.copy(kr).lerp(w<0?D0:I0,Math.abs(w)**.6),L[Fe]=Ye.r,L[Fe+1]=Ye.g,L[Fe+2]=Ye.b}je.needsUpdate=!0},se=ne=>{const Se=ne.geo.attributes.heat,Oe=Se.array;for(let je=0;je<Oe.length;je+=3)Oe[je]=kr.r,Oe[je+1]=kr.g,Oe[je+2]=kr.b;Se.needsUpdate=!0},W=()=>{const ne=D.geo.attributes.position.array,Se=D.geo.attributes.normal.array,Oe=j.attributes.position,je=Oe.array,L=.002/D.scale;for(let Ye=0;Ye<ne.length;Ye+=1)je[Ye]=ne[Ye]-Se[Ye]*L;Oe.needsUpdate=!0,j.computeBoundingSphere(),P.scale.setScalar(D.scale),P.position.y=D.lift};let K=null,J=null,ee=[],fe=null,z={w:0,h:0,mode:""};const de=()=>{const ne=v.clientWidth,Se=v.clientHeight,Oe=i.current.mode;if(!ne||!Se||ne===z.w&&Se===z.h&&Oe===z.mode)return;z={w:ne,h:Se,mode:Oe},m.setSize(ne,Se),x.aspect=ne/Se;const je=1.95,L=Oe==="side"?2.25:1.1,Ye=i.current.topInset??104,We=i.current.bottomInset??0,Fe=Math.max(.45,(Se-Ye-We)/Se),oe=pd.degToRad(x.fov/2),rt=Math.max(je/Fe/2/Math.tan(oe),L/2/Math.tan(oe)/x.aspect)*1.04,we=2*rt*Math.tan(oe)/Se;E.target.set(0,.92+(Ye-We)/2*we,0);const Le=x.position.clone().sub(E.target);Le.lengthSq()<1e-6&&Le.set(0,.08,1),x.position.copy(E.target).add(Le.normalize().multiplyScalar(rt)),E.minDistance=rt*.45,E.maxDistance=rt*1.3,x.updateProjectionMatrix()},ae=()=>{const ne=i.current,Se=ne.mode!=="single"&&ne.before?ne.before:null,Oe=k(O,ne.after),je=Se?k(D,Se):!1;if(ne.look.outfit!==K){K=ne.look.outfit;const oe=Ef(d,ne.look.outfit);for(const rt of[D,O]){const we=rt.geo.attributes.garment;we.array.set(oe),we.needsUpdate=!0}}I.skin.set(jh[ne.look.skin]),I.top.set(Jr[ne.look.top]),I.bottom.set(Jr[ne.look.bottom]),D.holder.visible=ne.mode==="side"&&!!Se,D.holder.position.x=-vh,O.holder.position.x=ne.mode==="side"&&Se?vh:0,P.visible=ne.mode==="ghost"&&!!Se,O.heatOn.value=(ne.mode==="ghost"||ne.mode==="heat")&&Se?1:0,Se&&ne.mode==="heat"&&(Oe||je||O.heatOn.value)&&V(),Se&&ne.mode==="ghost"&&(se(O),W()),T.scale.setScalar(ne.mode==="side"?1.25:.7);const L=ne.selected?ll[ne.selected]:null,We=ne.showTape!==!1&&ne.mode!=="heat"?ne.tapeSites??Li:[],Fe=L&&!We.includes(L)?[...We,L]:We;J=$(O,Fe,L),$(D,ne.mode==="side"&&Se?Fe:[],L),z.mode="",de(),gt()};s.current={sync:ae,invalidate:()=>gt()};const me=()=>{const ne=t.current,Se=i.current;if(!ne)return;const Oe=v.clientWidth,je=v.clientHeight,L=Fe=>{const oe=Fe.clone().project(x);return[(oe.x+1)/2*Oe,(1-oe.y)/2*je]},Ye=[],We=Se.mode==="side"&&D.holder.visible?[D,O]:[O];if((Se.tags??[]).slice(0,We.length).forEach((Fe,oe)=>{const rt=We[oe],[we,Le]=L(new F(rt.holder.position.x,(rt.shape?.heightCm??170)/100+.06,0));Ye.push(`<div class="absolute -translate-x-1/2 whitespace-nowrap text-center" style="left:${we}px;top:${Math.max((Se.topInset??104)-52,Le-46)}px"><b class="block text-[13px] font-semibold text-[var(--shapeiro-ink)]">${no(Fe.title)}</b><span class="text-[12px] tabular-nums text-[var(--shapeiro-ink-muted)]">${no(Fe.detail)}</span></div>`)}),J&&Se.tapeLabel){const[Fe,oe]=L(J.clone().applyMatrix4(O.mesh.matrixWorld));Ye.push(`<div class="absolute -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-[var(--shapeiro-ink)] px-2 py-0.5 text-[12px] tabular-nums text-[var(--shapeiro-card)]" style="left:${Fe}px;top:${oe}px" data-testid="mannequin-tape-label">${no(Se.tapeLabel)}</div>`)}ne.innerHTML=Ye.join("")};let ce=0;const ze=()=>{ce=0;const ne=L0[i.current.view];let Se=!1;for(const Oe of[D,O]){const je=ne-Oe.holder.rotation.y;Math.abs(je)>.001?(Oe.holder.rotation.y+=je*.18,Se=!0):Oe.holder.rotation.y=ne}P.rotation.y=O.holder.rotation.y,E.update()&&(Se=!0),m.render(S,x),me(),Se&&gt()},gt=()=>{ce||(ce=requestAnimationFrame(ze))};E.addEventListener("change",gt);const Be=new ResizeObserver(()=>{de(),gt()});Be.observe(v);const tt=new Mm,X=new Re,ue=ne=>{if(!O.P||!O.shape)return null;const Se=m.domElement.getBoundingClientRect();X.set((ne.clientX-Se.left)/Se.width*2-1,-((ne.clientY-Se.top)/Se.height)*2+1),tt.setFromCamera(X,x);const Oe=tt.intersectObject(O.mesh,!1)[0];if(!Oe?.face)return null;const je=O.mesh.worldToLocal(Oe.point.clone()),L=O.geo.attributes.position,We=[Oe.face.a,Oe.face.b,Oe.face.c].reduce((Fe,oe)=>je.distanceToSquared(new F().fromBufferAttribute(L,oe))<je.distanceToSquared(new F().fromBufferAttribute(L,Fe))?oe:Fe);return fe!==O.shape&&(ee=zu(d,O.P,O.shape),fe=O.shape),Gu(d,O.P,We,ee)};let Ie=null,lt=0;const bt=ne=>{Ie={x:ne.clientX,y:ne.clientY}},Mt=ne=>{const Se=Ie;if(Ie=null,!Se||Math.hypot(ne.clientX-Se.x,ne.clientY-Se.y)>6||!i.current.onSelect)return;const Oe=ue(ne);Oe&&i.current.onSelect(Oe)},un=ne=>{!i.current.onSelect||Ie||ne.timeStamp-lt<60||(lt=ne.timeStamp,m.domElement.style.cursor=ue(ne)?"pointer":"grab")};return m.domElement.addEventListener("pointerdown",bt),m.domElement.addEventListener("pointerup",Mt),m.domElement.addEventListener("pointermove",un),ae(),()=>{cancelAnimationFrame(ce),Be.disconnect(),E.dispose(),m.domElement.removeEventListener("pointerdown",bt),m.domElement.removeEventListener("pointerup",Mt),m.domElement.removeEventListener("pointermove",un),S.traverse(ne=>{const Se=ne;Se.isMesh&&(Se.geometry.dispose(),(Array.isArray(Se.material)?Se.material:[Se.material]).forEach(Oe=>Oe.dispose()))}),y.dispose(),A.dispose(),m.dispose(),m.domElement.remove(),s.current=null}},[]);const{after:r,before:a,mode:o,look:l,selected:c,showTape:u,tapeLabel:f,topInset:p,bottomInset:g}=n,_=n.tapeSites?.join()??"";return re.useEffect(()=>{s.current?.sync()},[r,a,o,l.skin,l.outfit,l.top,l.bottom,c,u,_,f,p,g]),re.useEffect(()=>{s.current?.invalidate()}),h.jsx("div",{ref:e,className:"absolute inset-0","data-testid":"body-mannequin","data-mode":n.mode,children:h.jsx("div",{ref:t,className:"pointer-events-none absolute inset-0","aria-hidden":"true"})})}function no(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const Vd=Object.freeze(Object.defineProperty({__proto__:null,BodyModel:B0},Symbol.toStringTag,{value:"Module"}));export{j0 as A,V0 as B,zh as E,Zu as F,q0 as G,Q0 as L,ju as M,X0 as O,W0 as P,Y0 as R,Uh as _,$0 as a,K0 as b,Tn as c,sf as d,Z0 as e,J0 as f,Ma as g,ds as p,oc as w};

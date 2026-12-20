import{Ao as e,Ei as t,Gs as n,Hn as r,Ht as i,Ir as a,Ns as o,Oa as s,Oo as c,Qr as l,Qs as u,Qt as d,Si as f,Sn as p,Ui as m,Uo as h,Us as g,Vn as _,Ws as v,Xo as y,Xt as b,Y as x,Yo as S,_s as C,at as ee,bo as te,ca as w,ci as ne,ct as T,ea as re,ia as ie,ii as ae,jo as E,li as oe,ms as se,n as D,o as ce,oa as O,oi as k,ps as le,si as A,t as ue,ti as j,tt as de,uo as fe,ut as pe,wn as me,xn as he,y as ge,zn as _e}from"./three.module-M24VMpto.js";import{C as M,E as N,O as ve,T as ye,a as be,b as xe,c as Se,i as P,m as Ce,n as we,o as F,p as Te,r as Ee,s as I,v as De,w as Oe,x as ke}from"./look-mode-BaAA2IDU.js";import{h as L,t as Ae}from"./noises-CoPaB9mu.js";function je(e,t,n,r,i,a=0,o=1.8){return{p:e,power:t,range:n,decay:o,lit:!0,ember:a,light:r,flame:i,reach:e.y,changedAt:-99}}var Me=0;function Ne(e){Me=e}function Pe(e,t=null){e.lit&&(e.lit=!1,e.changedAt=Me,e.flame&&(e.flame.visible=!1),L.at(e.p),L.douse(),L.at(null),Ae.emit(e.p,3,`douse`,t))}function Fe(e){e.lit||e.gone||(e.lit=!0,e.changedAt=Me,e.flame&&(e.flame.visible=!0),L.at(e.p),L.ignite(.5),L.at(null))}function Ie(e,t,n){if(e>=t)return 0;let r=1-(e/t)**4;return r*r/Math.max(.6,e)**n}var R=new v(-6,8,4).normalize(),Le=new v,Re=[];function ze(e){let t=1;for(let n of Re){let r=n.p.distanceTo(e);r<n.r&&(t*=1-n.k*(1-(r/n.r)**4))}return t}function Be(e,t,n){let r=Re.length?ze(t):1;return r<=.001?0:r*Ve(e,t,n)}function Ve(e,t,n){let r=0;for(let n of e.lamps){let i=n.light?n.power*(n.lit?n.heat??1:n.ember):0;if(i<=0)continue;let a=n.p.distanceTo(t);a<n.range&&e.sightClear(n.p,t)&&(r+=i*Ie(a,n.range,n.decay))}for(let i of n){let n=i.p.distanceTo(t);n<7&&e.sightClear(i.p,t)&&(r+=i.k*Ie(n,7,1.6))}let i=e.moon*(e.sightClear(t,Le.copy(R).multiplyScalar(30).add(t))?1:.25);return Math.min(1,e.dark+i+(1-Math.exp(-r*.9))*(1-i))}function He(e,t,n){let r=t.crouched||t.state===`crawl`;return(Be(e,Ue.copy(t.pos).setY(t.pos.y+.35),n)+Be(e,Ue.copy(t.pos).setY(t.pos.y+(r?.7:1.25)),n))/2}var Ue=new v,We=16,Ge={value:0};function Ke(e){let t=e/1e3;Ge.value=P.retro?Math.floor(t*10)/10:t}var qe=new Map,Je=new T,Ye=new T;function Xe(e){let t=e.map(e=>new T(e).getHexString()).join(),n=qe.get(t);if(n)return n;let r=new Float32Array(64),a=e.length-1;for(let t=0;t<We;t++){let n=(1-Math.abs(1-t/(We/2)))*a,i=Math.min(a-1,Math.floor(n));Je.set(e[i]).lerp(Ye.set(e[i+1]),n-i),r.set([Je.r,Je.g,Je.b,1],t*4)}return n=new i(r,We,1,s,p),n.magFilter=n.minFilter=f,n.needsUpdate=!0,qe.set(t,n),n}function Ze(e,t=.18,n=.75){let r=new T(e);return Xe([r.clone().multiplyScalar(t),r,r.clone().lerp(new T(`#ffffff`),n)])}var Qe=.8,$e={},z=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};function et(e){let t=$e[e];if(t)return t;let n=e===`pool`||e===`crawl`||e===`glint`,r=n?96:e===`facet`?128:e===`magma`?64:32,a=n?96:e===`rise`||e===`facet`?64:32,o=new Uint8Array(r*a*4),s=e===`glint`?1.3:4.1;for(let t=0;t<a;t++)for(let i=0;i<r;i++){let c=(i+.5)/r,l=(t+.5)/a,u,d=1;if(n){let n=c*2-1,r=l*2-1,a=Math.atan2(r,n),o=Qe;for(let e=0;e<3;e++)o+=.07/(e+1)*Math.sin([3,5,7][e]*a+s*(e+1));let f=Math.max(0,Math.min(1,(Math.hypot(n,r)-(o-.08))/.13));if(d=1-f*f*(3-2*f),e===`pool`)u=Math.min(Math.hypot(n+.35,r-.2),Math.hypot(n-.3,r+.35),Math.hypot(n-.1,r-.45))*2.6+.06*z(i,t),d*=.6+.4*z(i>>1,t>>1);else if(e===`crawl`)u=n*1.7+r*.9+.35*Math.sin(r*5+n*3)+.2*Math.sin(n*7-r*4)+.08*z(i,t),d*=.55+.45*z(i>>2,t>>2);else{let e=n*5+.7*Math.sin(r*3),t=r*5+.7*Math.sin(n*3+1),i=e-Math.floor(e),a=t-Math.floor(t),o=Math.min(i,1-i,a,1-a)<.07;u=o?.5:z(Math.floor(e),Math.floor(t))+.1*(i+a),d*=o?1:.75}}else if(e===`swirl`)u=c*2+l*1.5+.08*z(i,t);else if(e===`march`)u=c*4+.06*z(i&-2,t),d=.55+.45*Math.sin(Math.PI*l);else if(e===`bands`)u=l*2.5+.12*z(i&-2,0);else if(e===`magma`){let e=c*7+.9*Math.sin(l*9+c*6),t=l*4.5+.8*Math.sin(c*11+2),n=e-Math.floor(e),r=t-Math.floor(t);d=+(Math.min(n,1-n,r,1-r)<.13),u=z(Math.floor(e),Math.floor(t))*.6+c*1.5+l}else if(e===`facet`){let e=c*8+.6*Math.sin(l*7),t=l*5+.6*Math.sin(c*9+1),n=e-Math.floor(e),r=t-Math.floor(t),i=Math.min(n,1-n,r,1-r)<.05,a=z(Math.floor(e),Math.floor(t));u=i?.5:a+.15*(n+r),d=i?1:a>.75?.6:0}else{let e=z(i,7);u=l*3+e*.35,d=(.55+.45*e)*Math.min(1,(1-l)/.66)}let f=(t*r+i)*4;o[f]=Math.round((u%1+1)%1*255),o[f+1]=Math.round(Math.max(0,Math.min(1,d))*255),o[f+3]=255}let c=new i(o,r,a);return c.magFilter=c.minFilter=f,c.wrapS=c.wrapT=te,c.needsUpdate=!0,$e[e]=c}var tt=`
uniform sampler2D cycleRamp;
uniform float cycleT, cycleSpeed, cycleBase, cycleHeat;
vec3 cycleAt( float v ) { return texture2D( cycleRamp, vec2( ( mod( v, 16.0 ) + 0.5 ) / 16.0, 0.5 ) ).rgb; }
float cycleBayer( vec2 p ) {
	const float m[ 16 ] = float[ 16 ]( 0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0 );
	ivec2 i = ivec2( mod( p, 4.0 ) );
	return ( m[ i.x + i.y * 4 ] + 0.5 ) / 16.0;
}
`,nt=`
#ifdef USE_MAP
	vec4 cycleI = texture2D( map, vMapUv );
	float cycleV = cycleI.r * 16.0 + cycleBase + cycleSpeed * cycleT;
	#ifdef CYCLE_STEP
		vec3 cycleC = cycleAt( floor( cycleV ) );
		if ( cycleI.g < cycleBayer( gl_FragCoord.xy ) ) discard;
	#else
		vec3 cycleC = mix( cycleAt( floor( cycleV ) ), cycleAt( floor( cycleV ) + 1.0 ), fract( cycleV ) );
		#ifdef CYCLE_ALPHA
			diffuseColor.a *= cycleI.g;
		#else
			cycleC *= cycleI.g;
		#endif
	#endif
	diffuseColor.rgb *= mix( cycleC, vec3( 1.0 ), cycleHeat );
#endif
`;function rt(e,t,n,r={},i=!1){let a=new A({...r,map:et(e)}),o={cycleT:Ge,cycleRamp:{value:t},cycleSpeed:{value:0},cycleBase:{value:0},cycleHeat:{value:0}};return a.userData.cycle=o,it(a,n),P.retro&&(a.defines={...a.defines,CYCLE_STEP:``}),i&&(a.defines={...a.defines,CYCLE_ALPHA:``}),a.onBeforeCompile=function(e){l.prototype.onBeforeCompile.call(this,e,void 0),Object.assign(e.uniforms,o),e.fragmentShader=e.fragmentShader.replace(`#include <map_pars_fragment>`,`#include <map_pars_fragment>
`+tt).replace(`#include <map_fragment>`,nt)},a.customProgramCacheKey=()=>`cycle`,a}function it(e,t){let n=e.userData.cycle,r=Math.max(-20,Math.min(20,t));if(r===n.cycleSpeed.value)return;let i=n.cycleBase.value+n.cycleSpeed.value*Ge.value;n.cycleSpeed.value=r,n.cycleBase.value=(i-r*Ge.value)%We}function at(e,t){e.userData.cycle.cycleRamp.value=t}function ot(e,t){e.userData.cycle.cycleHeat.value=Math.max(0,Math.min(1,t))}var st=new URL(`day-B2fleZ7T.jpg`,import.meta.url).href,ct=new URL(`dusk-D9eDBG_M.jpg`,import.meta.url).href,lt=new URL(`moon-RRPljFYe.jpg`,import.meta.url).href,ut=new URL(`night-CvO7kskd.jpg`,import.meta.url).href,dt=new URL(`rain-CCeKUD0R.jpg`,import.meta.url).href,ft=new URL(`stars-BE4Rcjy6.jpg`,import.meta.url).href,pt={};try{pt=Object.assign({"../assets/sky/day.jpg":st,"../assets/sky/dusk.jpg":ct,"../assets/sky/moon.jpg":lt,"../assets/sky/night.jpg":ut,"../assets/sky/rain.jpg":dt,"../assets/sky/stars.jpg":ft})}catch{}var mt=e=>Object.entries(pt).find(([t])=>t.endsWith(`/${e}.jpg`))?.[1]??``,B=ve.sky,V={texels:B.texels,gain:B.gain,levels:B.levels,zenith:B.zenith,horizon:B.horizon,wind:B.wind,cirrus:B.cirrus,twinkle:B.twinkle,stars:B.stars,turn:B.turn,moon:B.moon,moonPx:B.moonPx,sun:B.sun,sunPx:B.sunPx,drift:B.drift},ht={day:{zen:`#3566b0`,hor:`#b4c8dc`,hs:`#e4e6e2`,cl:`#f6f4ee`,cs:`#8a92a0`,sun:`#fff0d4`,night:0,cir:1},dusk:{zen:`#1d2a58`,hor:`#5c5a86`,hs:`#ff9a5c`,cl:`#ffbf8c`,cs:`#4c3e5c`,sun:`#ffb070`,night:.35,cir:1},dawn:{zen:`#2a3a6a`,hor:`#a39aae`,hs:`#ffbe8a`,cl:`#ffd6b8`,cs:`#5e5670`,sun:`#ffd09a`,night:.15,cir:1},night:{zen:`#010309`,hor:`#070c18`,hs:`#0b1222`,cl:`#2e3850`,cs:`#07090f`,sun:`#000000`,night:1,cir:.4},over:{zen:`#6e7782`,hor:`#9aa1a9`,hs:`#a8aeb5`,cl:`#b3b8be`,cs:`#555c66`,sun:`#404040`}},gt=[`zen`,`hor`,`hs`,`cl`,`cs`,`sun`],_t={day:{u:.5938,v:.2412,gain:1},dusk:{u:.6333,v:.4551,gain:1},night:{u:.5996,v:.4023,gain:.09},rain:{u:.4678,v:.3086,gain:1}},vt=`
uniform vec3 skySun; uniform vec3 skyMoon; uniform mat4 skyVP; uniform vec2 skyRes;
uniform float skPhoto; uniform sampler2D skMap; uniform sampler2D skMap2; uniform float skMix; uniform float skRot; uniform float skRot2;
uniform float skTex; uniform float skGain; uniform float skLev;
uniform float skStarAmt; uniform float skT; uniform sampler2D skStar; uniform sampler2D skMoonMap; uniform vec2 skWindL;
uniform vec3 skZen; uniform vec3 skHor; uniform vec3 skHorSun; uniform vec3 skCLit; uniform vec3 skCShade; uniform vec3 skSunCol;
uniform float skMoonPx; uniform float skSunR; uniform float skSunPx; uniform float skGZ; uniform float skGH; uniform float skCov;
uniform float skNight; uniform float skTwk; uniform float skMoonR; uniform float skCir; uniform float skStarRot;
varying vec3 vD;
float lh(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float lh3(vec3 p){vec3 p3=fract(p*0.1031);p3+=dot(p3,p3.zyx+31.32);return fract((p3.x+p3.y)*p3.z);}
float lnz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(lh(i),lh(i+vec2(1.0,0.0)),f.x),mix(lh(i+vec2(0.0,1.0)),lh(i+vec2(1.0,1.0)),f.x),f.y);}
float lfbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<6;i++){s+=a*lnz(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(3.1,1.7);a*=0.5;}return s;}
float cloudD(vec2 p){vec2 w=vec2(lfbm(p*0.5+vec2(5.2,1.3)),lfbm(p*0.5+vec2(1.7,9.2)));return lfbm(p*0.8+w*0.45);}
// (the sky read on its own grid of texels: so many round, half that from the ground to the top)
vec3 skyQuant(vec3 d){vec2 n=vec2(skTex,skTex*0.5);float az=atan(d.z,d.x),el=asin(clamp(d.y,-1.0,1.0));az=(floor(az/6.2831853*n.x)+0.5)/n.x*6.2831853;el=(floor(el/3.1415927*n.y)+0.5)/n.y*3.1415927;return vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));}
vec3 layeredSky(vec3 d0){
  vec3 d=skyQuant(d0);
  vec3 S=normalize(skySun);float up=d.y,sd=max(dot(d,S),0.0),sunUp=smoothstep(-0.12,0.05,S.y);
  vec2 hz=normalize(d.xz+vec2(1e-5)),sz=normalize(S.xz+vec2(1e-5));
  float toward=dot(hz,sz)*0.5+0.5;
  vec3 hor=mix(skHor,skHorSun,pow(toward,3.0));
  vec3 col=mix(hor,skZen,pow(max(up,0.0),0.45));
  col+=skSunCol*(pow(sd,6.0)*0.22+pow(sd,48.0)*0.55)*sunUp;
  if(up<0.0)col=mix(hor,hor*0.3,smoothstep(0.0,-0.3,up));
  // the Milky Way and the stars, on a sky turning slowly
  if(up>-0.02&&skNight>0.01){
    float a=skStarRot;vec3 q=vec3(d0.x*cos(a)-d0.z*sin(a),d0.y,d0.x*sin(a)+d0.z*cos(a));
    vec2 uv=vec2(atan(q.z,q.x)/6.2831853+0.5,1.0-acos(clamp(q.y,-1.0,1.0))/3.1415927);
    vec3 mw=texture2D(skStar,uv).rgb;
    col+=pow(mw,vec3(1.4))*1.3*skNight*smoothstep(-0.02,0.25,up);
    vec3 sp=q*300.0,cell=floor(sp);float hh=lh3(cell);
    float dens=1.0-0.014*skStarAmt-clamp(dot(mw,vec3(0.3,0.59,0.11))*0.05,0.0,0.025)*skStarAmt;
    if(hh>dens){
      vec3 at=normalize(cell+0.5+(vec3(lh(cell.xy+3.1),lh(cell.yz+1.7),lh(cell.zx+5.3))-0.5)*0.3);
      vec3 aw=vec3(at.x*cos(a)+at.z*sin(a),at.y,-at.x*sin(a)+at.z*cos(a));
      vec4 sc=skyVP*vec4(aw,0.0);
      float on=(sc.w>0.0&&all(equal(floor((sc.xy/sc.w*0.5+0.5)*skyRes),floor(gl_FragCoord.xy))))?1.0:0.0;
      float b=pow((hh-dens)/(1.0-dens),2.0)*3.0+0.5;
      float tw=1.0-skTwk*(0.35*(1.0-smoothstep(0.0,0.6,up))+0.55)*pow(lh(cell.xy+floor(skT*8.0+hh*13.0)*0.37),0.7);
      col+=mix(vec3(0.72,0.8,1.0),vec3(1.0,0.86,0.7),lh(cell.zx))*on*b*tw*skNight*smoothstep(0.0,0.1,up);
    }
  }
  // the Moon: a small sphere, lit by the sun from where it is (its phase), its own map on it
  vec3 M=normalize(skyMoon);float cm=dot(d0,M);
  col+=vec3(0.5,0.56,0.72)*(pow(max(cm,0.0),3000.0)*0.6+pow(max(cm,0.0),250.0)*0.18+pow(max(cm,0.0),30.0)*0.05)*skNight;
  if(cm>cos(skMoonR)&&M.y>-0.05){
    vec3 T=normalize(cross(M,vec3(0.0,1.0,0.0))+vec3(1e-4,0.0,0.0));vec3 B=cross(T,M);
    vec2 o=vec2(dot(d0,T),dot(d0,B))/sin(skMoonR);o=(floor((o*0.5+0.5)*skMoonPx)+0.5)/skMoonPx*2.0-1.0;float r2=dot(o,o);
    if(r2<1.0){float z=sqrt(1.0-r2);vec3 n=normalize(T*o.x+B*o.y-M*z);
      vec2 muv=vec2(atan(o.x,z)/6.2831853+0.5,asin(clamp(o.y,-1.0,1.0))/3.1415927+0.5);
      vec3 alb=texture2D(skMoonMap,muv).rgb;
      float lit=max(dot(n,S),0.0)+0.035;
      col=mix(col,alb*lit*3.0*vec3(1.0,0.97,0.9)+col*0.1,mix(1.0,0.4,1.0-skNight)*smoothstep(1.0,0.85,r2));}
  }
  // the Sun: a disc on its own grid of pixels, a little darker at its rim, behind the clouds
  {float cs=dot(d0,S);if(cs>cos(skSunR)&&S.y>-0.12){vec3 T2=normalize(cross(S,vec3(0.0,1.0,0.0))+vec3(1e-4,0.0,0.0));vec3 B2=cross(T2,S);vec2 o2=vec2(dot(d0,T2),dot(d0,B2))/sin(skSunR);o2=(floor((o2*0.5+0.5)*skSunPx)+0.5)/skSunPx*2.0-1.0;float q2=dot(o2,o2);if(q2<1.0){float limb=0.72+0.28*sqrt(1.0-q2);col=mix(col,skSunCol*3.2*limb,sunUp);}}}
  // the clouds: cumulus, lit from the sun's side, and high cirrus, both drifting
  if(up>0.0){
    vec2 p=d.xz/max(up,0.035)*0.9+skWindL;
    float den=cloudD(p);float th=1.0-skCov;float c=smoothstep(th-0.02,th+0.12,den);
    float den2=cloudD(p+sz*0.09);
    float shade=clamp(0.6+(den-den2)*6.0,0.0,1.0);
    shade=mix(shade,0.3,smoothstep(th+0.2,th+0.65,den)*0.65);
    vec3 cc=mix(skCShade,skCLit,shade);
    cc+=skSunCol*pow(sd,5.0)*(1.0-c)*0.9*sunUp;
    cc=mix(hor,cc,0.3+0.7*smoothstep(0.0,0.35,up));
    float fade=smoothstep(0.0,0.1,up);
    col=mix(col,cc,c*fade);
    vec2 pc=d.xz/max(up,0.05)*0.22+skWindL*0.35;
    float ci=lfbm(vec2(pc.x+pc.y*0.4,pc.y*5.0));
    col=mix(col,skCLit*1.1,smoothstep(0.5,0.78,ci)*skCir*fade*(1.0-c));
  }
  return col*mix(skGH,skGZ,smoothstep(-0.02,0.45,d.y));
}
/** A photo read at direction d, turned by rot, on the sky's grid of texels. */
vec3 photoAt(sampler2D map,vec3 d,float rot){float u=0.5+(atan(d.z,d.x)-rot)/6.2831853;float v=acos(clamp(d.y,-1.0,1.0))/3.1415927;vec2 uv=vec2(fract(u),1.0-v);vec2 n=vec2(skTex,skTex*0.5);uv=(floor(uv*n)+0.5)/n;return texture2D(map,uv).rgb;}
void main(){
  vec3 d=normalize(vD),col;
  if(skPhoto>0.5)col=mix(photoAt(skMap,d,skRot),photoAt(skMap2,d,skRot2),skMix)*skGain;
  else col=layeredSky(d)*skGain;
  // (held to so many levels a colour, in the screen's own terms)
  if(skLev>0.5){vec3 sc=pow(max(col,0.0),vec3(1.0/2.2));sc=clamp(floor(sc*skLev+0.5)/skLev,0.0,1.0);col=pow(sc,vec3(2.2));}
  gl_FragColor=vec4(col,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function H(e,t){let n=mt(e),r=n?new se().load(n):new le;return r.colorSpace=c,r.wrapS=te,t&&(r.magFilter=r.minFilter=f,r.generateMipmaps=!1),r}function yt(e,t){let n=e.image;if(!n||!n.width||typeof document>`u`)return;let r=document.createElement(`canvas`);r.width=256,r.height=128;let i=r.getContext(`2d`);if(!i)return;i.drawImage(n,0,0,256,128);let a=i.getImageData(0,60,256,6).data,o=[0,0,0];for(let e=0;e<a.length;e+=4)o[0]+=a[e],o[1]+=a[e+1],o[2]+=a[e+2];let s=a.length/4;t.setRGB(o[0]/s/255,o[1]/s/255,o[2]/s/255,c)}var bt=class{kind;uniforms;material;photos;wind=new g;t=0;turn=0;spin=0;haze=new T;constructor(e,t){this.kind=t;let n=new le;this.photos={day:{tex:H(`day`,!0),haze:new T(.6,.65,.7),read:!1},dusk:{tex:H(`dusk`,!0),haze:new T(.4,.35,.4),read:!1},night:{tex:H(`night`,!0),haze:new T(.02,.02,.03),read:!1},rain:{tex:H(`rain`,!0),haze:new T(.5,.52,.55),read:!1}};let r=H(`moon`,!0);this.uniforms={...e,skPhoto:{value:+(t===`photo`)},skMap:{value:n},skMap2:{value:n},skMix:{value:0},skRot:{value:0},skRot2:{value:0},skTex:{value:V.texels},skGain:{value:V.gain},skLev:{value:V.levels},skStarAmt:{value:V.stars},skT:{value:0},skStar:{value:H(`stars`,!1)},skMoonMap:{value:r},skWindL:{value:this.wind},skZen:{value:new T},skHor:{value:new T},skHorSun:{value:new T},skCLit:{value:new T},skCShade:{value:new T},skSunCol:{value:new T},skMoonPx:{value:V.moonPx},skSunR:{value:V.sun*Math.PI/360},skSunPx:{value:V.sunPx},skGZ:{value:V.zenith},skGH:{value:V.horizon},skCov:{value:.4},skNight:{value:0},skTwk:{value:V.twinkle},skMoonR:{value:V.moon*Math.PI/360},skCir:{value:V.cirrus},skStarRot:{value:0}},this.material=new E({uniforms:this.uniforms,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:vt,side:1,depthWrite:!1,fog:!1,toneMapped:!1}),this.material.name=`page sky`}dome(){let e=new k(new h(100,48,24),this.material);return e.frustumCulled=!1,e.renderOrder=-1,e.userData.pageSky=!0,e}times(e){let t=e.sunAt.y,n=j.smoothstep,r=n(t,.05,.3),i=(1-r)*n(t,-.2,-.02),a=Math.max(0,1-r-i);return[[`day`,r],[e.hour<12?`dawn`:`dusk`,i],[`night`,a]]}palette(e){let t=j.clamp(e.grey,0,.95),n={};for(let e of gt)n[e]=new T(0,0,0);let r=0,i=0,a=new T,o=new T;for(let[s,c]of this.times(e)){if(c<=0)continue;let e=ht[s],l=s===`day`?1:s===`night`?.06:.5;for(let r of gt)a.set(e[r]).lerp(o.set(ht.over[r]).multiplyScalar(l),t),n[r].r+=a.r*c,n[r].g+=a.g*c,n[r].b+=a.b*c;r+=e.night*(1-t)*c,i+=e.cir*(1-t*.8)*c}return{colours:n,night:r,cir:i,cover:j.lerp(.4,.97,t)}}photoWeights(e){let t=j.smoothstep(e.grey,.3,.8),n=new Map;for(let[r,i]of this.times(e)){let e=r===`dawn`?`dusk`:r;n.set(e,(n.get(e)??0)+i*(1-t))}return n.set(`rain`,t),[...n.entries()].sort((e,t)=>t[1]-e[1])}update(e,t){let n=this.uniforms;this.t+=e,this.wind.x+=e*.006*V.wind*(1+t.wind*2),this.wind.y+=e*.0025*V.wind*(1+t.wind*2),this.turn+=e*V.turn*Math.PI/180,n.skT.value=this.t,n.skStarRot.value=this.turn;let r=Math.atan2(t.sunAt.z,t.sunAt.x),i=this.kind===`photo`?this.photoWeights(t):[],a=i.length>0&&i.slice(0,2).every(([e,t])=>t<=0||!!this.photos[e].tex.image?.width);if(n.skPhoto.value=+!!a,!a){let e=this.palette(t);n.skZen.value.copy(e.colours.zen),n.skHor.value.copy(e.colours.hor),n.skHorSun.value.copy(e.colours.hs),n.skCLit.value.copy(e.colours.cl),n.skCShade.value.copy(e.colours.cs),n.skSunCol.value.copy(e.colours.sun),n.skNight.value=e.night,n.skCir.value=e.cir*V.cirrus,n.skCov.value=e.cover,n.skGain.value=V.gain,this.haze.copy(e.colours.hor).multiplyScalar(V.horizon*V.gain);return}this.spin+=e*V.drift*Math.PI/180;let o=[`day`,0],[s,c]=i[0],[l,u]=i[1]??o,d=this.photos[s],f=this.photos[l];for(let e of[d,f])!e.read&&e.tex.image?.width&&(yt(e.tex,e.haze),e.read=!0);let p=c+u>0?u/(c+u):0;n.skMap.value=d.tex,n.skMap2.value=f.tex,n.skMix.value=p,n.skRot.value=r+this.spin-(_t[s].u-.5)*Math.PI*2,n.skRot2.value=r+this.spin-(_t[l].u-.5)*Math.PI*2;let m=e=>e===`rain`?this.rainGain(t):_t[e].gain,h=j.lerp(m(s),m(l),p);n.skGain.value=h*V.gain,this.haze.copy(d.haze).lerp(f.haze,p).multiplyScalar(h*V.gain)}rainGain(e){let t=0;for(let[n,r]of this.times(e))t+=r*(n===`day`?1:n===`night`?.05:.45);return t}},xt={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},U=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},St=new re(-1,1,1,-1,0,1),Ct=new class extends x{constructor(){super(),this.setAttribute(`position`,new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new he([0,2,0,0,2,0],2))}},wt=class{constructor(e){this._mesh=new k(Ct,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,St)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Tt=class extends U{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof E?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=o.clone(e.uniforms),this.material=new E({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new wt(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Et=class extends U{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Dt=class extends U{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ot=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new g);this._width=n.width,this._height=n.height,t=new u(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tt(xt),this.copyPass.material.blending=0,this.timer=new C}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Et!==void 0&&(r instanceof Et?n=!0:r instanceof Dt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new g);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},kt=class extends U{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new T}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},At={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},jt=class e extends U{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new g(256,256):new g(e.x,e.y),this.clearColor=new T(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new u(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new u(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new u(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let s=At;this.highPassUniforms=o.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new E({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=o.clone(xt.uniforms),this.blendMaterial=new E({uniforms:this.copyUniforms,vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new T,this._oldClearAlpha=1,this._basic=new A,this._fsQuad=new wt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new g(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new E({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new g(.5,.5)},direction:{value:new g(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new E({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};jt.BlurDirectionX=new g(1,0),jt.BlurDirectionY=new g(0,1);var Mt={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new g(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Nt={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new g(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Pt={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new g(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},Ft=class extends U{constructor(){super(),this._edgesRT=new u(1,1,{depthBuffer:!1,type:_}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new u(1,1,{depthBuffer:!1,type:_}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new le,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=a,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new le,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=f,this._searchTexture.minFilter=f,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=o.clone(Mt.uniforms),this._materialEdges=new E({defines:Object.assign({},Mt.defines),uniforms:this._uniformsEdges,vertexShader:Mt.vertexShader,fragmentShader:Mt.fragmentShader}),this._uniformsWeights=o.clone(Nt.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new E({defines:Object.assign({},Nt.defines),uniforms:this._uniformsWeights,vertexShader:Nt.vertexShader,fragmentShader:Nt.fragmentShader}),this._uniformsBlend=o.clone(Pt.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new E({uniforms:this._uniformsBlend,vertexShader:Pt.vertexShader,fragmentShader:Pt.fragmentShader}),this._fsQuad=new wt(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},It={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Lt=class extends U{constructor(){super(),this.isOutputPass=!0,this.uniforms=o.clone(It.uniforms),this.material=new fe({name:It.name,uniforms:this.uniforms,vertexShader:It.vertexShader,fragmentShader:It.fragmentShader}),this._fsQuad=new wt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Rt=3,zt=6,Bt=4,Vt=2,Ht=new Set;function Ut(e){e.userData.unbatched=!0,Ht.add(e)}var Wt=new Set,Gt=new Set;function Kt(e){e.layers.mask=4096,Gt.add(e)}var qt=`uniform sampler2D src; uniform sampler2D heat; uniform float t; varying vec2 vUv;
void main() {
  float m = texture2D(heat, vUv).r;
  vec2 uv = vUv + m * vec2(sin(vUv.y * 170.0 - t * 9.0) * 0.0032, sin(vUv.x * 120.0 + vUv.y * 60.0 - t * 6.0) * 0.0022);
  gl_FragColor = vec4(texture2D(src, uv).rgb, 1.0);
}`,Jt=3576;function Yt(){for(let e of Wt)e.layers.mask&1?e.layers.mask|=Jt:e.layers.mask&=-3577}var Xt=new Set;function Zt(e){let t=e.material;return!t||Array.isArray(t)||!e.isMesh&&!e.isSprite&&!e.isPoints&&!e.isLine?!1:t.blending===2&&!t.depthWrite}function Qt(e,t,n){let[r,i,a]=e,o=t<3.6?r+(t-.35)*(i-r)/3.25:i+(t-3.6)*(a-i)/4.2;return Math.max(40,Math.min(n,Math.round(o)))}var $t=(e,t)=>Math.max(1,Math.round(t/e));function en(e){let t=e.shadowMap,n=t.render;return t.render=(e,r,i)=>{let a=i.layers.mask;i.layers.mask|=504;try{n.call(t,e,r,i)}finally{i.layers.mask=a,t.render=n}},()=>{t.render=n}}function W(){let e=new u(1,1,{depthBuffer:!0,depthTexture:new b(1,1)});return e.texture.colorSpace=c,e.texture.magFilter=e.texture.minFilter=f,e.texture.generateMipmaps=!1,e.isXRRenderTarget=!0,e}var G=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,tn=`
uniform sampler2D c0; uniform sampler2D d0;
${[1,2,3,4,5,6].map(e=>`uniform sampler2D c${e}; uniform sampler2D d${e};`).join(`
`)}
uniform int count; uniform float depthed; uniform sampler2D over; uniform float overOn; uniform float violet;
uniform sampler2D glow; uniform float glowOn;
// the direction (look-mode.ts's LOOK_DIRECTIONS; dirOn 0 for None): its brightness, its effects and its grade
uniform float dirOn; uniform float dirGain; uniform float dirOrtho; uniform float dirVignette; uniform float dirStrip;
uniform float gradeK; uniform float gradeSat; uniform float gradeContrast; uniform float gradeLift; uniform float gradeMid;
uniform float gradeBright; uniform vec2 gradeShift; uniform vec2 gradeShadow; uniform vec2 gradeHigh;
varying vec2 vUv;
// OKLab (Ottosson 2020), from and to the screen's colours (taken as a 2.2 power, as the tuning page does)
vec3 oklab(vec3 s) {
  vec3 l = pow(max(s, vec3(0.0)), vec3(2.2));
  vec3 m = vec3(dot(l, vec3(0.4122, 0.5363, 0.0514)), dot(l, vec3(0.2119, 0.6807, 0.1074)), dot(l, vec3(0.0883, 0.2817, 0.6300)));
  m = pow(max(m, vec3(0.0)), vec3(1.0 / 3.0));
  return vec3(dot(m, vec3(0.2105, 0.7936, -0.0041)), dot(m, vec3(1.978, -2.4286, 0.4506)), dot(m, vec3(0.0259, 0.7828, -0.8087)));
}
vec3 rgbOf(vec3 o) {
  vec3 m = vec3(o.x + 0.3963 * o.y + 0.2158 * o.z, o.x - 0.1056 * o.y - 0.0639 * o.z, o.x - 0.0895 * o.y - 1.2915 * o.z);
  m = m * m * m;
  vec3 l = vec3(dot(m, vec3(4.0767, -3.3077, 0.2310)), dot(m, vec3(-1.2684, 2.6098, -0.3413)), dot(m, vec3(-0.0042, -0.7034, 1.7076)));
  return pow(clamp(l, 0.0, 1.0), vec3(1.0 / 2.2));
}
void main() {
  vec3 c = texture2D(c0, vUv).rgb;
  float z = depthed > 0.5 ? texture2D(d0, vUv).x : 1.0;
  ${[1,2,3,4,5,6].map(e=>`if (count > ${e-1}) { float d = texture2D(d${e}, vUv).x; if (d < 1.0 && d <= z) { c = texture2D(c${e}, vUv).rgb; z = d; } }`).join(`
  `)}
  if (glowOn > 0.5) c += texture2D(glow, vUv).rgb;
  // the direction, last, in the tuning page's order: brightness, the red-blind film, the grade, the vignette
  if (dirOn > 0.5) {
    c *= dirGain;
    if (dirOrtho > 0.0) {
      // (lightness as red-blind film sees it, mixed with 65% of the pixel's own, so sunlit warm wood isn't darkened)
      float lo = dot(c, vec3(0.04, 0.58, 0.38)), ls = dot(c, vec3(0.3, 0.59, 0.11));
      c = mix(c, vec3(mix(ls, lo, 0.35)), dirOrtho);
    }
    if (gradeK > 0.0) {
      vec3 o = oklab(c);
      float L = (o.x - 0.5) * gradeContrast + 0.5 + gradeBright;
      L = gradeLift + max(L, 0.0) * (1.0 - gradeLift);
      L = pow(max(L, 0.0), gradeMid);
      vec2 ab = o.yz;
      // (the greens' and blues' side of a and b taken away)
      ab.x = ab.x < 0.0 ? ab.x * (1.0 - dirStrip) : ab.x;
      ab.y = ab.y < 0.0 ? ab.y * (1.0 - dirStrip) : ab.y;
      ab = ab * gradeSat + gradeShift + gradeShadow * (1.0 - L) * (1.0 - L) + gradeHigh * L * L;
      c = mix(c, rgbOf(vec3(L, ab)), gradeK);
    }
    if (dirVignette > 0.0) c *= 1.0 - dirVignette * smoothstep(0.2, 0.75, length((vUv - 0.5) * vec2(1.0, 0.8)));
  }
  // (the Art Bible's shadow: the dark leans to the shadow violet, #2a2440, at its own brightness, and nothing's black;
  // after the direction (Brandon, 2026-11-18), so a hard grade like Cathedral's can't crush the shade back to black)
  if (violet > 0.5) {
    vec3 lw = vec3(0.299, 0.587, 0.114), v = vec3(0.165, 0.141, 0.251);
    float l = dot(c, lw);
    c = mix(c, v / dot(v, lw) * l, (1.0 - smoothstep(0.02, 0.3, l)) * 0.6);
    c = max(c, v * 0.3);
  }
  // (what detect life shows through the walls: over it all, in its own colours, never graded)
  if (overOn > 0.5) c += texture2D(over, vUv).rgb;
  gl_FragColor = vec4(c, 1.0);
}`,nn=`
uniform sampler2D d0;
${[1,2,3,4,5,6].map(e=>`uniform sampler2D d${e};`).join(` `)}
uniform int count;
varying vec2 vUv;
void main() {
  float z = texture2D(d0, vUv).x;
  ${[1,2,3,4,5,6].map(e=>`if (count > ${e-1}) z = min(z, texture2D(d${e}, vUv).x);`).join(`
  `)}
  gl_FragDepth = z;
  gl_FragColor = vec4(0.0);
}`,rn=`
${[1,2,3,4,5,6].map(e=>`uniform sampler2D c${e}; uniform sampler2D d${e};`).join(`
`)}
uniform int count; uniform float bandFar[6]; uniform float bandEnd[6]; uniform float bandK[6];
uniform sampler2D pc; uniform sampler2D pd; uniform float hasPrev;
uniform sampler2D sky; uniform float skyOn; uniform float last; uniform float camNear; uniform float camFar;
varying vec2 vUv;
// (a depth as its band drew it, to metres in front of the camera; metres to the camera's own depth)
float lin(float z, float f) { float ndc = z * 2.0 - 1.0; return 2.0 * camNear * f / (f + camNear - ndc * (f - camNear)); }
float enc(float d) { float ndc = (camFar + camNear) / (camFar - camNear) - 2.0 * camFar * camNear / ((camFar - camNear) * d); return clamp(ndc * 0.5 + 0.5, 0.0, 0.999999); }
float bayer(vec2 p) {
  ivec2 i = ivec2(mod(p, 4.0)); int k = i.x + i.y * 4;
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[k] + 0.5) / 16.0;
}
void main() {
  if (hasPrev > 0.5) { float z = texture2D(pd, vUv).x; if (z < 1.0) { gl_FragColor = vec4(texture2D(pc, vUv).rgb, 1.0); gl_FragDepth = z; return; } }
  ${[1,2,3,4,5,6].map(e=>`if (count > ${e-1}) { float z = texture2D(d${e}, vUv).x; if (z < 1.0) { float d = lin(z, bandFar[${e-1}]);
    float k = max(bandK[${e-1}], ${e<6?`bandK[${e}]`:`bandK[${e-1}]`});
    if (d < bandEnd[${e-1}] * (1.0 + 0.08 * (2.0 * bayer(floor(gl_FragCoord.xy / k)) - 1.0))) { gl_FragColor = vec4(texture2D(c${e}, vUv).rgb, 1.0); gl_FragDepth = enc(d); return; } } }`).join(`
  `)}
  // (nothing drawn here: the sky, or the farthest band's clear colour)
  vec3 none = skyOn > 0.5 ? texture2D(sky, vUv).rgb : texture2D(c1, vUv).rgb;
  ${[2,3,4,5,6].map(e=>`if (skyOn < 0.5 && count == ${e}) none = texture2D(c${e}, vUv).rgb;`).join(`
  `)}
  gl_FragColor = vec4(last > 0.5 ? none : vec3(0.0), 1.0);
  gl_FragDepth = 1.0;
}`,an=`
vec3 covered(sampler2D t, vec2 at, float lod) {
  vec4 c = textureLod(t, at, lod);
  return c.a > 0.004 ? c.rgb / c.a : texture2D(t, at).rgb;
}`,on=`
uniform sampler2D wc; uniform sampler2D wd; uniform int count; uniform float bandEnd[8]; uniform float bandK[8];
uniform float worldK; uniform vec2 screen; uniform sampler2D sky; uniform float skyOn; uniform float camNear; uniform float camFar;
varying vec2 vUv;
float lin(float z) { float ndc = z * 2.0 - 1.0; return 2.0 * camNear * camFar / (camFar + camNear - ndc * (camFar - camNear)); }
float bayer(vec2 p) {
  ivec2 i = ivec2(mod(p, 4.0)); int k = i.x + i.y * 4;
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[k] + 0.5) / 16.0;
}
${an}
void main() {
  // (the first band that found something here before its end: taken if no band's range holds what it found, as on open
  // ground at an edge, where each band reads its own block's middle and both can land just outside their ranges)
  vec4 fb = vec4(0.0); float fz = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= count) break;
    float k = bandK[i];
    // (the middle of this pixel's block on the band's grid, the depth there, and how far that is)
    vec2 mid = (floor(gl_FragCoord.xy / k) + 0.5) * k / screen;
    float z = texture2D(wd, mid).x;
    if (z >= 1.0) continue;
    float d = lin(z);
    // (its range: from the last band's end to its own, each edge dithered the same either side of it, so a block that
    // finds something nearer than its band, or farther, leaves it to that band's own block)
    float kk = i < 7 ? max(k, bandK[i + 1]) : k;
    float end = i == count - 1 ? 1e9 : bandEnd[i] * (1.0 + 0.08 * (2.0 * bayer(floor(gl_FragCoord.xy / kk)) - 1.0));
    float start = i == 0 ? 0.0 : bandEnd[i - 1] * (1.0 + 0.08 * (2.0 * bayer(floor(gl_FragCoord.xy / max(bandK[i - 1], k))) - 1.0));
    if (d < end && fz >= 1.0) { fb = vec4(covered(wc, mid, max(0.0, floor(log2(k / worldK) + 0.001))), 1.0); fz = z; }
    if (d >= start && d < end) {
      // (the shrunken copy whose texels are nearest the block's size, not bigger: the block's average, kept crisp)
      gl_FragColor = vec4(covered(wc, mid, max(0.0, floor(log2(k / worldK) + 0.001))), 1.0);
      gl_FragDepth = z;
      return;
    }
  }
  if (fz < 1.0) { gl_FragColor = fb; gl_FragDepth = fz; return; }
  gl_FragColor = vec4(skyOn > 0.5 ? texture2D(sky, vUv).rgb : texture2D(wc, vUv).rgb, 1.0);
  gl_FragDepth = 1.0;
}`,sn=`
uniform sampler2D wc; uniform sampler2D wd; uniform sampler2D pc; uniform sampler2D pdep;
uniform int count; uniform float bandEnd[8]; uniform float bandK[8]; uniform float peopleK; uniform vec2 screen;
uniform float camNear; uniform float camFar;
varying vec2 vUv;
float lin(float z) { float ndc = z * 2.0 - 1.0; return 2.0 * camNear * camFar / (camFar + camNear - ndc * (camFar - camNear)); }
float bayer(vec2 p) {
  ivec2 i = ivec2(mod(p, 4.0)); int k = i.x + i.y * 4;
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[k] + 0.5) / 16.0;
}
${an}
void main() {
  vec3 c = texture2D(wc, vUv).rgb; float zw = texture2D(wd, vUv).x;
  // (as the world's bands: the first band that found the person before its end, if none's range holds them)
  vec3 fb = vec3(0.0); float fz = 1.0; bool taken = false;
  for (int i = 0; i < 8; i++) {
    if (i >= count) break;
    float k = bandK[i];
    vec2 mid = (floor(gl_FragCoord.xy / k) + 0.5) * k / screen;
    float zp = texture2D(pdep, mid).x;
    if (zp >= 1.0) continue;
    float d = lin(zp);
    // (the edge, dissolved: 10% either side, the coarser band's grid in Bayer order)
    float kk = i < 7 ? max(k, bandK[i + 1]) : k;
    float end = i == count - 1 ? 1e9 : bandEnd[i] * (1.0 + 0.1 * (2.0 * bayer(floor(gl_FragCoord.xy / kk)) - 1.0));
    float start = i == 0 ? 0.0 : bandEnd[i - 1] * (1.0 + 0.1 * (2.0 * bayer(floor(gl_FragCoord.xy / max(bandK[i - 1], k))) - 1.0));
    if (d < end && fz >= 1.0) { fb = covered(pc, mid, max(0.0, floor(log2(k / peopleK) + 0.001))); fz = zp; }
    if (d >= start && d < end) {
      taken = true;
      // (in front of the world here: the person's block; behind it, the world)
      if (zp <= zw) { c = covered(pc, mid, max(0.0, floor(log2(k / peopleK) + 0.001))); zw = zp; }
      break;
    }
  }
  if (!taken && fz < 1.0 && fz <= zw) { c = fb; zw = fz; }
  gl_FragColor = vec4(c, 1.0);
  gl_FragDepth = zw;
}`,cn=new URLSearchParams(location.search).get(`bandpasses`)===`1`,ln=15,un=new ee(.42,12).rotateX(-Math.PI/2),dn=new A({color:`#2a2440`,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),fn=class{renderer;scene;camera;people=()=>[];batchesOf=()=>void 0;sky=()=>null;skyGrid=()=>{};last={world:0,worldBands:[],bands:[],glows:0};world=W();over=W();pool=[];merge=new E({uniforms:{...Object.fromEntries([0,1,2,3,4,5,6].flatMap(e=>[[`c${e}`,{value:null}],[`d${e}`,{value:null}]])),count:{value:0},depthed:{value:1},over:{value:null},overOn:{value:0},glow:{value:null},glowOn:{value:0},violet:{value:new URLSearchParams(location.search).get(`violet`)===`0`?0:1},dirOn:{value:0},dirGain:{value:1},dirOrtho:{value:0},dirVignette:{value:0},dirStrip:{value:0},gradeK:{value:0},gradeSat:{value:1},gradeContrast:{value:1},gradeLift:{value:0},gradeMid:{value:1},gradeBright:{value:0},gradeShift:{value:new g},gradeShadow:{value:new g},gradeHigh:{value:new g}},vertexShader:G,fragmentShader:tn,depthTest:!1,depthWrite:!1,toneMapped:!1});glow=W();heat=W();merged=new u(1,1);shimmerMat=new E({uniforms:{src:{value:null},heat:{value:null},t:{value:0}},vertexShader:G,fragmentShader:qt,depthTest:!1,depthWrite:!1,toneMapped:!1});shimmerQuad=new e;worldPool=[];skyTarget=W();mids=[W(),W()];stepA=new E({uniforms:{...Object.fromEntries([1,2,3,4,5,6].flatMap(e=>[[`c${e}`,{value:null}],[`d${e}`,{value:null}]])),count:{value:0},bandFar:{value:[1,1,1,1,1,1]},bandEnd:{value:[1,1,1,1,1,1]},bandK:{value:[1,1,1,1,1,1]},pc:{value:null},pd:{value:null},hasPrev:{value:0},sky:{value:null},skyOn:{value:0},last:{value:0},camNear:{value:.05},camFar:{value:120}},vertexShader:G,fragmentShader:rn,depthTest:!0,depthFunc:1,depthWrite:!0,toneMapped:!1});stepQuad=new e;worldMip=(()=>{let e=W();return e.texture.generateMipmaps=!0,e.texture.minFilter=t,e.texture.magFilter=f,e})();bandsMat=new E({uniforms:{wc:{value:null},wd:{value:null},count:{value:0},bandEnd:{value:[1,1,1,1,1,1,1,1]},bandK:{value:[1,1,1,1,1,1,1,1]},worldK:{value:1},screen:{value:new g(1,1)},sky:{value:null},skyOn:{value:0},camNear:{value:.05},camFar:{value:120}},vertexShader:G,fragmentShader:on,depthTest:!0,depthFunc:1,depthWrite:!0,toneMapped:!1});bandsQuad=new e;peopleMerged=!1;peopleMat=new E({uniforms:{wc:{value:null},wd:{value:null},pc:{value:null},pdep:{value:null},count:{value:0},bandEnd:{value:[1,1,1,1,1,1,1,1]},bandK:{value:[1,1,1,1,1,1,1,1]},peopleK:{value:1},screen:{value:new g(1,1)},camNear:{value:.05},camFar:{value:120}},vertexShader:G,fragmentShader:sn,depthTest:!0,depthFunc:1,depthWrite:!0,toneMapped:!1});peopleQuad=new e;depthed=new E({uniforms:{...Object.fromEntries([0,1,2,3,4,5,6].map(e=>[`d${e}`,{value:null}])),count:{value:0}},vertexShader:G,fragmentShader:nn,depthTest:!0,depthFunc:1,depthWrite:!0,toneMapped:!1});depthQuad=new e;quad=new e;quadCam=new re(-1,1,1,-1,0,1);tagged=new Map;discRoot=new _e;discs=[];cast=new Map;stamp=0;constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n;let r=new k(new O(2,2),this.merge);r.frustumCulled=!1,this.quad.add(r);let i=new k(new O(2,2),this.shimmerMat);i.frustumCulled=!1,this.shimmerQuad.add(i),this.discRoot.name=`far shadows`,this.discRoot.userData.unbatched=!0,this.discRoot.userData.gameOnly=!0,t.add(this.discRoot);let a=new k(new O(2,2),this.depthed);a.frustumCulled=!1,this.depthQuad.add(a);let o=new k(new O(2,2),this.stepA);o.frustumCulled=!1,this.stepQuad.add(o);let s=new k(new O(2,2),this.bandsMat);s.frustumCulled=!1,this.bandsQuad.add(s);let c=new k(new O(2,2),this.peopleMat);c.frustumCulled=!1,this.peopleQuad.add(c)}worldBands(e){let t=I.world;return t?t.lines.map((n,r)=>({k:$t(Math.min(e,n),e),end:r<t.ends.length?t.ends[r]:1/0})):[]}worldKAt(e,t,n){let r=this.worldBands(t);return r.length?(r.find(t=>e<t.end)??r[r.length-1]).k:n}draw(e,n,r,i,a,o,s){let c=this.renderer,l=this.camera,u=this.merge.uniforms,d=Math.ceil(e/r),p=Math.ceil(n/r);this.last.world=p,this.last.bands.length=0;let m=[];s?this.unband():m=this.band(n,r),this.farShadows();let h=l.layers.mask,g=c.shadowMap.autoUpdate,_=this.scene.onAfterRender,v=(e,t)=>{i&&(I.snap>0?N.vfGrid.value.set(e/I.snap,t/I.snap):N.vfGrid.value.set(0,0),N.vfOn.value=1,N.vfDither.value=1)},y,b=null,x=s?[]:this.worldBands(n),S=l.far,C=x.length&&I.skyLines>0?this.sky():null;this.last.worldBands=x.map(e=>Math.ceil(n/e.k)),C&&(C.layers.mask=2048);let ee=e=>{l.far!==e&&(l.far=e,l.updateProjectionMatrix())},te=this.scene.onBeforeRender,w=s?[]:[...Xt].filter(e=>e.visible&&e.layers.mask===1024&&hn(e,this.scene)),ne=!1,T=this.scene.matrixWorldAutoUpdate,re=()=>{ne||(ne=!0,a(),c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!1,this.scene.onBeforeRender=()=>{},this.scene.matrixWorldAutoUpdate=!1)};if(s)y=s;else{for(let e of Wt)e.layers.mask&=-3577;let t=x.length>0&&!cn,i=t?Math.min(...x.map(e=>e.k)):r,a=t?[{k:i,end:1/0}]:x.length?x:[{k:r,end:1/0}];if(this.scene.onAfterRender=()=>{},a.forEach((r,i)=>{let a=t?this.worldMip:x.length?this.worldPool[i]??=W():this.world,o=Math.ceil(e/r.k),s=Math.ceil(n/r.k);a.setSize(o,s),M(r.k),v(o,s),ee(r.end===1/0?S:Math.min(S,r.end*1.12)),l.layers.mask=1;let u=i===0?en(c):null;i>0&&re(),c.setRenderTarget(a),t&&C?this.renderCleared():c.render(this.scene,l),u?.()}),ee(S),Yt(),!x.length)y=this.world.texture,b=this.world.depthTexture;else{if(C){re();let t=$t(Math.min(n,I.skyLines),n),r=Math.ceil(e/t),i=Math.ceil(n/t);this.skyTarget.setSize(r,i),M(t),v(r,i),l.layers.mask=2048,this.skyGrid(r,i),c.setRenderTarget(this.skyTarget),c.render(this.scene,l)}if(t){let t=this.bandsMat.uniforms,r=this.mids[0];r.setSize(e,n),t.wc.value=this.worldMip.texture,t.wd.value=this.worldMip.depthTexture,t.count.value=Math.min(8,x.length),x.slice(0,8).forEach((e,n)=>{t.bandEnd.value[n]=e.end===1/0?1e9:e.end,t.bandK.value[n]=e.k}),t.worldK.value=i,t.screen.value.set(e,n),t.sky.value=this.skyTarget.texture,t.skyOn.value=+!!C,t.camNear.value=l.near,t.camFar.value=S,c.setRenderTarget(r),c.render(this.bandsQuad,this.quadCam),y=r.texture,b=r.depthTexture}else{let t=this.stepA.uniforms;t.camNear.value=l.near,t.camFar.value=S,t.sky.value=this.skyTarget.texture,t.skyOn.value=+!!C;let r=null;for(let i=0,a=0;i<x.length;i+=6,a++){let o=x.slice(i,i+6),s=this.mids[a%2];s.setSize(e,n),o.forEach((e,n)=>{let r=this.worldPool[i+n];t[`c${n+1}`].value=r.texture,t[`d${n+1}`].value=r.depthTexture,t.bandFar.value[n]=e.end===1/0?S:Math.min(S,e.end*1.12),t.bandEnd.value[n]=e.end===1/0?1e9:e.end,t.bandK.value[n]=e.k}),o.length<6&&x[i+o.length]&&(t.bandK.value[o.length]=x[i+o.length].k),t.count.value=o.length,t.hasPrev.value=+!!r,t.pc.value=r?r.texture:null,t.pd.value=r?r.depthTexture:null,t.last.value=+(i+6>=x.length),c.setRenderTarget(s),c.render(this.stepQuad,this.quadCam),r=s}y=r.texture,b=r.depthTexture}}}(m.length||w.length)&&re(),s&&Yt(),m.forEach((r,i)=>{let a=this.pool[i]??=W(),o=Math.ceil(e/r.k),s=Math.ceil(n/r.k),d=this.peopleMerged&&i===0;a.texture.generateMipmaps!==d&&(a.texture.generateMipmaps=d,a.texture.minFilter=d?t:f,a.texture.needsUpdate=!0),a.setSize(o,s),M(r.k),v(o,s),l.layers.mask=1<<Rt+i,c.setRenderTarget(a),d?this.renderCleared():c.render(this.scene,l),u[`c${i+1}`].value=a.texture,u[`d${i+1}`].value=a.depthTexture,this.last.bands.push({kind:r.kind,lines:s,n:r.items.length})});let ie=m.length;if(this.peopleMerged&&m.length&&b){let t=this.peopleMat.uniforms,r=this.mids[1],i=I.peopleBands,a=this.pool[0];r.setSize(e,n),t.wc.value=y,t.wd.value=b,t.pc.value=a.texture,t.pdep.value=a.depthTexture,t.count.value=Math.min(8,i.length),i.slice(0,8).forEach((e,r)=>{t.bandK.value[r]=$t(Math.min(n,e),n),t.bandEnd.value[r]=r<Se.length?Se[r]:1e9}),t.peopleK.value=m[0].k,t.screen.value.set(e,n),t.camNear.value=l.near,t.camFar.value=l.far,c.setRenderTarget(r),c.render(this.peopleQuad,this.quadCam),y=r.texture,b=r.depthTexture,ie=0}if(w.length){let e=this.depthed.uniforms,t=c.autoClear;e.d0.value=b,e.count.value=ie,m.forEach((t,n)=>{e[`d${n+1}`].value=this.pool[n].depthTexture}),this.glow.setSize(d,p),c.setRenderTarget(this.glow),mn(c),c.render(this.depthQuad,this.quadCam),M(r),v(d,p),N.vfDither.value=0,l.layers.mask=1024;let n=this.scene.background;this.scene.background=null,c.autoClear=!1,c.render(this.scene,l),c.autoClear=t,this.scene.background=n}let ae=s?[]:[...Gt].filter(e=>e.visible&&hn(e,this.scene));if(ae.length){let e=this.depthed.uniforms,t=c.autoClear;e.d0.value=b,e.count.value=ie,m.forEach((t,n)=>{e[`d${n+1}`].value=this.pool[n].depthTexture}),this.heat.setSize(d,p),c.setRenderTarget(this.heat),mn(c),c.render(this.depthQuad,this.quadCam),l.layers.mask=4096;let n=this.scene.background;this.scene.background=null,c.autoClear=!1,c.render(this.scene,l),c.autoClear=t,this.scene.background=n}this.last.glows=w.length,this.scene.onBeforeRender=te,this.scene.onAfterRender=_,this.scene.matrixWorldAutoUpdate=T,c.shadowMap.autoUpdate=g,l.layers.mask=h,C&&(C.layers.mask=1),N.vfOn.value=0,M(r),s||_.call(this.scene,c,this.scene,l,null,null,null);let E=!!o&&o.children.some(e=>e.visible);if(E){let e=c.toneMapping,t=c.autoClear;this.over.setSize(d,p),c.toneMapping=0,c.setRenderTarget(this.over),mn(c),c.autoClear=!1,c.render(o,l),c.autoClear=t,c.toneMapping=e}if(u.c0.value=y,u.d0.value=b,u.depthed.value=+!!b,u.count.value=ie,u.over.value=this.over.texture,u.overOn.value=+!!E,u.glow.value=this.glow.texture,u.glowOn.value=+!!w.length,this.direct(),ae.length){this.merged.setSize(e,n),c.setRenderTarget(this.merged),c.render(this.quad,this.quadCam);let t=this.shimmerMat.uniforms;t.src.value=this.merged.texture,t.heat.value=this.heat.texture,t.t.value=performance.now()/1e3,c.setRenderTarget(null),c.render(this.shimmerQuad,this.quadCam)}else c.setRenderTarget(null),c.render(this.quad,this.quadCam)}renderCleared(){let e=this.renderer,t=this.scene.background;e.getClearColor(pn);let n=e.getClearAlpha();this.scene.background=null,e.setClearColor(0,0),e.render(this.scene,this.camera),e.setClearColor(pn,n),this.scene.background=t}direct(){let e=this.merge.uniforms,t=I.direction===`none`?null:Ee[I.direction];if(e.dirOn.value=+!!t,!t)return;let{night:n,dusk:r,indoors:i}=F,[a,o,s]=t.gain,c=a+(o-a)*n;e.dirGain.value=c+(s-c)*i,e.dirOrtho.value=t.ortho,e.dirVignette.value=t.vignette,e.dirStrip.value=t.stripCool,e.gradeK.value=t.byDay+(1-t.byDay)*Math.min(1,Math.max(n,r)),e.gradeSat.value=t.saturation,e.gradeContrast.value=t.contrast,e.gradeLift.value=t.lift,e.gradeMid.value=t.midtones,e.gradeBright.value=t.brightness,e.gradeShift.value.set(...t.shift),e.gradeShadow.value.set(...t.shadowTint),e.gradeHigh.value.set(...t.highlightTint)}band(e,t){for(let e of Xt)e.parent?e.layers.mask===1&&Zt(e)?e.layers.mask=1024:e.layers.mask===1024&&!Zt(e)&&(e.layers.mask=1):Xt.delete(e);let n=++this.stamp,r=this.camera.position,i=[],a=new v,o=(n,o,s,c,l)=>{if(!o)return;let u=new Map;for(let i of s){if(!i.visible&&!this.batchesOf(i)||!hn(i,this.scene))continue;a.setFromMatrixPosition(i.matrixWorld),a.y+=l;let s=a.distanceTo(r),c=$t(this.linesFor(n,o,s,e),e);if(c===this.worldKAt(s,e,t))continue;let d=u.get(c);d||u.set(c,d=[]),d.push({o:i,parts:[],d:s})}let d=[...u.keys()].sort((e,t)=>Math.min(...u.get(e).map(e=>e.d))-Math.min(...u.get(t).map(e=>e.d)));if(d.length>c){let e=d.slice(0,c);for(let t of d.slice(c)){let n=e.reduce((e,n)=>Math.abs(Math.log(n/t))<Math.abs(Math.log(e/t))?n:e);u.get(n).push(...u.get(t)),u.delete(t)}d=e}for(let e of d)i.push({kind:n,k:e,items:u.get(e)})};if(this.peopleMerged=!!I.world&&!!I.peopleBands&&!cn,this.peopleMerged){let t=[];for(let e of this.people())(e.visible||this.batchesOf(e))&&hn(e,this.scene)&&(a.setFromMatrixPosition(e.matrixWorld),t.push({o:e,parts:[],d:a.distanceTo(r)}));t.length&&i.push({kind:`p`,k:$t(Math.min(e,Math.max(...I.peopleBands)),e),items:t})}else o(`p`,I.people,this.people(),Bt,1.5);I.world||o(`o`,I.objects,[...Ht].filter(e=>e.parent),Vt,.4);let s=i.slice(0,zt);s.forEach((e,t)=>{let r=1<<Rt+t;for(let t of e.items){let e=e=>{(e.isMesh||e.isLine||e.isPoints||e.isSprite)&&(e.layers.mask===1||this.tagged.has(e))&&(e.layers.mask=r,this.tagged.set(e,n))};t.o.traverse(e);for(let n of this.batchesOf(t.o)??[])e(n)}});for(let[e,t]of this.tagged)t!==n&&(e.layers.mask=1,this.tagged.delete(e));return s}linesFor(e,t,n,r){let i=I.peopleBands;if(e===`p`&&i&&I.world){let e=Se.findIndex(e=>n<e);return Math.min(r,i[e<0?i.length-1:e])}return Qt(t,n,r)}farShadows(){let e=this.camera.position,t=new v,n=new Set(this.cast.keys()),r=0;for(let i of this.people()){if(!hn(i,this.scene)||(t.setFromMatrixPosition(i.matrixWorld),t.distanceTo(e)<=ln))continue;let a=e=>{e.isMesh&&e.layers.mask!==1<<31&&(this.cast.has(e)||this.cast.set(e,e.castShadow),n.delete(e),e.castShadow=!1)};i.traverse(a);for(let e of this.batchesOf(i)??[])a(e);let o=this.discs[r]??=(()=>{let e=new k(un,dn);return e.frustumCulled=!1,this.discRoot.add(e),e})();o.position.set(t.x,t.y+.03,t.z),o.visible=!0,r++}for(let e=r;e<this.discs.length;e++)this.discs[e].visible=!1;for(let e of n)e.castShadow=this.cast.get(e),this.cast.delete(e)}unband(){for(let e of this.tagged.keys())e.layers.mask=1;this.tagged.clear();for(let e of Xt)e.layers.mask===1024&&(e.layers.mask=1)}dispose(){this.world.dispose(),this.over.dispose(),this.glow.dispose(),this.heat.dispose(),this.merged.dispose(),this.shimmerMat.dispose(),this.skyTarget.dispose(),this.worldMip.dispose();for(let e of[...this.pool,...this.worldPool,...this.mids])e.dispose()}},pn=new T;function mn(e){e.getClearColor(pn);let t=e.getClearAlpha();e.setClearColor(0,0),e.clear(),e.setClearColor(pn,t)}function hn(e,t){for(let n=e;n;n=n.parent)if(n===t)return!0;return!1}function gn(e){let t=[...be.map(e=>e.name),`Modern`],n=e=>e===`none`?`None`:Ee[e].name;addEventListener(`keydown`,r=>{if((r.code===`Home`||r.code===`End`)&&P.retro&&!r.repeat&&!e()){r.preventDefault();let e=we.length,t=we.indexOf(I.direction),i=we[(t+(r.code===`End`?1:-1)+e)%e];xe(i),vn(`Direction: ${n(i)}  (Home / End)`);return}if(r.code!==`PageUp`&&r.code!==`PageDown`||r.repeat||e())return;r.preventDefault();let i=((P.retro?I.preset:t.length-1)+(r.code===`PageDown`?1:-1)+t.length)%t.length,a=i===t.length-1;if(P.retro&&!a){ke(i),vn(`Look: ${t[i]}  (Page Up / Page Down)`);return}let o=new URLSearchParams(location.search);o.delete(`preset`),I.direction===`none`?o.delete(`dir`):o.set(`dir`,I.direction),a?o.set(`look`,`modern`):(o.set(`look`,`retro`),o.set(`preset`,t[i].toLowerCase())),vn(`Look: ${t[i]} (reloading)`),location.search=o.toString()}),P.retro&&I.preset>0&&vn(`Look: ${t[I.preset]}`),P.retro&&I.direction!==`none`&&vn(`Look: ${t[I.preset]}, direction: ${n(I.direction)}`)}var K=null,_n=0;function vn(e){K||(K=document.createElement(`div`),Object.assign(K.style,{position:`fixed`,left:`12px`,bottom:`12px`,padding:`4px 8px`,background:`rgba(0,0,0,0.6)`,color:`#e8dcc0`,font:`13px monospace`,zIndex:`50`,pointerEvents:`none`}),document.body.appendChild(K)),K.textContent=e,K.style.display=`block`,clearTimeout(_n),_n=window.setTimeout(()=>{K&&(K.style.display=`none`)},2500)}var q=Number(new URLSearchParams(location.search).get(`shadows`)??6),yn=Math.min(3,q),bn=`blade-proto.shadows`,xn=new URLSearchParams(location.search).get(`shadowBudget`),Sn=(()=>{try{return localStorage.getItem(bn)===`smooth`?`smooth`:`fast`}catch{return`fast`}})(),Cn=1,wn=()=>{Cn=xn===null?Sn===`smooth`?1/0:1:Number(xn)};wn();var Tn=()=>Sn;function En(e){Sn=e;try{localStorage.setItem(bn,e)}catch{}wn()}var J=Number(new URLSearchParams(location.search).get(`lights`)??8),Dn=!1;{let e=m.prototype.add;m.prototype.add=function(...t){let n=e.apply(this,t);if(!Dn||P.retro)for(let e of t)e.traverse(e=>{(e.isPointLight||e.userData.corona)&&(Dn=!0),P.retro&&Zt(e)&&Xt.add(e)});return n}}var On={p:{value:new n},r:{value:1}},Y={wind:{value:new g},cover:{value:.52},k:{value:0},view:{value:new ae},sun:{value:R.clone()}},X={skySun:{value:R.clone()},skyMoon:{value:R.clone().negate()},skyDay:{value:1},skyDusk:{value:0},skyHaze:{value:new T().setRGB(.62,.72,.84)},skyGrey:{value:0},skyFlash:{value:0},skyVP:{value:new ae},skyRes:{value:new g(1,1)},skyBands:{value:6},skyDots:{value:0},skySunCos:{value:Math.cos(1.36*Math.PI/180)},skySunHard:{value:1},skyRings:{value:4},skyCloudTexel:{value:3},skyCloudSteps:{value:4},skyStarPx:{value:1}},kn=new ae,An={wxMap:{value:null},wxBox:{value:new n},wxSnow:{value:0},wxWet:{value:0},wxDew:{value:0},wxFrost:{value:0}},jn=`
uniform vec2 cloudWind; uniform float cloudCover; uniform float cloudK; uniform mat4 cloudView; uniform vec3 cloudSun;
#define CLOUD_H 70.0
float cloudHash( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float cloudNoise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( cloudHash( i ), cloudHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( cloudHash( i + vec2( 0.0, 1.0 ) ), cloudHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
float cloudDensity( vec2 xz ) {
  vec2 p = xz / 22.0 + cloudWind; float s = 0.0, a = 0.5;
  for ( int i = 0; i < 5; i++ ) { s += a * cloudNoise( p ); p = p * 2.03 + vec2( 17.1, 9.2 ); a *= 0.5; }
  return s;
}
float cloudAt( vec2 xz ) { return smoothstep( cloudCover, cloudCover + 0.2, cloudDensity( xz ) ); }
`;D.lights_pars_begin+=`
uniform vec4 glareP;
uniform float glareR;
`+jn+`uniform sampler2D wxMap; uniform vec4 wxBox; uniform float wxSnow; uniform float wxWet; uniform float wxDew; uniform float wxFrost;
`;var Mn=P.retro?``:`
		roughnessFactor = mix( roughnessFactor, 0.85, wxS );
		roughnessFactor = min( roughnessFactor, mix( 1.0, 0.45, max( wxW, wxD * 0.5 ) ) );
		roughnessFactor = mix( roughnessFactor, 0.06, wxPud );`;D.normal_fragment_maps+=`
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG ) || defined( TOON )
	if ( wxBox.w > 0.0 && wxSnow + wxWet + wxDew + wxFrost > 0.0 ) {
		vec3 wxN = normalize( ( cloudView * vec4( normal, 0.0 ) ).xyz );
		vec3 wxP = ( cloudView * vec4( - vViewPosition, 1.0 ) ).xyz;
		vec2 wxUV = vec2( wxP.x + wxN.x * 0.2 - wxBox.x, wxBox.y - wxP.z - wxN.z * 0.2 ) / wxBox.z + 0.5;
		float wxTop = all( greaterThan( wxUV, vec2( 0.0 ) ) ) && all( lessThan( wxUV, vec2( 1.0 ) ) ) ? texture2D( wxMap, wxUV ).r - 20.0 : -20.0;
		float wxOpen = smoothstep( wxTop - 0.3, wxTop - 0.08, wxP.y );
		float wxUp = smoothstep( 0.3, 0.85, wxN.y ), wxNz = cloudNoise( wxP.xz * 1.3 ) * 0.6 + cloudNoise( wxP.xz * 5.0 ) * 0.4;
		float wxS = wxOpen * wxUp * clamp( ( wxSnow * 1.7 - wxNz ) * 4.0, 0.0, 1.0 );
		float wxF = wxOpen * wxFrost * ( 0.1 + 0.9 * wxUp ) * ( 0.5 + 0.5 * cloudNoise( wxP.xz * 40.0 ) );
		float wxW = wxOpen * wxWet * ( 0.35 + 0.65 * wxUp ) * ( 1.0 - wxS ), wxPud = wxW * wxW * wxUp * smoothstep( 0.6, 0.68, cloudNoise( wxP.xz * 0.45 ) * 0.75 + cloudNoise( wxP.xz * 2.5 ) * 0.25 );
		float wxD = wxOpen * wxDew * wxUp * ( 1.0 - wxS ) * smoothstep( 0.5, 0.75, cloudNoise( wxP.xz * 14.0 ) * 0.6 + cloudNoise( wxP.xz * 37.0 ) * 0.4 + 0.1 );
		diffuseColor.rgb *= 1.0 - 0.4 * wxW;
		diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.74, 0.8, 0.88 ), wxF * 0.3 );
		diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.9, 0.92, 0.97 ), wxS );
	#ifdef STANDARD${Mn}
		metalnessFactor *= 1.0 - wxS;
	#endif
	}
#endif
`,D.lights_fragment_begin=D.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`$&
		directLight.color *= 1.0 - glareP.w * ( 1.0 - smoothstep( glareR / 3.0, glareR, distance( geometryPosition, glareP.xyz ) ) );
		if ( cloudK > 0.0 ) {
			vec3 cloudP = ( cloudView * vec4( geometryPosition, 1.0 ) ).xyz;
			directLight.color *= 1.0 - cloudK * cloudAt( cloudP.xz + cloudSun.xz / cloudSun.y * ( CLOUD_H - cloudP.y ) );
		}`),D.color_fragment=D.color_fragment.replace(`diffuseColor *= vColor;`,`#ifdef USE_COLOR_ALPHA
		diffuseColor.rgb = mix( diffuseColor.rgb, diffuse, vColor.a ) * vColor.rgb;
	#else
		diffuseColor *= vColor;
	#endif`);function Nn(e){Ce(this||void 0,e),e.uniforms.glareP=On.p,e.uniforms.glareR=On.r,e.uniforms.cloudWind=Y.wind,e.uniforms.cloudCover=Y.cover,e.uniforms.cloudK=Y.k,e.uniforms.cloudView=Y.view,e.uniforms.cloudSun=Y.sun,Object.assign(e.uniforms,An)}l.prototype.onBeforeCompile=Nn;var Pn=class{renderer;scene=(()=>{let t=new e;return t.matrixAutoUpdate=!1,t})();camera=new ie(55,1,.05,120);moon=new d(`#9fb4dc`,1.6);disc=$n();fill=new w(`#c8b8a8`,5,9,1.6);ambient=new r(`#3a4560`,`#140e0a`,.8);day=!1;dayness=0;underground=!1;roofOver=()=>-20;indoorsAt=0;sunAt=R.clone();moonAt=R.clone();envAt=-99;envGrey=0;sky=null;skyScale=1;hazeK=1;clouds=Y;composer;bloom=null;smaa=null;sharp=!1;layered=null;k=1;coronas=[];halos=[];coronaRoot=new _e;coronaBase=new WeakMap;sight;overlay=new e;book=null;ui=new e;uiOccluders=new e;flames=[];glareAt=new v;glareR=5;glare=0;focus=new v;frame=0;before=[];after=[];casters=new Map;stamp=0;movers=[];tops=new Map;culled=[];constructor(e){this.renderer=new ce({canvas:e,antialias:!1,powerPreference:`high-performance`}),P.retro?e.classList.add(`pixelated`):this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=P.retro&&I.shadowEdge===`hard`?0:1,this.renderer.toneMapping=P.retro?7:4,this.renderer.toneMappingExposure=Yn.night;let t=new T(`#0a0c12`);this.scene.background=t,this.scene.fog=new me(t,.038),this.scene.add(this.ambient),this.moon.position.copy(R).multiplyScalar(15),this.moon.castShadow=!0;let n=P.retro?1024:2048;this.moon.shadow.mapSize.set(n,n);let r=this.moon.shadow.camera;if(r.left=-12,r.right=12,r.top=12,r.bottom=-12,r.near=1,r.far=40,this.moon.shadow.bias=-4e-4,this.moon.shadow.normalBias=.03,this.scene.add(this.disc),this.scene.add(this.moon,this.moon.target,this.fill),new URLSearchParams(location.search).has(`bright`)&&this.scene.add(new ge(`#ffffff`,3)),this.composer=new Ot(this.renderer,new u(1,1,{type:_})),this.composer.addPass(new kt(this.scene,this.camera)),P.retro||(this.bloom=new jt(new g(1,1),.55,.5,.9),this.composer.addPass(this.bloom)),this.sight=new Tt({uniforms:{tDiffuse:{value:null},gain:{value:1},grey:{value:0},green:{value:0},grain:{value:0},edge:{value:0},t:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float gain, grey, green, grain, edge, t; varying vec2 vUv;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          // (still in light as it is, before it's tone-mapped: the dark's brought up gain times over, less and less
          // toward full brightness, and anything brighter than that left as it was)
          float l = max(dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
          float up = l < 1.0 ? l * gain / (1.0 + l * (gain - 1.0)) : l;
          c.rgb *= up / l;
          float L = up;
          c.rgb = mix(c.rgb, L * vec3(0.86, 0.92, 1.04), grey);
          c.rgb = mix(c.rgb, L * vec3(0.32, 1.0, 0.42) * 1.15, green);
          float n = hash(floor(gl_FragCoord.xy * 0.75) + fract(t * 13.7) * 91.0) - 0.5;
          c.rgb *= 1.0 + n * grain * 2.0;
          c.rgb += n * grain * 0.02 * green;
          // (and the faint lines of it, night vision)
          c.rgb *= 1.0 - green * 0.06 * step(0.5, fract(gl_FragCoord.y * 0.5));
          float r = length(vUv - 0.5) * 1.4142;
          c.rgb *= 1.0 - smoothstep(0.55, 1.1, r) * edge;
          gl_FragColor = c;
        }`}),this.sight.enabled=!1,this.composer.addPass(this.sight),P.retro||(this.smaa=new Ft,this.composer.addPass(this.smaa)),this.composer.addPass(new Lt),P.retro){this.layered=new fn(this.renderer,this.scene,this.camera),this.layered.sky=()=>this.sky,this.layered.skyGrid=(e,t)=>X.skyRes.value.set(e,t),this.composer.renderToScreen=!1;for(let e of[this.composer.renderTarget1,this.composer.renderTarget2])e.texture.magFilter=e.texture.minFilter=f;Te(()=>this.resize()),this.coronaRoot.name=`coronas`,this.coronaRoot.userData.unbatched=!0,this.coronaRoot.userData.gameOnly=!0,this.scene.add(this.coronaRoot)}addEventListener(`resize`,()=>this.resize()),this.resize(),this.scene.onBeforeRender=()=>{for(let e of this.before)e();this.senseIndoors(),this.watch(),this.shadows(),this.layered&&this.glowCoronas()},this.scene.onAfterRender=()=>{this.uncull();for(let e of this.after)e()};let i=this.moon.shadow.updateMatrices.bind(this.moon.shadow);this.moon.shadow.updateMatrices=(...e)=>{this.cull(null),i(...e)},this.skyInSteel(),this.scene.environmentIntensity=0,this.night=this.lightNow()}settleLights(){this.shadows()}pads=[];padWarned=!1;shadowsHere=q;setShadows(e){this.shadowsHere=Math.max(0,Math.min(q,e??q))}shownNow=e=>{for(let t=e;t;t=t.parent){if(!t.visible)return!1;if(t===this.scene)return!0}return!1};lit=new Set;casts=new Set;pick(e){let t=J-+!!this.shownNow(this.fill),n=Math.min(this.shadowsHere,t),r=this.lit,i=this.casts;r.clear(),i.clear();let a=[];for(let r of e)if(this.shownNow(r)){if(a.length<t)a.push(r),i.size<n&&!r.userData.noShadow&&i.add(r);else if(i.size<n&&!r.userData.noShadow&&r.intensity>0){for(let e=a.length-1;e>=0;e--)if(!i.has(a[e])){a.splice(e,1),a.push(r),i.add(r);break}}}for(let e=a.length-1;e>=0&&t-a.length<n-i.size;e--)i.has(a[e])||a.splice(e,1);for(let e of a)r.add(e)}padLights(e){if(!this.pads.length)for(let e=0;e<J;e++){let e=new w(`#000000`,0,.01,2);e.position.set(0,-500,0),e.userData.pad=!0,e.shadow.mapSize.set(16,16),e.shadow.autoUpdate=!1,this.pads.push(e),this.scene.add(e)}let t=+!!this.shownNow(this.fill)+this.lit.size,n=this.casts.size;for(let t of e)this.shownNow(t)&&(this.lit.has(t)?t.layers.enable(0):t.layers.disable(0));e.length+1>J&&!this.padWarned&&(this.padWarned=!0,console.info(`[render] ${e.length} fires: only the ${J-1} that matter most light anything (?lights=N)`));let r=Math.max(0,J-t),i=Math.max(0,Math.min(this.shadowsHere,J)-n);this.pads.forEach((e,t)=>{e.visible=t<r;let n=e.visible&&i>0;n&&i--,n&&!e.castShadow&&(e.shadow.needsUpdate=!0),e.castShadow=n})}night;lightNow(){let e=this.scene.fog,t=this.moon.shadow.camera;return{bg:this.scene.background.clone(),fog:e.color.clone(),density:e.density,amb:this.ambient.color.clone(),ground:this.ambient.groundColor.clone(),ambI:this.ambient.intensity,moon:this.moon.color.clone(),moonI:this.moon.intensity,shadow:[t.left,t.right,t.top,t.bottom],disc:this.disc.visible,fillI:this.fill.intensity,exposure:this.renderer.toneMappingExposure,bloom:this.bloom?[this.bloom.threshold,this.bloom.strength]:[0,0],cloud:Y.k.value,moonDir:R.clone()}}lightMix(){let e=this.scene.fog;return{amb:this.ambient.color.clone(),ground:this.ambient.groundColor.clone(),ambI:this.ambient.intensity,moonI:this.moon.intensity,fillI:this.fill.intensity,exposure:this.renderer.toneMappingExposure,envI:this.scene.environmentIntensity,fog:e.color.clone(),density:e.density}}setLightMix(e){let t=this.scene.fog;this.ambient.color.copy(e.amb),this.ambient.groundColor.copy(e.ground),this.ambient.intensity=e.ambI,this.moon.intensity=e.moonI,this.fill.intensity=e.fillI,this.renderer.toneMappingExposure=e.exposure,this.scene.environmentIntensity=e.envI,t.color.copy(e.fog),t.density=e.density}seeFar(e,t){this.camera.far=e,this.camera.updateProjectionMatrix(),this.hazeK=t===void 0?1:t/.0075,this.skyScale=e>120?e*.9/100:1,this.sky?.scale.setScalar(this.skyScale),t!==void 0&&this.scene.fog instanceof me&&(this.scene.fog.density=t)}passageMix(){let e=this.night;return{amb:e.amb.clone(),ground:e.ground.clone(),ambI:e.ambI,moonI:0,fillI:e.fillI,exposure:e.exposure,envI:0,fog:e.fog.clone(),density:e.density}}resetLight(){this.seeFar(120),this.hazeK=1,this.setShadows();let e=this.night,t=this.moon.shadow.camera;this.day=!1,this.scene.background=e.bg.clone(),this.scene.fog=new me(e.fog.clone(),e.density),this.ambient.color.copy(e.amb),this.ambient.groundColor.copy(e.ground),this.ambient.intensity=e.ambI,this.moon.color.copy(e.moon),this.moon.intensity=e.moonI,[t.left,t.right,t.top,t.bottom]=e.shadow,t.updateProjectionMatrix(),this.disc.visible=e.disc,this.fill.intensity=e.fillI,this.renderer.toneMappingExposure=e.exposure,this.bloom&&([this.bloom.threshold,this.bloom.strength]=e.bloom),Y.k.value=e.cloud,R.copy(e.moonDir),Y.sun.value.copy(R),this.sunAt.copy(R),this.moonAt.copy(R),this.dayness=0,F.night=1,F.dusk=0,this.dropSky(),this.scene.environmentIntensity=0}daylight(){this.day=!0,F.night=0,F.dusk=0;let e=new T().setRGB(.62,.72,.84);this.scene.background=e,this.scene.fog=new me(e,.0075),this.ambient.color.set(`#c4daf4`),this.ambient.groundColor.set(`#6a5a40`),this.ambient.intensity=1.5,this.moon.color.set(`#fff0d6`),this.moon.intensity=3.4;let t=this.moon.shadow.camera;t.left=-16,t.right=16,t.top=16,t.bottom=-16,t.updateProjectionMatrix(),this.disc.visible=!1,this.fill.intensity=0,this.renderer.toneMappingExposure=Yn.day,this.bloom&&(this.bloom.threshold=2.2,this.bloom.strength=.3),Y.k.value=.62,this.skyHour=12,this.skyGrey=0,this.dropSky(),this.sky=this.makeSky(),this.sky.scale.setScalar(this.skyScale),this.skyInSteel(),this.scene.environmentIntensity=.5,this.ambient.intensity=.9,this.scene.add(this.sky),this.pageLight&&this.lightAsPage()}skyKind=tr();pageSky=null;pageLight=Qn===`page`;askedLook(){this.pageLight=Qn===`page`,this.skyKind=tr()}lightAsPage(){let e=this.sunAt.y,t=j.smoothstep,n=t(e,.05,.3),r=(1-n)*t(e,-.2,-.02),i=Math.max(0,1-n-r),a=t(this.skyGrey,.3,.8),o=[[`day`,n*(1-a)],[this.skyHour<12?`dawn`:`dusk`,r*(1-a)],[`night`,i],[`rain`,(n+r)*a]],s=new T(0,0,0),c=new T(0,0,0),l=new T(0,0,0),u=new T,d=new T(`#2a2440`),f=0,p=0,m=0,h=0;for(let[e,t]of o){if(t<=0)continue;let n=Xn[e];s.add(u.set(n.sun).multiplyScalar(t)),c.add(u.set(n.sky).multiplyScalar(t)),l.add(u.set(n.gr).lerp(d,n.gv).multiplyScalar(t)),f+=n.si*t,p+=n.hi*t,m+=n.ex*t,h+=n.fog*t}this.moon.color.copy(s),this.moon.intensity=f;let g=0;for(let[e,t]of o)t>0&&(g+=Zn[e]*t);let _=e>0?this.sunAt:this.moonAt;R.set(_.x,Math.max(_.y,g),_.z).normalize(),Y.sun.value.copy(R),this.ambient.color.copy(c),this.ambient.groundColor.copy(l),this.ambient.intensity=p,this.renderer.toneMappingExposure=m*Yn.day/Xn.day.ex;let v=this.scene.fog;v&&(v.density=h*Math.min(1,this.hazeK))}skyHour=12;skyGrey=0;skyAt=0;makeSky(){return this.skyKind===`painted`?nr():(this.pageSky||=new bt(X,this.skyKind),this.pageSky.kind=this.skyKind,this.pageSky.dome())}dropSky(){this.sky&&=(this.sky.removeFromParent(),this.sky.geometry.dispose(),this.sky.userData.pageSky||this.sky.material.dispose(),null)}senseIndoors(){let e=this.camera.position,t=performance.now(),n=this.underground||this.roofOver(e.x,e.z)>e.y+.3?1:0,r=Math.min(.25,Math.max(0,(t-this.indoorsAt)/1e3));this.indoorsAt=t,F.indoors+=(n-F.indoors)*(1-Math.exp(-r*6))}cycle(e,t=Jn){let n=((e-5)%24+24)%24,r=n<16?n/16*Math.PI:Math.PI+(n-16)/8*Math.PI;this.sunAt.set(-Math.cos(r),Math.sin(r),.35).normalize(),this.moonAt.set(Math.cos(r),-Math.sin(r),.35).normalize();let i=this.sunAt.y,a=j.smoothstep,o=a(i,-.12,.2),s=Math.max(0,1-Math.abs(i-.02)/.22)**1.5,c=a(i,0,.2),l=a(-i,0,.2),u=i>0?this.sunAt:this.moonAt;R.set(u.x,Math.max(u.y,.32),u.z).normalize(),Y.sun.value.copy(R),this.dayness=o,this.day=o>.5,F.night=1-o,F.dusk=s,i>0?this.moon.color.lerpColors($.gold,$.sun,a(i,.05,.45)):this.moon.color.copy($.moon),this.moon.intensity=(i>0?3.4*c:1.8*l)*(1-.8*t.grey),this.ambient.color.lerpColors($.skyN,$.skyD,o).lerp($.duskAmb,s*.4*(1-t.grey)).lerp($.grey,t.grey*.6*o),this.ambient.groundColor.lerpColors($.groundN,$.groundD,o),this.ambient.intensity=j.lerp(2.1,.9,o)*(1+.35*t.grey*o)*(1-.3*t.grey*(1-o))+t.flash*5;let d=this.scene.fog;if(d.color.lerpColors($.hazeN,$.hazeD,o).lerp($.duskHaze,s*.55*(1-t.grey)).lerp($.grey,t.grey*.55*o).lerp(t.fogC,t.fogK),d.color.multiplyScalar(1-.35*t.grey).addScalar(t.flash*.25),d.density=j.lerp(.026,.0075,o)*this.hazeK+t.fog,this.scene.background.copy(d.color),this.renderer.toneMappingExposure=j.lerp(Yn.night,Yn.day,o)+Yn.dusk*s,this.bloom&&(this.bloom.threshold=j.lerp(.9,2.2,o),this.bloom.strength=j.lerp(.55,.3,o)),this.fill.intensity=j.lerp(3,0,o),this.disc.visible=this.moonAt.y>-.06&&t.grey<.8,this.disc.material.opacity=1-t.grey,Y.k.value=(.62*c+.3*l)*(1-t.grey),Y.cover.value=j.lerp(.52,-.2,t.grey),X.skySun.value.copy(this.sunAt),X.skyMoon.value.copy(this.moonAt),X.skyDay.value=o,X.skyDusk.value=s*(1-t.grey),X.skyHaze.value.copy(d.color),X.skyGrey.value=t.grey,X.skyFlash.value=t.flash,this.skyHour=e,this.skyGrey=t.grey,this.pageLight&&this.lightAsPage(),!this.sky){this.sky=this.makeSky(),this.scene.add(this.sky);let e=this.moon.shadow.camera;e.left=-16,e.right=16,e.top=16,e.bottom=-16,e.updateProjectionMatrix()}(Math.abs(e-this.envAt)>.2||Math.abs(t.grey-this.envGrey)>.1)&&(this.envAt=e,this.envGrey=t.grey,this.skyInSteel()),this.scene.environmentIntensity=.5*o}skyInSteel(){if(P.retro)return;if(!this.pmrem){this.pmrem=new ue(this.renderer);let e=nr();e.material.uniforms.skyDisc.value=0,this.envSky.add(e)}let e=this.pmrem.fromScene(this.envSky);this.env?(this.renderer.copyTextureToTexture(e.texture,this.env.texture),e.dispose()):(this.env=e,this.scene.environment=e.texture)}pmrem=null;envSky=new e;env=null;resize(){if(P.retro){this.resizeRetro();return}let e=innerWidth,t=innerHeight;this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}resizeRetro(){let e=devicePixelRatio||1,t=Math.round(innerWidth*e),n=Math.round(innerHeight*e),r=this.sharp?1:De(n);this.k=r,M(r);let i=Math.floor(t/r)*r,a=Math.floor(n/r)*r,o=this.renderer.domElement.style;o.width=`${i/e}px`,o.height=`${a/e}px`,o.left=`${Math.floor((t-i)/2)/e}px`,o.top=`${Math.floor((n-a)/2)/e}px`,this.renderer.setPixelRatio(1),this.renderer.setSize(i,a,!1),this.composer.setPixelRatio(1/r),this.composer.setSize(i,a),this.camera.aspect=i/a,this.camera.updateProjectionMatrix()}pixelShadows(){let e=this.renderer.shadowMap,t=this.moon.shadow,n=t.camera,r=Math.max(64,Math.min(4096,Math.round((n.right-n.left)*100/I.shadowCm)));if(t.mapSize.x!==r){t.mapSize.set(r,r);let e=Math.max(1,(n.right-n.left)*100/r/3.125);t.bias=-4e-4*e,t.normalBias=.03*e,t.map&&=(t.map.dispose(),null),t.needsUpdate=!0}let i=I.shadowEdge===`hard`?0:1;if(e.type!==i){e.type=i,this.scene.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0});for(let e of Wt){let t=e.shadow;t?.map&&(t.map.dispose(),t.map=null,t.needsUpdate=!0)}}}follow(e){this.focus.copy(e),P.retro&&(e=this.snapToShadowTexel(e)),this.moon.position.copy(R).multiplyScalar(15).add(e).setY(R.y*15+e.y),this.moon.target.position.set(e.x,e.y,e.z)}snapToShadowTexel(e){let t=this.moon.shadow.camera,n=(t.right-t.left)/this.moon.shadow.mapSize.x,r=zn.copy(R),i=Bn.crossVectors(Un,r);if(i.lengthSq()<1e-8)return e;i.normalize();let a=Vn.crossVectors(r,i),o=e.dot(i),s=e.dot(a);return Hn.copy(e).addScaledVector(i,Math.round(o/n)*n-o).addScaledVector(a,Math.round(s/n)*n-s)}shadows(){if(this.frame++%120==0||Dn){Dn=!1,this.flames.length=0,this.halos.length=0,Wt.clear(),this.scene.traverse(e=>{e.isLight&&Wt.add(e),e.isPointLight&&e!==this.fill&&!e.userData.pad&&this.flames.push(e),e.userData.corona&&this.halos.push(e)});for(let e of this.flames){if(e.userData.shadowed)continue;e.userData.shadowed=!0;let t=P.retro?256:512;e.shadow.mapSize.set(t,t),e.shadow.bias=-3e-4,e.shadow.normalBias=.04,e.shadow.radius=P.retro?1:2;let n=e.shadow.getCamera.bind(e.shadow);e.shadow.getCamera=t=>(t||this.cull(e),n(t))}}for(let e of this.flames)e.userData.tick?.();let e=e=>{if(e.intensity<=0)return-1;let t=Rn(e,Ln).distanceTo(this.focus);return e.intensity/(1+t*t/25)*(e.castShadow?1.4:1)},t=this.movers;for(let e of this.flames){if(e.userData.dirty)continue;let n=Rn(e,Ln);for(let r=0;r<t.length;r+=4){let i=t[r]-n.x,a=t[r+1]-n.y,o=t[r+2]-n.z,s=(e.distance||1/0)+t[r+3];if(i*i+a*a+o*o<s*s){e.userData.dirty=!0;break}}}t.length=0;let n=this.flames.map(t=>({l:t,s:e(t)})).sort((e,t)=>t.s-e.s);this.frame%30==0&&n.length&&q>0&&(n[Math.floor(this.frame/30)%Math.min(q,n.length)].l.userData.dirty=!0);let r=[];this.pick(n.map(e=>e.l)),n.forEach(({l:e,s:t},n)=>{let i=e.castShadow;e.castShadow=this.casts.has(e),e.shadow.autoUpdate=!1;let a=e.userData.at??=e.position.clone(),o=!i||a.distanceToSquared(e.position)>.25;a.copy(e.position),e.castShadow&&(o?(e.shadow.needsUpdate=!0,e.userData.dirty=!1,e.userData.waited=0):t>0&&e.userData.dirty&&(n<yn||(this.frame+n)%2==0)&&r.push({l:e,i:n}))}),r.sort((e,t)=>(t.l.userData.waited??0)-(e.l.userData.waited??0)||e.i-t.i),r.forEach(({l:e},t)=>{t<Cn?(e.shadow.needsUpdate=!0,e.userData.dirty=!1,e.userData.waited=0):e.userData.waited=(e.userData.waited??0)+1}),this.padLights(n.map(e=>e.l));let i=this.drawn;i.lights=this.flames.length,i.lit=this.flames.filter(e=>e.visible).length,i.shadows=this.flames.filter(e=>e.castShadow&&e.visible&&(e.shadow.autoUpdate||e.shadow.needsUpdate)).length}moved(e,t,n,r){this.movers.push(e,t,n,r)}watch(){let e=++this.stamp,t=this.camera.layers.mask|504,n=(r,i)=>{if(!r.visible)return;let a=r;if((a.isMesh||r.isPoints||r.isLine)&&a.castShadow&&a.layers.mask&t){let t=this.check(a,e),n=a.matrixWorld.elements,r=this.tops.get(i);r||this.tops.set(i,r=new Float64Array(7)),r[0]!==e&&(r[0]=e,r[1]=r[2]=r[3]=1/0,r[4]=r[5]=r[6]=-1/0);let o=a,s=o.isBatchedMesh?o.boundingSphere??(o.computeBoundingSphere(),o.boundingSphere):null;for(let e=0;e<3;e++){let i=s?s.center.getComponent(e)+n[12+e]:n[12+e],a=s?s.radius:t.r;r[1+e]=Math.min(r[1+e],i-a),r[4+e]=Math.max(r[4+e],i+a)}}for(let e of r.children)n(e,i)};for(let e of this.scene.children)n(e,e);for(let[t,n]of this.tops)n[0]!==e&&this.tops.delete(t);for(let[t,n]of this.casters)n.seen!==e&&(this.moved(n.at[12],n.at[13],n.at[14],n.r),this.casters.delete(t))}check(e,t){let n=e.matrixWorld.elements,r=Wn(e),i=this.casters.get(e);return i?(i.seen=t,r===i.v?qn(n,i.at)||(this.moved(i.at[12],i.at[13],i.at[14],i.r),i.at.set(n),this.moved(n[12],n[13],n[14],i.r)):(this.moved(i.at[12],i.at[13],i.at[14],i.r),i.v=r,i.r=Gn(e),i.at.set(n),this.moved(n[12],n[13],n[14],i.r)),i):(i={at:new Float32Array(n),v:r,r:Gn(e),seen:t},this.casters.set(e,i),this.moved(n[12],n[13],n[14],i.r),Kn(e),i)}cull(e){this.uncull();let t=e?Rn(e,Ln):null,n=(e?.distance||1/0)**2;for(let e of this.scene.children){if(!e.visible)continue;let r=this.tops.get(e),i=!!r&&r[0]===this.stamp;if(i&&t){let e=Math.max(r[1]-t.x,0,t.x-r[4]),a=Math.max(r[2]-t.y,0,t.y-r[5]),o=Math.max(r[3]-t.z,0,t.z-r[6]);i=e*e+a*a+o*o<n}i||(e.visible=!1,this.culled.push(e))}}glowCoronas(){let e=0;for(let t of this.flames){if(t.userData.noCorona||t.intensity<=0||!this.shownNow(t))continue;let n=Math.max(t.intensity,(this.coronaBase.get(t)??0)*.995);this.coronaBase.set(t,n),this.corona(e++,t,.25,t.color,n,.85*Math.min(1,t.intensity/n)**2)}for(let t of this.halos){let n=t.userData.corona();n.power<=.05||!this.shownNow(t)||this.corona(e++,t,0,n.color,n.power,.85*Math.min(1,n.power/2.2))}for(let t=e;t<this.coronas.length;t++)this.coronas[t].visible=!1}corona(e,t,n,r,i,a){let o=this.coronas[e];o||(o=new S(new y({map:In(),transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),o.frustumCulled=!1,this.coronas.push(o),this.coronaRoot.add(o)),o.position.setFromMatrixPosition(t.matrixWorld),o.position.y-=n;let s=Ln.subVectors(this.camera.position,o.position),c=s.length();c>.01&&o.position.addScaledVector(s,Math.min(.35,c*.3)/c),o.scale.setScalar(j.clamp(.2*Math.sqrt(i),.25,1.3)),o.updateMatrixWorld();let l=o.material;l.color.copy(r),l.opacity=a,o.visible=!0}uncull(){for(let e of this.culled)e.visible=!0;this.culled.length=0}drawn={lights:0,lit:0,shadows:0};render(){if(Ke(performance.now()),P.retro&&this.pixelShadows(),this.fill.position.copy(this.camera.position).y+=.6,this.disc.position.copy(this.moonAt).multiplyScalar(100).add(this.camera.position),this.disc.lookAt(this.camera.position),this.camera.updateMatrixWorld(),this.sky){this.sky.position.copy(this.camera.position);let e=performance.now()/1e3;if(Y.wind.value.set(e*.09,e*.03),Y.view.value.copy(this.camera.matrixWorld),(P.retro||this.sky.userData.pageSky)&&(kn.copy(this.camera.matrixWorldInverse).setPosition(0,0,0),X.skyVP.value.multiplyMatrices(this.camera.projectionMatrix,kn),this.renderer.getDrawingBufferSize(Q),X.skyRes.value.set(Math.ceil(Q.x/this.k),Math.ceil(Q.y/this.k))),this.sky.userData.pageSky&&this.pageSky){let e=performance.now(),t=this.skyAt?Math.min(.1,(e-this.skyAt)/1e3):0;this.skyAt=e,this.pageSky.update(t,{sunAt:this.sunAt,moonAt:this.moonAt,hour:this.skyHour,grey:this.skyGrey,wind:.3+this.skyGrey*.5});let n=this.scene.fog;n&&(n.color.copy(this.pageSky.haze),this.scene.background instanceof T&&this.scene.background.copy(n.color))}}On.p.value.set(this.glareAt.x,this.glareAt.y,this.glareAt.z,1).applyMatrix4(this.camera.matrixWorldInverse).w=this.glare,On.r.value=this.glareR;let e=!!this.book&&this.book.scene.children.some(e=>e.visible);P.retro&&e!==this.sharp&&(this.sharp=e,this.resize());let t=P.filters,n=!P.retro||this.sight.enabled;if(this.layered){this.renderer.getDrawingBufferSize(Q);let e=Q.x,n=Q.y,r=null;if(this.sight.enabled){if(this.layered.unband(),t){let e=this.composer.renderTarget1;I.snap>0?N.vfGrid.value.set(e.width/I.snap,e.height/I.snap):N.vfGrid.value.set(0,0),N.vfOn.value=1,N.vfDither.value=0}this.composer.render(),N.vfOn.value=0,r=this.composer.readBuffer.texture}this.layered.draw(e,n,this.k,t,()=>this.uncull(),this.overlay,r)}else if(t&&(this.renderer.getDrawingBufferSize(Q),P.snap>0?N.vfGrid.value.copy(Q).divideScalar(P.snap):N.vfGrid.value.set(0,0),N.vfOn.value=1,N.vfDither.value=+!n),n?this.composer.render():this.renderer.render(this.scene,this.camera),N.vfOn.value=0,this.overlay.children.some(e=>e.visible)){let e=this.renderer.autoClear,t=this.renderer.toneMapping;this.renderer.autoClear=!1,this.renderer.toneMapping=0,this.renderer.render(this.overlay,this.camera),this.renderer.autoClear=e,this.renderer.toneMapping=t}if(this.ui.children.some(e=>e.visible)){let e=this.renderer.autoClear,t=this.renderer.toneMapping;this.renderer.setRenderTarget(null),this.renderer.autoClear=!1,this.renderer.toneMapping=0,this.renderer.clearDepth();let n=this.ui.userData.occluders?.()??[];if(n.length){for(let e of n)this.uiOccluders.add(e);this.uiOccluders.overrideMaterial=Fn,this.renderer.render(this.uiOccluders,this.camera);for(let e of n)this.scene.add(e)}this.renderer.render(this.ui,this.camera),this.renderer.autoClear=e,this.renderer.toneMapping=t}if(e&&this.book){let e=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.book.scene,this.book.camera),this.renderer.autoClear=e}}},Fn=new A({colorWrite:!1,side:2}),Z=null;function In(){if(Z)return Z;let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`);for(let[e,n]of[[15,.16],[11,.3],[7,.5],[3.5,.85]]){t.fillStyle=`rgba(255,255,255,${n})`;for(let n=0;n<32;n++)for(let r=0;r<32;r++)(r+.5-16)**2+(n+.5-16)**2<=e*e&&t.fillRect(r,n,1,1)}return Z=new de(e),Z.colorSpace=c,Z.magFilter=Z.minFilter=f,Z.generateMipmaps=!1,Z}var Ln=new v,Rn=(e,t)=>e.userData.carried?t.setFromMatrixPosition(e.matrixWorld):e.getWorldPosition(t),zn=new v,Bn=new v,Vn=new v,Hn=new v,Un=new v(0,1,0),Q=new g;function Wn(e){let t=e.geometry,n=t.id*7919+(t.index?.version??0);for(let e in t.attributes)n+=t.attributes[e].version??0;let r=e;return r.isInstancedMesh&&(n+=r.instanceMatrix.version*31+r.count*131),n}function Gn(e){if(e.isInstancedMesh||e.isBatchedMesh)return 1/0;let t=e.geometry;t.boundingSphere||t.computeBoundingSphere();let n=t.boundingSphere;return(n.radius+n.center.length())*e.matrixWorld.getMaxScaleOnAxis()+.05}function Kn(e){let t=e.material;!e.isInstancedMesh||e.customDepthMaterial||e.customDistanceMaterial||Array.isArray(e.material)||t.alphaTest>0||t.displacementMap||t.alphaToCoverage||t.clipShadows||(e.customDepthMaterial=new ne,e.customDistanceMaterial=new oe)}function qn(e,t){for(let n=0;n<12;n++)if(Math.abs(e[n]-t[n])>.01)return!1;return Math.abs(e[12]-t[12])<.004&&Math.abs(e[13]-t[13])<.004&&Math.abs(e[14]-t[14])<.004}var Jn={grey:0,fog:0,fogC:new T,fogK:0,flash:0},Yn=P.retro?{night:2,day:1.87,dusk:0}:{night:1.05,day:.9,dusk:0},Xn={day:{sun:`#fff2de`,si:3,sky:`#a9c1e2`,gr:`#5e5a40`,gv:.1,hi:1,ex:.7,fog:.0042},dawn:{sun:`#ffc08a`,si:1.9,sky:`#8e96b4`,gr:`#4a4a38`,gv:.35,hi:.9,ex:1.6,fog:.0085},dusk:{sun:`#ff9e5e`,si:2.4,sky:`#6a5a7a`,gr:`#3a2a20`,gv:.7,hi:.5,ex:2,fog:.004},night:{sun:`#9fb4dc`,si:1,sky:`#2c3550`,gr:`#0e0a08`,gv:1,hi:.3,ex:1.8,fog:.006},rain:{sun:`#aab6c4`,si:.7,sky:`#7d8a98`,gr:`#3a3a3a`,gv:.3,hi:1,ex:1.9,fog:.011}},Zn={day:.69,dawn:.18,dusk:.19,night:.56,rain:.56},Qn=typeof location>`u`?``:new URLSearchParams(location.search).get(`light`)??``,$={sun:new T(`#fff0d6`),gold:new T(`#ff9a50`),moon:new T(`#9fb4dc`),skyN:new T(`#4a5a7c`),skyD:new T(`#c4daf4`),duskAmb:new T(`#d89878`),groundN:new T(`#1c1a1e`),groundD:new T(`#6a5a40`),grey:new T(`#8a9098`),hazeN:new T(`#10141e`),hazeD:new T().setRGB(.62,.72,.84),duskHaze:new T().setRGB(.55,.3,.2)};function $n(){if(P.retro)return er();let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,23.04,64,64,64);n.addColorStop(0,`rgba(170,190,230,0.35)`),n.addColorStop(1,`rgba(170,190,230,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle=`#e8ecf4`,t.beginPath(),t.arc(64,64,25.6,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(120,130,150,0.28)`;for(let[e,n,r]of[[-.06,-.05,.07],[.05,-.07,.045],[.03,.05,.06],[-.08,.06,.035],[.09,.02,.03]])t.beginPath(),t.arc(64+e*128,64+n*128,r*128,0,Math.PI*2),t.fill();let r=new de(e);return r.colorSpace=c,new k(new O(16,16),new A({map:r,color:new T(1,1,1).multiplyScalar(1.1),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}))}function er(){let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=(e,n,r,i)=>{t.fillStyle=i;for(let i=0;i<32;i++)for(let a=0;a<32;a++)(a+.5-e)**2+(i+.5-n)**2<=r*r&&t.fillRect(a,i,1,1)};n(16,16,13,`rgba(170,190,230,0.12)`),n(16,16,10,`rgba(170,190,230,0.22)`),n(16,16,6.5,`#e8ecf4`);for(let[e,t,r]of[[14,14.5,2.2],[17.6,13.8,1.4],[17,17.6,1.9],[13.4,18,1.1]])n(e,t,r,`#a9b2c4`);let r=new de(e);return r.colorSpace=c,r.magFilter=r.minFilter=f,r.generateMipmaps=!1,new k(new O(16,16),new A({map:r,color:new T(1,1,1).multiplyScalar(1.1),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}))}function tr(){let e=typeof location>`u`?``:new URLSearchParams(location.search).get(`sky`)??``;return e===`painted`||e===`photo`||e===`layered`?e:ve.sky.kind}function nr(){let e=new E({uniforms:{cloudWind:Y.wind,cloudCover:Y.cover,cloudK:Y.k,cloudView:Y.view,cloudSun:Y.sun,...X,skyDisc:{value:1}},vertexShader:ye(`varying vec3 vDir; varying vec3 vCam; void main() { vDir = position; vCam = cameraPosition; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`),fragmentShader:Oe(jn+`
      varying vec3 vDir; varying vec3 vCam; uniform float skyDisc;
      uniform vec3 skySun; uniform vec3 skyMoon; uniform float skyDay; uniform float skyDusk; uniform vec3 skyHaze; uniform float skyGrey; uniform float skyFlash;
      float starHash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
      uniform mat4 skyVP; uniform vec2 skyRes;
      uniform float skyBands; uniform float skyDots; uniform float skySunCos; uniform float skySunHard; uniform float skyRings;
      uniform float skyCloudTexel; uniform float skyCloudSteps; uniform float skyStarPx;
      // (retro: a 4 x 4 ordered dither on the frame's own pixels, for the sky's steps; RETRO_SKY 1 under look=retro)
      #define RETRO_SKY ${+!!P.retro}
      float skyBayer(vec2 p) {
        ivec2 i = ivec2(mod(p, 4.0));
        int k = i.x + i.y * 4;
        float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
        return (m[k] + 0.5) / 16.0;
      }
      // (a 0-1 value in n steps (none, n 0), dithered between them by skyDots (0: hard steps))
      float steps(float v, float n) { return RETRO_SKY == 1 && n > 0.5 ? clamp(floor(v * n + mix(0.5, skyBayer(gl_FragCoord.xy), skyDots)) / n, 0.0, 1.0) : v; }
      void main() {
        vec3 d = normalize(vDir);
        float up = max(d.y, 0.0), sd = max(dot(d, skySun), 0.0), md = max(dot(d, skyMoon), 0.0);
        float sunUp = smoothstep(-0.06, 0.03, skySun.y), night = 1.0 - skyDay;
        // (retro: the gradient in bands, the sun's and moon's glow in rings, the clouds' edges in steps, as skyU's
        // settings say: the Art Bible's "a painted gradient of a few dithered bands", the dots off by default)
        vec3 col = mix(skyHaze, mix(vec3(0.002, 0.004, 0.012), vec3(0.13, 0.3, 0.68), skyDay), steps(pow(up, 0.5), skyBands));
        // dawn and dusk: the low sky burns orange toward the sun, a dusky violet away from it
        col += skyDusk * pow(1.0 - up, 4.0) * (vec3(1.1, 0.38, 0.1) * pow(sd, 2.0) * 1.2 + vec3(0.1, 0.04, 0.09));
        col += vec3(1.0, 0.82, 0.58) * (RETRO_SKY == 1 ? steps(pow(sd, 6.0) * 0.35 + pow(sd, 60.0) * 0.8, skyRings) : pow(sd, 6.0) * 0.35 + pow(sd, 60.0) * 0.8) * sunUp;
        // (retro: the sun a small hard disc, no edge to it, nor any bloom round it)
        col += vec3(40.0, 36.0, 30.0) * (RETRO_SKY == 1 ? (skySunHard > 0.5 ? step(skySunCos, sd) : smoothstep(skySunCos - 0.0004, skySunCos + 0.0001, sd)) : smoothstep(0.99955, 0.9998, sd)) * skyDisc * sunUp;
        // the moon's glow in the haze round it
        col += vec3(0.06, 0.075, 0.11) * steps(pow(md, 30.0), skyRings) * night;
        if (d.y > 0.0) {
          // the stars, a speck in a few of the cells of a grid round the sky, twinkling (behind the cloud)
          vec3 sp = d * 220.0, cell = floor(sp);
          float h = starHash(cell);
          if (h > 0.988 && night > 0.0) {
            vec3 at = cell + 0.5 + (vec3(starHash(cell + 1.7), starHash(cell + 3.1), starHash(cell + 5.3)) - 0.5) * (RETRO_SKY == 1 && skyStarPx > 0.5 ? 0.3 : 0.6);
            float s = 1.0 - smoothstep(0.0, 0.2, length(sp - at)), tw = 0.75 + 0.25 * sin(cloudWind.x * 60.0 + h * 900.0);
            #if RETRO_SKY == 1
            if (skyStarPx > 0.5) {
            // (one pixel: the one the star's direction falls in on this frame's grid, lit whole; its twinkle in steps)
            vec4 sc = skyVP * vec4(normalize(at), 0.0);
            s = sc.w > 0.0 && all(equal(floor((sc.xy / sc.w * 0.5 + 0.5) * skyRes), floor(gl_FragCoord.xy))) ? 1.0 : 0.0;
            tw = 0.7 + 0.3 * floor((0.5 + 0.5 * sin(floor(cloudWind.x * 40.0) + h * 900.0)) * 3.0) / 2.0;
            }
            #endif
            col += mix(vec3(0.8, 0.85, 1.0), vec3(1.0, 0.9, 0.75), starHash(cell + 7.7)) * s * tw * (0.6 + 5.0 * (h - 0.988) / 0.012) * night * night * smoothstep(0.0, 0.15, d.y);
          }
          vec2 xz = vCam.xz + d.xz / max(d.y, 0.02) * (CLOUD_H - vCam.y);
          // (retro: the cloud layer coarse, 3 m to a texel up there, and its edges in dithered steps)
          if (RETRO_SKY == 1 && skyCloudTexel > 0.05) xz = (floor(xz / skyCloudTexel) + 0.5) * skyCloudTexel;
          float n = cloudDensity(xz), c = steps(smoothstep(cloudCover, cloudCover + 0.2, n), skyCloudSteps), thick = steps(smoothstep(cloudCover + 0.08, cloudCover + 0.35, n), max(skyCloudSteps - 1.0, 0.0));
          vec3 cc = mix(vec3(1.05, 1.03, 1.0), vec3(0.5, 0.56, 0.66), thick);
          cc += vec3(1.0, 0.86, 0.62) * pow(sd, 5.0) * (1.0 - c) * 1.5 * sunUp;
          // by night grey shapes against the stars, silvered at the edges near the moon; at dusk lit from under
          vec3 nc = mix(vec3(0.016, 0.02, 0.03), vec3(0.006, 0.007, 0.011), thick) + vec3(0.08, 0.09, 0.12) * pow(md, 8.0) * (1.0 - c);
          cc = mix(nc, cc, skyDay);
          cc = mix(cc, cc * vec3(1.3, 0.7, 0.6) + vec3(0.5, 0.18, 0.08) * pow(sd, 3.0) * (1.0 - thick), skyDusk * 0.8);
          col = mix(col, cc, c * smoothstep(0.0, 0.18, d.y));
        } else col = mix(skyHaze, mix(vec3(0.004, 0.005, 0.006), vec3(0.33, 0.42, 0.3), skyDay), smoothstep(0.0, -0.08, d.y));
        // gone over grey: low cloud all over, a little lighter toward the sun behind it, darker overhead in a storm; the
        // lightning lights it from inside
        if (d.y > 0.0) {
          float n = cloudDensity(vCam.xz + d.xz / max(d.y, 0.02) * (CLOUD_H - vCam.y));
          vec3 g = mix(vec3(0.008, 0.009, 0.012), vec3(0.5, 0.53, 0.57), skyDay) * (0.8 + 0.4 * n) * (1.0 - 0.35 * skyGrey * up);
          g += vec3(0.3, 0.28, 0.25) * pow(sd, 4.0) * sunUp * skyDay * 0.5;
          col = mix(col, mix(skyHaze, g, smoothstep(0.0, 0.25, d.y)), skyGrey);
        }
        col += vec3(0.55, 0.6, 0.75) * skyFlash * (0.5 + 0.5 * up);
        gl_FragColor = vec4(col, 1.0);
      }`),side:1,depthWrite:!1,fog:!1}),t=new k(new h(100,48,24),e);return t.frustumCulled=!1,t.renderOrder=-1,t}export{Ne as _,An as a,je as b,gn as c,ot as d,at as f,Pe as g,Re as h,En as i,Qe as l,Ze as m,Tn as n,Kt as o,it as p,Nn as r,Ut as s,Pn as t,rt as u,Be as v,Fe as x,He as y};
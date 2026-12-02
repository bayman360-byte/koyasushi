(function(){
"use strict";
var D=document,html=D.documentElement;
function $(i){return D.getElementById(i)}
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var R=1.25; // pinned sushi image ratio (1250/1000)

var stage=$("stage"),nav=$("nav"),jar=$("jar"),L0=$("L0"),L1=$("L1"),panel=$("panel"),scene=$("scene"),combos=$("combos"),lead=$("lead");

/* ---------- combos (from the printed Koya menu) ---------- */
var COMBOS=[
["Bush Pop Sushi","ブッシュポップ寿司","8 pieces of two different rolls in Koya’s push-pop tube",240],
["Combo 12","コンボ12","4 Philadelphia · 4 California · 4 fried hosomaki",370],
["Combo 20","コンボ20","4 Volcano · 4 Creamy Lava · 4 Crispy Shrimp · 4 Crab Crunchy · 4 Pinky G",600],
["Combo 30","コンボ30","Spicy lemon · hoso tempura · Pinky G · California · crunchy shrimp · dynamite salmon · crab & salmon nigiri",840],
["Combo 40","コンボ40","Hot lemon · salmon hoso · hot mono · Philadelphia · fried hoso · crunchy salmon · creamy lava & more",1100],
["Combo 50","コンボ50","Chef’s selection of 50 pieces: special rolls, hoso & nigiri",1300],
["Combo 70","コンボ70","Chef’s selection of 70 pieces: special rolls, hoso & nigiri",1850],
["Combo 100","コンボ100","Chef’s selection of 100 pieces: special rolls, hoso & nigiri",2500],
["Kids Combo","キッズコンボ","Kid-friendly mini rolls & crispy pieces",300]];
(function(){
  function e(t,c,x){var n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
  var h=e("div","ctitle");h.append(e("b","","Koya Combos"),e("span","","盛り合わせ"));
  var ul=e("ul");
  COMBOS.forEach(function(r){var li=e("li"),n=e("div","n",r[0]);n.appendChild(e("em","",r[1]));
    var p=e("div","p",String(r[3]));p.appendChild(e("small","","EGP"));li.append(n,p,e("p","d",r[2]));ul.appendChild(li)});
  combos.append(h,e("i","swoosh"),e("p","csub","SHARE THE MOMENT"),ul,e("p","cnote","All prices are in EGP and subject to 12% service charge."));
})();

/* ---------- easing + channels ---------- */
function bez(x1,y1,x2,y2){
  function f(a,b,t){var u=1-t;return 3*a*u*u*t+3*b*u*t*t+t*t*t}
  return function(x){
    if(x<=0)return 0;if(x>=1)return 1;
    var lo=0,hi=1,t=x;
    for(var i=0;i<32;i++){t=(lo+hi)/2;var v=f(x1,x2,t);if(v<x)lo=t;else hi=t}
    return f(y1,y2,t);
  };
}
var EJ=bez(.3,0,.05,1),EP=bez(.3,0,.15,1),EF=bez(.25,.1,.25,1),EY=bez(.5,0,.1,1),EI=bez(.5,0,0,1);
function Ch(v){this.v=v;this.f=v;this.to=v;this.t0=0;this.d=1;this.dl=0;this.e=EP;this.on=false}
var jx=new Ch(0),jy=new Ch(0),jw=new Ch(300),hero=new Ch(1),pan=new Ch(0),rows=new Ch(0),scn=new Ch(0),intro=new Ch(1);
var chans=[jx,jy,jw,hero,pan,rows,scn,intro],raf=0;
function tw(ch,to,dur,e,dl){
  if(reduce||dur<=0){ch.v=ch.to=to;ch.on=false;return}
  ch.f=ch.v;ch.to=to;ch.t0=performance.now();ch.d=dur;ch.dl=dl||0;ch.e=e;ch.on=true;kick();
}
function stepCh(ch,now){
  if(!ch.on)return false;
  var p=(now-ch.t0-ch.dl)/ch.d;
  if(p<=0){ch.v=ch.f;return true}
  if(p>=1){ch.v=ch.to;ch.on=false;return true}
  ch.v=ch.f+(ch.to-ch.f)*ch.e(p);return true;
}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){
  raf=0;var any=false;
  for(var i=0;i<chans.length;i++)if(stepCh(chans[i],now))any=true;
  render();
  if(any)kick();
}
var W=300,vw=0,vh=0,c=1,ul=0,ut=0,port=false,K0,K1,K2,K3;
function render(){
  var io=intro.v*.276*vh;
  jar.style.transform="translate3d("+(jx.v-W/2)+"px,"+(jy.v-W*R+io)+"px,0) scale("+(jw.v/W)+")";
  var h=hero.v;
  L0.style.opacity=h;L0.style.transform="scale("+(1+(1-h)*.06)+")";
  lead.style.opacity=h;
  panel.style.transform="translate3d(0,"+((1-pan.v)*100)+"%,0)";
  scene.style.transform="translate3d(0,"+((1-scn.v)*100)+"%,0)";
  combos.style.opacity=rows.v;
}

/* ---------- layout (two units, recomputed on resize) ---------- */
function sv(el,k,v){el.style.setProperty(k,typeof v==="number"?v+"px":v)}
var chipEls=[].slice.call(D.querySelectorAll(".chip"));
function layout(){
  vw=innerWidth;vh=stage.clientHeight||innerHeight;
  c=Math.min(vw/1440,vh/900);ul=(vw-1440*c)/2;ut=(vh-900*c)/2;
  port=vw/vh<.9;stage.classList.toggle("portrait",port);
  var nb=nav.getBoundingClientRect().bottom;
  var chip,cn,cs,P=[],dy=0;
  K3={x:vw/2,y:ut+820*c,w:300*c};
  if(!port){
    chip=Math.max(44,116*c);cn=Math.max(12,21*c);cs=Math.max(11,17.5*c);
    var kx=Math.max(c,.96*vw/1440),pts=[[230,421],[454,268],[720,196],[988,278],[1212,439]];
    var gh=Math.max(30,64*c),gy=Math.max(nb+12,ut+96*c);
    dy=Math.max(70*c,gy+1.1*gh+10-(ut+196*c-chip/2));
    pts.forEach(function(p){P.push([vw/2+(p[0]-720)*kx,ut+p[1]*c+dy])});
    var w0=Math.min(.608*vh,.98*vw);
    K0={x:vw/2,y:.32*vh+R*w0,w:w0};
    K1={x:vw/2,y:ut+1012*c+dy,w:466*c};
    K2={x:ul+390*c,y:ut+930*c,w:520*c};
    sv(stage,"--gh",gh);sv(stage,"--gy",gy);
    var pt=Math.max(ut+112*c,nb+14);
    sv(stage,"--pl",ul+760*c);sv(stage,"--pt",pt);sv(stage,"--pw",560*c);
    sv(stage,"--ph",Math.max(26,50*c));sv(stage,"--ph2",Math.max(14,22*c));sv(stage,"--pj",Math.max(11,13*c));
    sv(stage,"--pn",Math.max(15,22*c));sv(stage,"--pd",Math.max(11,13.5*c));sv(stage,"--pp",Math.max(14,21*c));
    sv(stage,"--pr",Math.max(5,7.5*c));sv(stage,"--pgap",Math.max(10,16*c));
    sv(stage,"--vks",Math.max(30,54*c));sv(stage,"--vkr",Math.max(14,ul+26*c));
    sv(stage,"--ct",ut+210*c);sv(stage,"--th",Math.max(34,104*c));sv(stage,"--tb",Math.max(18,34*c));sv(stage,"--cf",Math.max(11,13*c));
  }else{
    chip=Math.min(Math.max(58,.17*vw),96);cn=Math.min(Math.max(12,.034*vw),17);cs=Math.min(Math.max(11,.029*vw),15);
    var gh2=Math.min(Math.max(26,.075*vw),48),gy2=nb+12;
    var c1=gy2+gh2*1.1+16+chip/2,c2=c1+.35*chip,r2=c1+1.55*chip+Math.max(46,.05*vh);
    P=[[.25*vw,r2],[.20*vw,c2],[.5*vw,c1],[.8*vw,c2],[.75*vw,r2]];
    var w0p=Math.min(.608*vh,1.0*vw);
    K0={x:vw/2,y:.27*vh+R*w0p,w:w0p};
    var lb=r2+.5*chip+.2*chip+cn*1.2+cs*1.3*2,w1=Math.min(.86*vw,.46*vh);
    K1={x:vw/2,y:Math.max(vh+.16*w1*R,lb+10+w1*R),w:w1};
    sv(stage,"--gh",gh2);sv(stage,"--gy",gy2);
    var l=Math.max(18,.06*vw);
    sv(stage,"--pl",l);sv(stage,"--pt",Math.max(nb+14,.07*vh));sv(stage,"--pw",vw-2*l);
    sv(stage,"--ph",Math.min(Math.max(22,.07*vw),40));sv(stage,"--ph2",Math.min(Math.max(14,.04*vw),22));sv(stage,"--pj",11);
    sv(stage,"--pn",Math.min(Math.max(14,.042*vw),20));sv(stage,"--pd",12);sv(stage,"--pp",Math.min(Math.max(13,.04*vw),19));
    sv(stage,"--pr",Math.min(Math.max(6,.011*vh),12));sv(stage,"--pgap",12);
    sv(stage,"--ct",Math.max(nb+30,.13*vh));sv(stage,"--th",Math.min(Math.max(28,.095*vw),60));sv(stage,"--tb",20);sv(stage,"--cf",12);
    var bot=combos.offsetTop+combos.offsetHeight,av=vh-bot-6,w2=Math.max(90,Math.min(.6*vw,av/(.95*R)));
    K2={x:vw/2,y:vh+.05*R*w2,w:w2};
  }
  sv(stage,"--chip",chip);sv(stage,"--cn",cn);sv(stage,"--cs",cs);
  chipEls.forEach(function(el,i){el.style.left=P[i][0]+"px";el.style.top=P[i][1]+"px"});
  W=Math.max(K0.w,K1.w,K2.w,K3.w);jar.style.width=W+"px";
}
function target(n){
  var k=[K0,K1,K2,K3][n];
  return{x:k.x,y:k.y,w:k.w,hero:n===0?1:0,pan:n>=2?1:0,rows:n===2?1:0,scn:n===3?1:0};
}
function snap(){
  var t=target(state);
  jx.v=jx.to=t.x;jy.v=jy.to=t.y;jw.v=jw.to=t.w;hero.v=hero.to=t.hero;pan.v=pan.to=t.pan;rows.v=rows.to=t.rows;scn.v=scn.to=t.scn;
  chans.forEach(function(ch){ch.on=false});render();
}

/* ---------- scene transitions ---------- */
var state=0,timers=[];
function later(fn,ms){timers.push(setTimeout(fn,ms))}
function go(n,instant){
  n=Math.max(0,Math.min(3,n));
  var prev=state;state=n;
  timers.forEach(clearTimeout);timers=[];
  var t=target(n);
  if(instant||reduce){
    snap();
    L1.classList.toggle("on",n>=1);panel.classList.toggle("on",n>=2);scene.classList.toggle("on",n===3);
    return;
  }
  if(n===3&&prev===2){
    tw(jx,t.x,700,EJ);tw(jy,t.y,1600,EY);tw(jw,t.w,1600,EJ);
  }else{
    tw(jx,t.x,1150,EJ);tw(jy,t.y,1150,EJ);tw(jw,t.w,1150,EJ);
  }
  tw(hero,t.hero,700,EP);
  tw(pan,t.pan,650,EP);
  if(n===2)tw(rows,1,500,EF);else tw(rows,0,n===3?400:300,EF);
  if(n===3)tw(scn,1,650,EP,350);else tw(scn,0,650,EP);
  // class timings
  if(n===0){L1.classList.remove("on");panel.classList.remove("on");scene.classList.remove("on")}
  if(n===1){panel.classList.remove("on");scene.classList.remove("on");later(function(){L1.classList.add("on")},prev<1?1000:600)}
  if(n===2){scene.classList.remove("on");later(function(){panel.classList.add("on")},prev===3?350:550)}
  if(n===3){later(function(){scene.classList.add("on")},1350)}
}

/* ---------- free / locked mode ---------- */
var locked=true,lockUntil=0;
function setNavBg(){nav.classList.toggle("sc",!locked&&scrollY>40)}
function release(){
  if(!locked)return;locked=false;html.classList.remove("lock");
  setNavBg();scrollTo({top:vh,behavior:reduce?"auto":"smooth"});
}
function relock(){
  if(locked)return;scrollTo(0,0);locked=true;html.classList.add("lock");setNavBg();lockUntil=performance.now()+700;
}
function toScene(n){
  if(!locked){scrollTo(0,0);locked=true;html.classList.add("lock");setNavBg()}
  go(n);lockUntil=performance.now()+1000;
}
function toSection(sel){
  var el=D.querySelector(sel);if(!el)return;
  if(locked){locked=false;html.classList.remove("lock")}
  setNavBg();el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
}
function step(dir){
  if(state===3&&dir>0){release();return}
  go(state+dir);
}

/* ---------- input: one gesture = one step ---------- */
var lastT=0,lastD=0,acc=0,needFresh=false;
addEventListener("wheel",function(e){
  var now=performance.now(),d=e.deltaY;
  var fresh=now-lastT>160||Math.abs(d)>1.6*Math.abs(lastD)+4;
  lastT=now;lastD=d;
  if(!locked){
    if(scrollY<=0&&d<0&&fresh){e.preventDefault();relock()}
    return;
  }
  e.preventDefault();
  if(fresh){acc=0;needFresh=false}
  if(now<lockUntil||needFresh)return;
  acc+=d;
  if(Math.abs(acc)>24){var dir=acc>0?1:-1;acc=0;needFresh=true;lockUntil=now+1000;step(dir)}
},{passive:false});

var ty=0,ts=0;
addEventListener("touchstart",function(e){ty=e.touches[0].clientY;ts=scrollY},{passive:true});
addEventListener("touchmove",function(e){if(locked)e.preventDefault()},{passive:false});
addEventListener("touchend",function(e){
  var dy=ty-e.changedTouches[0].clientY,now=performance.now();
  if(Math.abs(dy)<40)return;
  if(locked){if(now<lockUntil)return;lockUntil=now+1000;step(dy>0?1:-1)}
  else if(ts<=0&&scrollY<=0&&dy<0)relock();
},{passive:true});

addEventListener("keydown",function(e){
  var t=e.target&&e.target.tagName;if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(t||""))return;
  var k=e.key,now=performance.now();
  if(locked){
    var f=k==="ArrowDown"||k==="PageDown"||k===" ",b=k==="ArrowUp"||k==="PageUp";
    if(f||b){e.preventDefault();if(now<lockUntil)return;lockUntil=now+1000;step(f?1:-1)}
    else if(k==="Home"){e.preventDefault();go(0)}
    else if(k==="End"){e.preventDefault();go(3)}
  }else if((k==="ArrowUp"||k==="PageUp")&&scrollY<=0){e.preventDefault();relock()}
});
addEventListener("scroll",setNavBg,{passive:true});

var bg=D.querySelector(".burger");
if(bg)bg.addEventListener("click",function(){var o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)});
D.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("[data-go],[data-to]");if(!a)return;
  e.preventDefault();nav.classList.remove("open");if(bg)bg.setAttribute("aria-expanded","false");
  if(a.hasAttribute("data-go"))toScene(+a.getAttribute("data-go"));else toSection(a.getAttribute("data-to"));
});

/* ---------- resize + intro ---------- */
var rz=0;
addEventListener("resize",function(){cancelAnimationFrame(rz);rz=requestAnimationFrame(function(){layout();snap()})});
layout();snap();

var started=false;
function start(){
  if(started)return;started=true;
  html.classList.remove("intro");
  if(!reduce){intro.v=1;tw(intro,0,1600,EI);}else{intro.v=0;render()}
}
var img=$("jimg"),ready=[];
ready.push(D.fonts&&D.fonts.ready?D.fonts.ready:Promise.resolve());
ready.push(img.decode?img.decode().catch(function(){}):Promise.resolve());
Promise.all(ready).then(function(){layout();snap();if(!reduce){intro.v=1;render()}start()});
setTimeout(start,3500);

window.koya={go:function(n,i){go(n,i)},release:release,state:function(){return state}};
})();

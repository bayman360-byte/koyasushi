(function(){
var nav=document.getElementById("nav");
function sc(){nav.classList.toggle("sc",window.scrollY>40)}
sc();addEventListener("scroll",sc,{passive:true});
// salmon-roe (ikura) pearls on top of the sushi
var g=document.getElementById("roe"),NS="http://www.w3.org/2000/svg",r=function(a,b){return a+Math.random()*(b-a)};
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(var i=0;i<54;i++){var a=rnd()*6.283,d=Math.sqrt(rnd()),x=300+Math.cos(a)*d*78,y=352+Math.sin(a)*d*22-Math.max(0,(1-d*d))*26,s=10+rnd()*5;
var c=document.createElementNS(NS,"circle");c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",s);c.setAttribute("fill","url(#ik)");g.appendChild(c);
var hl=document.createElementNS(NS,"circle");hl.setAttribute("cx",x-s*.3);hl.setAttribute("cy",y-s*.35);hl.setAttribute("r",s*.22);hl.setAttribute("fill","#fff");hl.setAttribute("opacity",".75");g.appendChild(hl)}
// optional real photo: drop assets/hero.jpg and it replaces the illustration
var im=new Image();im.onload=function(){var p=document.getElementById("photo");p.style.backgroundImage="url(assets/hero.jpg)";p.classList.add("on")};im.src="assets/hero.jpg";
})();

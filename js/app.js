var CATS=["Sushi Rolls","Signature Rolls","Sushi Combos","Japanese Starters","Asian Noodles","Pasta","Pizza","Risotto","Sandwiches","Drinks & Desserts"];
var SEED=[
["Sushi Rolls","California Roll","Crab, avocado, cucumber, sesame.",220,"🍣",""],
["Sushi Rolls","Spicy Salmon Roll","Fresh salmon with spicy mayo.",260,"🍣","Spicy"],
["Signature Rolls","KOYA Dragon Roll","Shrimp tempura topped with avocado and eel sauce.",340,"🐉",""],
["Signature Rolls","Red Fire Roll","Tuna, chili crunch, red tobiko.",360,"🔥","Spicy"],
["Sushi Combos","Bush Pop Sushi","8 pieces of two different rolls in Koya’s push-pop tube.",240,"🍣",""],
["Sushi Combos","Combo 12","4 Philadelphia, 4 California, 4 fried hosomaki.",370,"🍱",""],
["Sushi Combos","Combo 20","4 Volcano, 4 Creamy Lava, 4 Crispy Shrimp, 4 Crab Crunchy, 4 Pinky G.",600,"🍱",""],
["Sushi Combos","Combo 30","Spicy lemon, hoso tempura, Pinky G, California, crunchy shrimp, dynamite salmon, crab & salmon nigiri.",840,"🍱",""],
["Sushi Combos","Combo 40","Hot lemon, salmon hoso, hot mono, Philadelphia, fried hoso, crunchy salmon, creamy lava & more.",1100,"🍱",""],
["Sushi Combos","Combo 50","Chef’s selection of 50 pieces: special rolls, hoso & nigiri.",1300,"🍱",""],
["Sushi Combos","Combo 70","Chef’s selection of 70 pieces: special rolls, hoso & nigiri.",1850,"🍱",""],
["Sushi Combos","Combo 100","Chef’s selection of 100 pieces: special rolls, hoso & nigiri.",2500,"🍱",""],
["Sushi Combos","Kids Combo","Kid-friendly mini rolls & crispy pieces.",300,"🍱",""],
["Japanese Starters","Edamame","Steamed, sea salt.",110,"🫛","Vegan"],
["Japanese Starters","Chicken Gyoza","Pan-fried dumplings, ponzu dip.",150,"🥟",""],
["Asian Noodles","Chicken Yakisoba","Wok noodles, vegetables, soy glaze.",210,"🍜",""],
["Asian Noodles","Veggie Pad Thai","Rice noodles, peanuts, lime.",190,"🍜","Veg"],
["Pasta","Creamy Mushroom Pasta","Parmesan cream, herbs.",200,"🍝","Veg"],
["Pizza","Teriyaki Chicken Pizza","Mozzarella, teriyaki, scallion.",240,"🍕",""],
["Risotto","Seafood Risotto","Shrimp, calamari, saffron.",290,"🍚",""],
["Sandwiches","Crispy Chicken Katsu Sando","Shokupan bread, katsu sauce.",170,"🥪",""],
["Drinks & Desserts","Matcha Latte","Ceremonial matcha, milk.",90,"🍵","Veg"],
["Drinks & Desserts","Mochi Trio","Assorted ice-cream mochi.",120,"🍡","Veg"]];
var BR=[
{n:"Obour – C3 Mall",a:"C3 Mall, Obour City",k:"obour",ph:"+20 11 14299931",ll:"30.2312677,31.4559514",g:"https://maps.google.com/?cid=8762671649583059322",o:"https://orderyalla.com/koya/home"},
{n:"Fifth Settlement – New Cairo",a:"Ze1 Mall, New Cairo",k:"newcairo",ph:"+20 11 33606097",ll:"30.0414451,31.4676909",g:"https://maps.google.com/?cid=17863179476385515044"},
{n:"Heliopolis – Almaza",a:"Omar Ibn El-Khattab, Almaza, Heliopolis",k:"almaza",ph:"+20 11 33606096",ll:"30.0869949,31.3467799",g:"https://maps.google.com/?cid=2765668632669644959",o:"https://koya.foodics.online/"}];
var IC={
maki:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="30" ry="6" fill="#000" opacity=".35"/><circle cx="50" cy="48" r="34" fill="#f5f2ee"/><circle cx="50" cy="48" r="27" fill="#111"/><circle cx="50" cy="48" r="21" fill="#f5f2ee"/><circle cx="50" cy="48" r="11" fill="#d71920"/><circle cx="47" cy="45" r="3" fill="#ff7a7d"/></svg>',
nig:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="82" rx="34" ry="6" fill="#000" opacity=".35"/><rect x="18" y="52" width="64" height="24" rx="12" fill="#f5f2ee"/><path d="M12 54 Q50 24 88 54 Q50 66 12 54Z" fill="#d71920"/><path d="M30 50 Q50 38 70 50" stroke="#ff7a7d" stroke-width="3" fill="none"/></svg>',
bowl:'<svg viewBox="0 0 100 100"><path d="M40 12 L58 40M52 8 L66 40" stroke="#d71920" stroke-width="4" stroke-linecap="round"/><path d="M14 46 H86 Q84 82 50 84 Q16 82 14 46Z" fill="#d71920"/><path d="M22 46 Q32 36 42 46 Q52 36 62 46 Q72 36 80 46" stroke="#f5f2ee" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="34" y="84" width="32" height="5" rx="2" fill="#f5f2ee"/></svg>',
pizza:'<svg viewBox="0 0 100 100"><path d="M50 90 L12 22 Q50 6 88 22Z" fill="#f5f2ee"/><path d="M12 22 Q50 6 88 22" stroke="#d71920" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="42" cy="38" r="6" fill="#d71920"/><circle cx="60" cy="46" r="5" fill="#d71920"/><circle cx="50" cy="62" r="4.5" fill="#d71920"/></svg>',
sand:'<svg viewBox="0 0 100 100"><rect x="16" y="26" width="68" height="16" rx="8" fill="#f5f2ee"/><rect x="14" y="44" width="72" height="10" rx="5" fill="#d71920"/><rect x="16" y="56" width="68" height="14" rx="7" fill="#111" stroke="#f5f2ee" stroke-width="3"/><rect x="16" y="72" width="68" height="14" rx="7" fill="#f5f2ee"/></svg>',
cup:'<svg viewBox="0 0 100 100"><path d="M24 34 H70 L64 84 H30Z" fill="#f5f2ee"/><path d="M27 46 H67 L64 84 H30Z" fill="#d71920"/><rect x="20" y="28" width="54" height="8" rx="3" fill="#f5f2ee"/><path d="M58 30 L70 8" stroke="#d71920" stroke-width="5" stroke-linecap="round"/></svg>'};
var CI={"Sushi Rolls":"maki","Signature Rolls":"maki","Sushi Combos":"nig","Japanese Starters":"nig","Asian Noodles":"bowl","Pasta":"bowl","Pizza":"pizza","Risotto":"bowl","Sandwiches":"sand","Drinks & Desserts":"cup"};
var S={items:[],wa:"201000000000"},cart={},cat=CATS[0];
try{var sv=JSON.parse(localStorage.getItem("koya2")||"null");if(sv&&sv.items)S=sv}catch(e){}
if(!S.items.length)S.items=SEED.map(function(x,i){return{id:i,c:x[0],n:x[1],d:x[2],p:x[3],e:x[4],t:x[5],on:1}});
function save(){try{localStorage.setItem("koya2",JSON.stringify(S))}catch(e){}}
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function card(it){var d=el("div","card"),p=el("div","ph"),b=el("div","in"),h=el("h3","",it.n);
if(it.t)h.appendChild(el("span","tag",it.t));
var pr=el("div","pr"),q=el("div","q"),m=el("button","","−"),n=el("span","",cart[it.id]||0),a=el("button","","+");
m.onclick=function(){add(it.id,-1)};a.onclick=function(){add(it.id,1)};q.append(m,n,a);
p.innerHTML=IC[CI[it.c]||"maki"];pr.append(el("b","",it.p+" EGP"),q);b.append(h,el("p","",it.d),pr);d.append(p,b);return d}
function add(id,v){cart[id]=Math.max(0,(cart[id]||0)+v);drawMenu();drawCart()}
function drawMenu(){var t=$("tabs");t.textContent="";CATS.forEach(function(c){var b=el("button","tab"+(c==cat?" on":""),c);b.onclick=function(){cat=c;drawMenu()};t.appendChild(b)});
var g=$("items");g.textContent="";S.items.filter(function(i){return i.on&&i.c==cat}).forEach(function(i){g.appendChild(card(i))});
var f=$("feat");if(f){f.textContent="";S.items.filter(function(i){return i.on}).slice(2,5).forEach(function(i){f.appendChild(card(i))})}}
function lines(){return S.items.filter(function(i){return cart[i.id]>0})}
function total(){return lines().reduce(function(s,i){return s+i.p*cart[i.id]},0)}
function drawCart(){var u=$("cl");u.textContent="";var L=lines();if(!L.length)u.appendChild(el("li","","Your cart is empty."));
L.forEach(function(i){var li=el("li");li.append(el("span","",cart[i.id]+" × "+i.n),el("span","",i.p*cart[i.id]+" EGP"));u.appendChild(li)});
$("tot").textContent=total()+" EGP";links()}
function wa(t){return "https://wa.me/"+S.wa+"?text="+encodeURIComponent(t)}
function links(){var L=lines().map(function(i){return "• "+cart[i.id]+" × "+i.n}).join("\n");
$("owa").href=wa("KOYA SUSHI order\nBranch: "+$("ob").value+"\nType: "+$("om").value+"\n"+L+"\nTotal: "+total()+" EGP\nName: "+$("on").value+"\nPhone: "+$("op").value+"\nAddress: "+$("oa").value);
$("rwa").href=wa("Reservation request\nBranch: "+$("rb").value+"\nDate: "+$("rd").value+"\nTime: "+$("rt").value+"\nGuests: "+$("rg").value+"\nName: "+$("rn").value);
$("cwa").href=$("fwa").href=wa("Hello KOYA SUSHI!")}
function drawBr(){var b=$("br");b.textContent="";["ob","rb"].forEach(function(i){$(i).textContent=""});
BR.forEach(function(x){var c=el("div","card br"),ph=el("div","bph"),i=el("div","in");
var im=new Image();im.alt="KOYA SUSHI "+x.n;im.loading="lazy";im.onload=function(){ph.textContent="";ph.appendChild(im)};im.src="assets/branches/"+x.k+".jpg";
ph.innerHTML='<span>KOYA</span><small>'+x.n+'</small>';
var mp=el("iframe","map");mp.loading="lazy";mp.title="Map – "+x.n;mp.referrerPolicy="no-referrer-when-downgrade";mp.src="https://www.google.com/maps?q="+x.ll+"&z=16&output=embed";
var m=el("a","btn o","Directions");m.href=x.g;m.target="_blank";m.rel="noopener";
var t=el("a","btn o","Call");t.href="tel:"+x.ph.replace(/\s/g,"");var r=el("div","row2");r.append(m,t);
if(x.o){var o=el("a","btn","Order online");o.href=x.o;o.target="_blank";o.rel="noopener";r.appendChild(o)}
i.append(el("h3","",x.n),el("p","",x.a),el("p","",x.ph+" · Daily 10 AM – 2 AM"),r);c.append(ph,mp,i);b.appendChild(c);
["ob","rb"].forEach(function(s){$(s).appendChild(el("option","",x.n))})})}
function drawAdm(){var r=$("ar");r.textContent="";S.items.forEach(function(it){var d=el("div","r"),p=el("input"),k=el("input");
p.type="number";p.value=it.p;p.onchange=function(){it.p=+p.value||0;save();drawMenu();drawCart()};
k.type="checkbox";k.checked=!!it.on;k.style.width="auto";k.onchange=function(){it.on=k.checked?1:0;save();drawMenu()};
d.append(el("span","",it.n),p,k);r.appendChild(d)});
$("nc").textContent="";CATS.forEach(function(c){$("nc").appendChild(el("option","",c))});$("aw").value=S.wa}
$("na").onclick=function(){var n=$("nn").value.trim();if(!n)return;S.items.push({id:Date.now(),c:$("nc").value,n:n,d:"New dish",p:+$("np").value||0,e:"🍣",t:"",on:1});save();drawAdm();drawMenu();$("nn").value=""};
$("aw").onchange=function(){S.wa=$("aw").value.replace(/\D/g,"")||S.wa;save();links()};
$("reset").onclick=function(){try{localStorage.removeItem("koya2")}catch(e){}location.reload()};
["ob","om","on","op","oa","rb","rd","rt","rg","rn"].forEach(function(i){$(i).oninput=links;$(i).onchange=links});
function hash(){$("adm").classList.toggle("on",location.hash=="#admin")}
window.onhashchange=hash;
drawBr();drawMenu();drawCart();drawAdm();hash();

(function(){if(matchMedia("(prefers-reduced-motion:reduce)").matches||!window.IntersectionObserver)return;
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in-v");io.unobserve(x.target)}})},{threshold:.2});
document.querySelectorAll("section h2,.wave,.offer,.br").forEach(function(n){n.classList.add("rv");io.observe(n)})})();

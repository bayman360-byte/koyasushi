var CATS=["Sushi Rolls","Signature Rolls","Sushi Combos","Japanese Starters","Asian Noodles","Pasta","Pizza","Risotto","Sandwiches","Drinks & Desserts"];
var SEED=[
["Sushi Rolls","California Roll","Crab, avocado, cucumber, sesame.",220,"🍣",""],
["Sushi Rolls","Spicy Salmon Roll","Fresh salmon with spicy mayo.",260,"🍣","Spicy"],
["Signature Rolls","KOYA Dragon Roll","Shrimp tempura topped with avocado and eel sauce.",340,"🐉",""],
["Signature Rolls","Red Fire Roll","Tuna, chili crunch, red tobiko.",360,"🔥","Spicy"],
["Sushi Combos","Combo for Two","24 pieces, chef’s selection.",780,"🍱",""],
["Sushi Combos","Sashimi Platter","Salmon, tuna and white fish.",690,"🍱",""],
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
var BR=[{n:"Obour – C3 Mall",a:"C3 Mall, Obour City",q:"C3 Mall Obour"},{n:"Fifth Settlement – New Cairo",a:"Fifth Settlement, New Cairo",q:"Fifth Settlement New Cairo"},{n:"Heliopolis – Almaza",a:"Almaza, Heliopolis, Cairo",q:"Almaza Heliopolis Cairo"}];
var S={items:[],wa:"201000000000"},cart={},cat=CATS[0];
try{var sv=JSON.parse(localStorage.getItem("koya")||"null");if(sv&&sv.items)S=sv}catch(e){}
if(!S.items.length)S.items=SEED.map(function(x,i){return{id:i,c:x[0],n:x[1],d:x[2],p:x[3],e:x[4],t:x[5],on:1}});
function save(){try{localStorage.setItem("koya",JSON.stringify(S))}catch(e){}}
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function card(it){var d=el("div","card"),p=el("div","ph",it.e),b=el("div","in"),h=el("h3","",it.n);
if(it.t)h.appendChild(el("span","tag",it.t));
var pr=el("div","pr"),q=el("div","q"),m=el("button","","−"),n=el("span","",cart[it.id]||0),a=el("button","","+");
m.onclick=function(){add(it.id,-1)};a.onclick=function(){add(it.id,1)};q.append(m,n,a);
pr.append(el("b","",it.p+" EGP"),q);b.append(h,el("p","",it.d),pr);d.append(p,b);return d}
function add(id,v){cart[id]=Math.max(0,(cart[id]||0)+v);drawMenu();drawCart()}
function drawMenu(){var t=$("tabs");t.textContent="";CATS.forEach(function(c){var b=el("button","tab"+(c==cat?" on":""),c);b.onclick=function(){cat=c;drawMenu()};t.appendChild(b)});
var g=$("items");g.textContent="";S.items.filter(function(i){return i.on&&i.c==cat}).forEach(function(i){g.appendChild(card(i))});
var f=$("feat");f.textContent="";S.items.filter(function(i){return i.on}).slice(2,5).forEach(function(i){f.appendChild(card(i))})}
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
BR.forEach(function(x){var c=el("div","card"),i=el("div","in");
var m=el("a","btn o","Directions");m.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("KOYA SUSHI "+x.q);m.target="_blank";m.rel="noopener";
i.append(el("h3","",x.n),el("p","",x.a),el("p","","Phone: add in admin · Hours: 12 PM – 12 AM"),m);c.appendChild(i);b.appendChild(c);
["ob","rb"].forEach(function(s){var o=el("option","",x.n);$(s).appendChild(o)})})}
function drawAdm(){var r=$("ar");r.textContent="";S.items.forEach(function(it){var d=el("div","r"),p=el("input"),k=el("input");
p.type="number";p.value=it.p;p.onchange=function(){it.p=+p.value||0;save();drawMenu();drawCart()};
k.type="checkbox";k.checked=!!it.on;k.style.width="auto";k.onchange=function(){it.on=k.checked?1:0;save();drawMenu()};
d.append(el("span","",it.n),p,k);r.appendChild(d)});
$("nc").textContent="";CATS.forEach(function(c){$("nc").appendChild(el("option","",c))});$("aw").value=S.wa}
$("na").onclick=function(){var n=$("nn").value.trim();if(!n)return;S.items.push({id:Date.now(),c:$("nc").value,n:n,d:"New dish",p:+$("np").value||0,e:"🍣",t:"",on:1});save();drawAdm();drawMenu();$("nn").value=""};
$("aw").onchange=function(){S.wa=$("aw").value.replace(/\D/g,"")||S.wa;save();links()};
$("reset").onclick=function(){try{localStorage.removeItem("koya")}catch(e){}location.reload()};
["ob","om","on","op","oa","rb","rd","rt","rg","rn"].forEach(function(i){$(i).oninput=links;$(i).onchange=links});
function hash(){$("adm").classList.toggle("on",location.hash=="#admin")}
window.onhashchange=hash;
drawBr();drawMenu();drawCart();drawAdm();hash();

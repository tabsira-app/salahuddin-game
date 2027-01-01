let game = {
 gold: 500,
 food: 200,
 wood: 150,
 stone: 100,
 population: 20,
 soldiers: 0,
 day: 1,
 buildings: []
};

let selected = null;

const costs = {
 house: {gold:30},
 farm: {gold:40},
 woodcutter: {gold:35},
 quarry: {gold:45},
 wall: {stone:15},
 tower: {stone:50}
};

const icons = {
 house:"🏠",
 farm:"🌾",
 woodcutter:"🪓",
 quarry:"⛏",
 wall:"🧱",
 tower:"🗼"
};

const map = document.getElementById("map");

for(let i=0;i<100;i++){
 let tile=document.createElement("div");
 tile.className="tile";
 tile.onclick=()=>build(i);
 map.appendChild(tile);
}

function update(){
 for(let key of [
 "gold","food","wood","stone","population"
 ]){
 document.getElementById(key).textContent=game[key];
 }

 document.getElementById("day").textContent=
 "اليوم "+game.day;

 document.getElementById("army").textContent=
 "عدد الجنود: "+game.soldiers;

 document.querySelectorAll(".tile").forEach((tile,i)=>{
 let building=game.buildings.find(b=>b.position===i);
 tile.textContent=building?icons[building.type]:"";
 });
}

function message(text){
 document.getElementById("message").textContent=text;
}

function choose(type){
 selected=type;
 message("تم اختيار المبنى. اضغط على مربع فارغ في الخريطة.");
}

function build(position){
 if(!selected){
 message("اختر مبنى أولاً.");
 return;
 }

 if(game.buildings.some(b=>b.position===position)){
 message("المكان مشغول.");
 return;
 }

 let cost=costs[selected];

 for(let resource in cost){
 if(game[resource]<cost[resource]){
 message("الموارد غير كافية!");
 return;
 }
 }

 for(let resource in cost){
 game[resource]-=cost[resource];
 }

 game.buildings.push({
 position:position,
 type:selected
 });

 if(selected==="house"){
 game.population+=5;
 }

 message("تم بناء "+selected+" بنجاح!");

 selected=null;
 update();
}

function recruit(){
 if(game.gold<25 || game.food<10){
 message("تحتاج إلى ذهب وطعام.");
 return;
 }

 game.gold-=25;
 game.food-=10;
 game.soldiers++;

 message("تم تدريب جندي جديد!");
 update();
}

function attack(){
 if(game.soldiers===0){
 message("لا يوجد جنود في جيشك!");
 return;
 }

 let success=Math.random()>0.4;

 if(success){
 game.gold+=50;
 game.soldiers=Math.max(0,game.soldiers-1);
 message("انتصرت في المهمة وحصلت على 50 ذهباً!");
 }else{
 game.soldiers=Math.max(0,game.soldiers-2);
 message("خسرت بعض الجنود في المهمة.");
 }

 update();
}

function nextDay(){
 game.day++;

 let farms=game.buildings.filter(b=>b.type==="farm").length;
 let woods=game.buildings.filter(b=>b.type==="woodcutter").length;
 let quarries=game.buildings.filter(b=>b.type==="quarry").length;

 game.food+=farms*15;
 game.wood+=woods*10;
 game.stone+=quarries*8;

 game.gold+=10;

 game.food=Math.max(0,game.food-Math.ceil(game.population/2));

 message("بدأ يوم جديد وتم إنتاج الموارد.");

 update();
}

function saveGame(){
 localStorage.setItem("saladinSave",JSON.stringify(game));
 message("تم حفظ اللعبة!");
}

function loadGame(){
 let data=localStorage.getItem("saladinSave");

 if(!data){
 message("لا توجد لعبة محفوظة.");
 return;
 }

 game=JSON.parse(data);
 update();
 message("تم تحميل اللعبة!");
}

setInterval(nextDay,45000);

update();

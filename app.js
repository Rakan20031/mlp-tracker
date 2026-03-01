const grid = document.getElementById("grid");
const stats = document.getElementById("stats");

let owned = JSON.parse(localStorage.getItem("mlp") || "{}");

function render(){

grid.innerHTML="";

let visible = DATA;

const search = document.getElementById("search").value.toLowerCase();
const filter = document.getElementById("filter").value;

visible = visible.filter(i =>
i.name.toLowerCase().includes(search)
);

if(filter !== "all"){
visible = visible.filter(i => i.category === filter);
}

visible.forEach(item=>{

const card = document.createElement("div");
card.className="card";

card.innerHTML = `
<img src="${item.img}">
<div>${item.name}</div>
<input type="checkbox" ${owned[item.name]?"checked":""}>
`;

const box = card.querySelector("input");

box.onchange = ()=>{
owned[item.name] = box.checked;
save();
update();
};

grid.appendChild(card);

});

update();

}

function save(){
localStorage.setItem("mlp", JSON.stringify(owned));
}

function update(){

const total = DATA.length;
const have = Object.values(owned).filter(Boolean).length;

stats.innerText = have + " / " + total;

}

document.getElementById("search").oninput = render;
document.getElementById("filter").onchange = render;

render();
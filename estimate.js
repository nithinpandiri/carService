let selectedItems=[];
let services=[

    {name: "AC Service",price: 1600},
    {name: "Brake Service",price: 800},
    {name: "Full Wash",price: 1000},
    {name: "Oil Change",price: 500},
    {name: "Tyre Rotation",price: 600}

];

let bodyParts=[
    {name: "Side Mirror",price: 500},
    {name: "Brake Service",price: 800},
    {name: "Tyre Rotation",price: 600},
    {name: "Full Wash",price: 1000},
    {name: "AC Service",price: 1600}
];
let currentItems=services;
let servicesBtn=document.getElementById("servicesBtn");
let partsBtn=document.getElementById("partsBtn");
let itemsContainer=document.getElementById("itemsContainer");

function displayItems(items) {

    itemsContainer.innerHTML="";

    if(items.length===0)
    {
        itemsContainer.innerHTML="<p>No matching items found</p>";
        return;
    }

    items.forEach(item => {
        const isChecked = selectedItems.includes(item.name) ? "checked" : "";
        itemsContainer.innerHTML += `
        <label class="item">
        <input type="checkbox" data-name="${item.name}" ${isChecked}>
        <span>${item.name}</span>
        <b>$${item.price}</b>
        </label>

        `;

    });
    itemsContainer.querySelectorAll("input").forEach(box =>{
        box.addEventListener("change",function(){
            const name=box.dataset.name;
            console.log("ticked:",name,"list:",selectedItems);
            if(box.checked){
                selectedItems.push(name);
            }
            else
            {
                selectedItems=selectedItems.filter(n=>n!==name);
            }
        });
    });
}


servicesBtn.addEventListener("click", function() {
    currentItems=services;
    search.value="";
    displayItems(currentItems);
});

partsBtn.addEventListener("click", function() {
    currentItems=bodyParts;
    search.value="";
    displayItems(currentItems);
});

let search=document.getElementById("search");

search.addEventListener("input", function(){
    let searchText=search.value.toLowerCase();
    let filteredItems=currentItems.filter(function(item){
        return item.name.toLowerCase().includes(searchText);
    });
    displayItems(filteredItems);
})
displayItems(services);

const carOptions=document.querySelectorAll(".car-option");
let carType="";
carOptions.forEach(function (option){
    option.addEventListener("click",function(){
        carOptions.forEach(function (o){
            o.classList.remove("selected");

        });
        option.classList.add("selected");
        carType=option.dataset.type;
    });
});
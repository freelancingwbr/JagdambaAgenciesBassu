
let products=JSON.parse(localStorage.getItem("products"))||{};

function render(){
let html="";
for(let p in products){
html+=`<div><b>${p}</b> - ₹${products[p].price} (Carton: ${products[p].carton})
<button onclick="deleteProduct('${p}')">Delete</button></div>`;
}
document.getElementById("productList").innerHTML=html;
}

function addProduct(){
let name=document.getElementById("pName").value;
let price=document.getElementById("pPrice").value;
let carton=document.getElementById("pCarton").value;
if(!name||!price||!carton){alert("Fill all fields");return;}
products[name]={price:parseFloat(price),carton:parseInt(carton)};
localStorage.setItem("products",JSON.stringify(products));
render();
}

function deleteProduct(name){
delete products[name];
localStorage.setItem("products",JSON.stringify(products));
render();
}

render();

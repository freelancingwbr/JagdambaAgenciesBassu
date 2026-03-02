
let defaultProducts={
"Simply Salted 25g":{price:4.25,carton:10},
"Shing Bhujia 25g":{price:5.25,carton:12},
"Potato Chips 25g":{price:8.25,carton:16}
};

let products=JSON.parse(localStorage.getItem("products"))||defaultProducts;

function addRow(){
let container=document.getElementById("items");
let options="";
for(let p in products){
options+=`<option value="${p}">${p}</option>`;
}
let row=document.createElement("div");
row.className="itemRow";
row.innerHTML=`
<select onchange="updateRow(this)">${options}</select>
<select onchange="updateRow(this)">
<option value="Patti">Patti</option>
<option value="Carton">Carton</option>
</select>
<input type="number" value="1" onchange="updateRow(this)">
<input type="text" readonly>
<input type="text" readonly>
<button onclick="removeRow(this)">X</button>
`;
container.appendChild(row);
updateRow(row.querySelector("select"));
}

function updateRow(el){
let row=el.closest(".itemRow");
let product=row.children[0].value;
let type=row.children[1].value;
let qty=parseInt(row.children[2].value)||0;
let price=products[product].price;
let patti= type==="Carton"? qty*products[product].carton:qty;
let total=patti*price;
row.children[3].value=price;
row.children[4].value=total.toFixed(2);
calculateGrand();
}

function calculateGrand(){
let total=0;
document.querySelectorAll(".itemRow").forEach(r=>{
total+=parseFloat(r.children[4].value)||0;
});
document.getElementById("grandTotal").innerText=total.toFixed(2);
}

function removeRow(btn){
btn.parentElement.remove();
calculateGrand();
}

function preview(){
let total=parseFloat(document.getElementById("grandTotal").innerText);
if(total<1000){alert("Minimum order ₹1000 required");return;}
let id="ORD"+Date.now();
let date=new Date().toLocaleDateString();
let text="Order ID: "+id+"\nDate: "+date+"\n\n";
document.querySelectorAll(".itemRow").forEach((r,i)=>{
text+=(i+1)+". "+r.children[0].value+
" - "+r.children[2].value+" "+r.children[1].value+
" = ₹"+r.children[4].value+"\n";
});
text+="\nGrand Total: ₹"+total;
document.getElementById("previewContent").innerText=text;
document.getElementById("previewModal").style.display="block";
localStorage.setItem("lastOrder",text);
}

function closePreview(){
document.getElementById("previewModal").style.display="none";
}

function sendWhatsApp(){
let text=document.getElementById("previewContent").innerText;
window.open("https://wa.me/?text="+encodeURIComponent(text));
}

function downloadPDF(){
const { jsPDF } = window.jspdf;
let doc=new jsPDF();
doc.text(document.getElementById("previewContent").innerText,20,20);
doc.save("Invoice.pdf");
}

function filterProducts(){
let input=document.getElementById("searchBox").value.toLowerCase();
document.querySelectorAll(".itemRow select:first-child").forEach(select=>{
for(let opt of select.options){
opt.style.display=opt.value.toLowerCase().includes(input)?"":"none";
}
});
}

addRow();

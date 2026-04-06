let products = [
  {name:"Phone", price:10000},
  {name:"Laptop", price:50000},
  {name:"Headphones", price:2000}
];

let cart = [];

function renderProducts(){
  let div = document.getElementById("products");
  products.forEach((p,i)=>{
    div.innerHTML += `
      <div class="product">
        <h4>${p.name}</h4>
        <p>${p.price}</p>
        <button onclick="add(${i})">Add</button>
      </div>
    `;
  });
}

function add(i){
  cart.push(products[i]);
  renderCart();
}

function renderCart(){
  let list = document.getElementById("cart");
  list.innerHTML = "";
  let total = 0;

  cart.forEach(item=>{
    total += item.price;
    let li = document.createElement("li");
    li.innerText = item.name + " - " + item.price;
    list.appendChild(li);
  });

  document.getElementById("total").innerText = "Total: " + total;
}

renderProducts();
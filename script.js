const products = [

{
    name:"LG Air Conditioner",
    price:599,
    image:"image/aircon.png"
},

{
    name:"Samsung Refrigerator",
    price:799,
    image:"image/refridgerator.png"
},

{
    name:"Sony Smart TV",
    price:999,
    image:"image/TV.png"
},

{
    name:"LG Washing Machine",
    price:450,
    image:"image/washingM.png"
},

{
    name:"Panasonic Microwave",
    price:120,
    image:"image/Micro.png"
},

{
    name:"Panasonic Rice Cooker",
    price:70,
    image:"image/cooker.png"
},

{
    name:"Vacuum Cleaner",
    price:150,
    image:"image/Vaccum.png"
},

{
    name:"Water Heater",
    price:220,
    image:"image/heater.png"
},

{
    name:"Smart Fan",
    price:85,
    image:"image/Fan.png"
},

{
    name:"Philips Blender",
    price:60,
    image:"image/MIxer.png"
}

];

const grid = document.getElementById("product-grid");

let cart = [];
let total = 0;

/* DISPLAY PRODUCTS */

products.forEach((product,index)=>{

    grid.innerHTML += `

    <div class="card">

        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p>$${product.price}</p>

        <div class="qty-box">

            <input
                type="number"
                min="1"
                value="1"
                id="qty-${index}"
            >

        </div>

        <button
            class="cart-btn"
            onclick="addToCart(${index})"
        >
            Add To Cart
        </button>

        <button
            class="view-btn"
            onclick="showProduct(${index})"
        >
            View Product
        </button>

    </div>

    `;

});

/* ADD TO CART */

function addToCart(index)
{
    let product = products[index];

    let qty = Number(
        document.getElementById(`qty-${index}`).value
    );

    let existing = cart.find(
        item => item.name === product.name
    );

    if(existing)
    {
        existing.qty += qty;

        existing.subtotal =
            existing.qty * product.price;
    }
    else
    {
        cart.push({

            name: product.name,
            price: product.price,
            qty: qty,
            subtotal: product.price * qty

        });
    }

    updateCart();
}

/* UPDATE CART */

function updateCart()
{
    const cartItems =
        document.getElementById("cart-items");

    cartItems.innerHTML = "";

    total = 0;

    cart.forEach(item => {

        total += item.subtotal;

        cartItems.innerHTML += `

        <p>
            ${item.name}
            x ${item.qty}
            =
            $${item.subtotal}
        </p>

        `;

    });

    if(cart.length === 0)
    {
        cartItems.innerHTML =
            "No products selected";
    }

    document.getElementById(
        "total-price"
    ).textContent = total;
}

/* PRODUCT POPUP */

function showProduct(index)
{
    let product = products[index];

    document.getElementById(
        "popup-name"
    ).textContent = product.name;

    document.getElementById(
        "popup-price"
    ).textContent = "$" + product.price;

    document.getElementById(
        "popup-img"
    ).src = product.image;

    document.getElementById(
        "popup"
    ).style.display = "flex";
}

/* CLOSE PRODUCT POPUP */

document.getElementById("close")
.onclick = function()
{
    document.getElementById(
        "popup"
    ).style.display = "none";
};

/* CHECKOUT */

document.getElementById("checkout-btn")
.onclick = function()
{
    if(cart.length === 0)
    {
        alert("Cart is empty!");
        return;
    }

    document.getElementById(
        "payment-total"
    ).textContent = total;

    document.getElementById(
        "payment-popup"
    ).style.display = "flex";
};

/* CLOSE PAYMENT POPUP */

document.getElementById("payment-close")
.onclick = function()
{
    document.getElementById(
        "payment-popup"
    ).style.display = "none";
};
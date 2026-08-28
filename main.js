let cart = [];
let total = 0;


// ADD TO CART

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    document.getElementById("cartCount").innerText = cart.length;

    updateCart();

    document.getElementById("cartModal").style.display = "flex";
}


// UPDATE CART

function updateCart(){

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>

                <strong>$${item.price}</strong>
            </div>
        `;

    });

    document.getElementById("total").innerText = total;
}


// CLOSE CART

function closeCart(){

    document.getElementById("cartModal").style.display = "none";

}


// FILTER

document.getElementById("filter").addEventListener("change", function(){

    let value = this.value;

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        if(value === "all" ||
           product.dataset.category === value){

            product.style.display = "block";

        }else{

            product.style.display = "none";

        }

    });

});


// WISHLIST

document.querySelectorAll(".wishlist").forEach(button => {

    button.addEventListener("click", function(){

        let icon = this.querySelector("i");

        icon.classList.toggle("bi-heart");
        icon.classList.toggle("bi-heart-fill");

    });

});
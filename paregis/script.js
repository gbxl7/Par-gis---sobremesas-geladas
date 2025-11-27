let cart = [];
let cartOpen = false;

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;

    const list = document.getElementById("cart-items");
    list.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.innerText = `${item.name} – R$ ${item.price}`;
        list.appendChild(li);
        total += item.price;
    });

    document.getElementById("cart-total").innerText = total.toFixed(2);

    const msg = cart.map(i => `${i.name} - R$${i.price}`).join("%0A");
    document.getElementById("checkout-btn").href =
        `https://wa.me/5500000000000?text=Pedido%20Parégis:%0A${msg}%0ATotal:%20R$${total.toFixed(2)}`;
}

function toggleCart() {
    const cartDiv = document.getElementById("cart");
    cartOpen = !cartOpen;
    cartDiv.classList.toggle("open", cartOpen);
}

function toggleUserMenu() {
    const menu = document.getElementById("user-menu");
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

function login() {
    alert("Abrir tela de Login");
    prompt("informe nome completo")
    prompt("informe email")
    prompt("informe senha")
    alert("Voce entrou!")

    // Aqui você pode abrir um modal, redirecionar para página de login, etc.
}

function logout() {
    alert("Você saiu da conta!");
    // Aqui pode limpar tokens, cookies, etc.
}

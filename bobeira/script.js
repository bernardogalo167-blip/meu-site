// ================== CARRINHO ==================
let cart = [];
let currentDiscount = 0;
let freteSelecionado = 0;

// Cupons válidos
const validCoupons = [
    { code: "BERNARDO10", discount: 10 },
    { code: "PROMO20", discount: 20 },
    { code: "BLACKFRIDAY", discount: 50 }
];

// Adicionar produto
function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    updateCartBadge();
    showAddToCartConfirmation(name);
}

// Remover produto
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    updateCartBadge();
}

// Atualizar carrinho
function updateCart() {
    const cartItemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('total');

    cartItemsEl.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} - R$ ${item.price.toFixed(2)}
            <button onclick="removeFromCart(${index})">❌</button>
        `;
        cartItemsEl.appendChild(li);
    });

    if (currentDiscount > 0) {
        total *= (1 - currentDiscount / 100);
    }

    totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Badge carrinho
function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = cart.length;
}

// Cupom
function applyCoupon() {
    const code = document.getElementById('couponCode').value.toUpperCase();
    const coupon = validCoupons.find(c => c.code === code);

    if (coupon) {
        currentDiscount = coupon.discount;
        alert(`Cupom aplicado: ${coupon.discount}%`);
    } else {
        currentDiscount = 0;
        alert("Cupom inválido");
    }
    updateCart();
}

// Abrir / fechar carrinho
function toggleCart() {
    const cartEl = document.getElementById("cart");
    cartEl.style.display = cartEl.style.display === "block" ? "none" : "block";
}

// ================== FRETE ==================
function calcularFrete() {
    const cep = document.getElementById("cep").value.replace(/\D/g, "");
    const freteResult = document.getElementById("freteResult");

    if (cep.length !== 8) {
        freteResult.innerHTML = "<p>CEP inválido</p>";
        return;
    }

    const pac = Math.floor(Math.random() * 15) + 20;
    const sedex = pac + 18;

    freteResult.innerHTML = `
        <label>
            <input type="radio" name="frete" onclick="selecionarFrete(${pac})">
            PAC - R$ ${pac},00
        </label>
        <label>
            <input type="radio" name="frete" onclick="selecionarFrete(${sedex})">
            SEDEX - R$ ${sedex},00
        </label>
    `;
}

function selecionarFrete(valor) {
    freteSelecionado = valor;
    localStorage.setItem("freteSelecionado", valor);
}

// ================== FINALIZAR ==================
function showCheckoutForm() {
    if (cart.length === 0) {
        alert("Carrinho vazio");
        return;
    }

    if (freteSelecionado === 0) {
        alert("Selecione o frete");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    if (currentDiscount > 0) {
        total *= (1 - currentDiscount / 100);
    }

    total += freteSelecionado;

    localStorage.setItem("totalCompra", total.toFixed(2));
    window.location.href = "Pagamento.html";
}

// Confirmação visual
function showAddToCartConfirmation(name) {
    if (window.Swal) {
        Swal.fire({
            icon: "success",
            title: "Adicionado",
            text: name,
            timer: 1200,
            showConfirmButton: false
        });
    }
}

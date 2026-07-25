const MENU = [
  {
    category: "Hambúrgueres Artesanais",
    items: [
      { id: 'h1', name: "X-Burger", price: 12, description: "Hambúrguer artesanal de 120g, queijo e molho da casa.", image: "assets/xburger.png", type: 'lanche' },
      { id: 'h2', name: "X-Salada", price: 15, description: "Hambúrguer artesanal de 120g , queijo, alface, tomate, milho e molho da casa.", image: "assets/xsalada.png", type: 'lanche' },
      { id: 'h3', name: "X-Egg", price: 17, description: "Hambúrguer artesanal de 120g, ovo, milho, presunto, queijo, alface, tomate e molho da casa..", image: "assets/xsalada.png", type: 'lanche' },
      { id: 'h4', name: "X-Bacon", price: 23, description: "Hambúrguer artesanal de 120g, bacon, milho, presunto, queijo, alface, tomate e molho da casa.", image: "assets/xsalada.png", type: 'lanche' },
      { id: 'h5', name: "X-Calabresa", price: 20, description: "Hambúrguer artesanal de 120g, calabresa, milho, presunto, queijo, alface, tomate e molho da casa.", image: "assets/xsalada.png", type: 'lanche' },
    ]
  },
  {
    category: "Hot Dogs",
    items: [
      { id: 'd1', name: "Hot Dog (Normal)", price: 20, description: "Pão, Duas salsichas, purê, milho, catupiry, molho da casa e batata palha.", image: "assets/hotdog_completo.png", type: 'lanche' },
      { id: 'd2', name: "Hot Dog Especial", price: 25, description: "Pão, Duas salsichas, bacon, purê, milho, catupiry, molho da casa e batata palha.", image: "assets/hotdog_completo.png", type: 'lanche' },
    ]
  },
  {
    category: "Grandes Fomes",
    items: [
      { id: 'g1', name: "X-Tudo", price: 30, description: "Hambúrguer artesanal de 120g, bacon, calabresa, salsicha, ovo, presunto, queijo, alface, tomate, molho da casa e batata palha.", image: "assets/xtudo.png", type: 'lanche' },
      { id: 'g2', name: "X-Tudo Duplo", price: 40, description: "2 Hambúrgueres artesanais de 120g, bacon, calabresa, salsicha, ovo, presunto, queijo, alface, tomate, molho da casa e batata palha.", image: "assets/xtudo.png", type: 'lanche' },
    ]
  },
  {
    category: "Trio Delícia",
    items: [
      { id: 't1', name: "Trio 01", price: 70, description: "800g de frango, 500g de calabresa acebolada e 500g de batata frita.", image: "assets/trio.png", type: 'lanche' },
      { id: 't2', name: "Trio 02", price: 70, description: "800g de frango, 500g de calabresa acebolada e 500g de polenta frita.", image: "assets/trio.png", type: 'lanche' },
      { id: 't3', name: "Quarteto Fantástico", price: 125, description: "700g de frango, 500g de batata frita, 500g calabresa acebolada e 10 unidades de anéis de cebola.", image: "assets/quarteto.png", type: 'lanche' },
    ]
  },
  {
    category: "Combos",
    items: [
      { id: 'c1', name: "Combo Família 1", price: 79.99, description: "4 x-saladas, 10 unidades de nuggets. 250g de batata frita", image: "assets/combo_familia_1.png", type: 'lanche' },
      { id: 'c2', name: "Combo Família 2", price: 99.90, description: "2 x-saladas, 2 x-bacon, 10 unidades de nuggets. 250g de batata frita", image: "assets/combo_familia_2.png", type: 'lanche' },
    ]
  },
  {
    category: "Porções",
    items: [
      { id: 'p1', name: "Calabresa com Cebola", price: 30, description: "Porção generosa de calabresa acebolada.", image: "assets/calabresa_porcao.png" },
      { id: 'p2', name: "Batata Frita", price: 22, description: "Crocantes por fora, macias por dentro.", image: "assets/fries.png" },
      { id: 'p3', name: "Polenta Frita", price: 22, description: "Receita clássica e deliciosa.", image: "assets/fries.png" },
      { id: 'p4', name: "Anéis de Cebola", price: 16.99, description: "Receita clássica e deliciosa.", image: "assets/onion_rings.png" },
      { id: 'p5', name: "Batata Frita Cheddar e Bacon", price: 30, description: "Receita clássica e deliciosa.", image: "assets/fries_cheddar_bacon.png" },
    ]
  },
  {
    category: "Sobremesa",
    items: [
      { id: 's1', name: "Brigadeiro de Colher", price: 8, description: "O doce perfeito para finalizar.", image: "assets/brigadeiro.png" },
    ]
  },
  {
    category: "Bebidas",
    items: [
      { id: 'b1', name: "Coca-Cola (2 Litros)", price: 15, description: "Gelada e refrescante.", image: "" },
      { id: 'b2', name: "Fanta Laranja (2 Litros)", price: 13, description: "Sabor laranja.", image: "" },
      { id: 'b3', name: "Tubaína", price: 8, description: "O clássico.", image: "" },
      { id: 'b4', name: "Refri Show", price: 8, description: "Variedades.", image: "" },
      { id: 'b5', name: "Coca-Cola (Lata)", price: 6, description: "350ml.", image: "" },
      { id: 'b6', name: "Refri Caçulinha", price: 3, description: "Para os pequenos.", image: "" },
    ]
  }
];

const EXTRAS = [
  { id: 'a1', name: "Hambúrguer Extra", price: 8 },
  { id: 'a2', name: "Milho", price: 3 },
  { id: 'a3', name: "Salsicha", price: 5 },
  { id: 'a4', name: "Bacon", price: 5 },
  { id: 'a5', name: "Calabresa", price: 5 },
  { id: 'a6', name: "Ovo", price: 3 },
  { id: 'a7', name: "Catupiry", price: 3 },
  { id: 'a8', name: "Batata Palha", price: 3 },
  { id: 'a9', name: "Molho de alho", price: 3 },
  { id: 'a10', name: "Molho verde", price: 3 },
];

let cart = [];
let currentConfig = null;
const WHATSAPP_NUMBER = "5545999533682";

// DOM Elements
const productsContainer = document.getElementById('products-container');
const categoryNav = document.getElementById('category-nav');
const cartBadge = document.getElementById('cart-badge');
const floatingCart = document.getElementById('floating-cart');
const floatingTotal = document.getElementById('floating-total');

const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items-list');
const modalTotal = document.getElementById('modal-total');
const paymentMethodSelect = document.getElementById('payment-method');

const customerNameInput = document.getElementById('customer-name');
const addressContainer = document.getElementById('address-container');
const customerAddressInput = document.getElementById('customer-address');
const changeContainer = document.getElementById('change-container');
const needChangeInput = document.getElementById('need-change');
const deliveryToggles = document.querySelectorAll('.toggle-btn');

let selectedDeliveryType = "Retirada";

const configModal = document.getElementById('config-modal');
const configProductName = document.getElementById('config-product-name');
const extrasList = document.getElementById('extras-list');
const observationField = document.getElementById('observation-field');
const configTotal = document.getElementById('config-total');
const confirmItemBtn = document.getElementById('confirm-item-btn');

// Initialize
function init() {
  renderCategories();
  renderProducts();
  setupEventListeners();
}

function renderCategories() {
  MENU.forEach((cat, index) => {
    const pill = document.createElement('div');
    pill.className = `category-pill ${index === 0 ? 'active' : ''}`;
    pill.textContent = cat.category;
    pill.onclick = () => {
      document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const target = document.getElementById(`cat-${index}`);
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    };
    categoryNav.appendChild(pill);
  });
}

function renderProducts() {
  MENU.forEach((cat, catIndex) => {
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = `cat-${catIndex}`;

    section.innerHTML = `
      <h2 class="category-title">${cat.category}</h2>
      <div class="products-grid">
        ${cat.items.map(item => `
          <div class="product-card" onclick="handleItemClick('${catIndex}', '${item.id}')">
            ${item.image ? `
              <div class="product-image-container">
                <img src="${item.image}" alt="${item.name}" class="product-thumb" />
              </div>
            ` : ''}
            <div class="product-info">
              <h3 class="product-title">${item.name}</h3>
              <p class="product-desc">${item.description}</p>
              <div class="product-footer">
                <span class="product-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn">
                  <ion-icon name="add-outline"></ion-icon>
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    productsContainer.appendChild(section);
  });
}

window.handleItemClick = (catIndex, itemId) => {
  const item = MENU[catIndex].items.find(i => i.id === itemId);
  if (item.type === 'lanche') {
    openConfigModal(item);
  } else {
    addToCart(item.id, item.name, item.price);
  }
};

function openConfigModal(item) {
  currentConfig = {
    baseItem: item,
    selectedExtras: [],
    observation: ""
  };

  configProductName.textContent = item.name;
  observationField.value = "";
  renderExtrasSelection();
  updateConfigTotal();

  configModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderExtrasSelection() {
  extrasList.innerHTML = EXTRAS.map(extra => {
    const isSelected = currentConfig.selectedExtras.some(e => e.id === extra.id);
    return `
      <div class="extra-item ${isSelected ? 'selected' : ''}" onclick="toggleExtra('${extra.id}')">
        <div class="extra-info">
          <h4>${extra.name}</h4>
          <p>+ R$ ${extra.price.toFixed(2).replace('.', ',')}</p>
        </div>
        <div class="extra-controls">
          <button class="qty-mini-btn ${isSelected ? 'active' : ''}">
            <ion-icon name="${isSelected ? 'checkmark-outline' : 'add-outline'}"></ion-icon>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

window.toggleExtra = (extraId) => {
  const extra = EXTRAS.find(e => e.id === extraId);
  const index = currentConfig.selectedExtras.findIndex(e => e.id === extraId);

  if (index === -1) {
    currentConfig.selectedExtras.push(extra);
  } else {
    currentConfig.selectedExtras.splice(index, 1);
  }

  renderExtrasSelection();
  updateConfigTotal();
};

function updateConfigTotal() {
  const extrasTotal = currentConfig.selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const total = currentConfig.baseItem.price + extrasTotal;
  configTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

window.addToCart = (id, name, price, extras = [], observation = "") => {
  // Simple items (no extras) are grouped. Configured items are added uniquely.
  if (extras.length === 0 && observation === "") {
    const existing = cart.find(item => item.id === id && !item.extras);
    if (existing) {
      existing.quantity++;
      updateUI();
      return;
    }
  }

  cart.push({
    id: id + Date.now(), // Unique ID for configured items
    baseId: id,
    name,
    price,
    quantity: 1,
    extras: [...extras],
    observation
  });

  updateUI();
  animateBadge();
};

function animateBadge() {
  cartBadge.style.transform = 'scale(1.3)';
  setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
}

window.removeFromCart = (uniqueId) => {
  const index = cart.findIndex(item => item.id === uniqueId);
  if (index !== -1) {
    if (cart[index].quantity > 1) {
      cart[index].quantity--;
    } else {
      cart.splice(index, 1);
    }
  }
  updateUI();
  if (cart.length === 0) closeModal();
};

function updateUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const extrasPrice = item.extras ? item.extras.reduce((s, e) => s + e.price, 0) : 0;
    return sum + ((item.price + extrasPrice) * item.quantity);
  }, 0);

  cartBadge.textContent = totalItems;

  if (totalItems > 0) {
    floatingCart.classList.remove('hidden');
    floatingTotal.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
  } else {
    floatingCart.classList.add('hidden');
  }

  renderCartItems();
  modalTotal.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
}

function renderCartItems() {
  cartItemsList.innerHTML = cart.map(item => {
    const extrasListText = item.extras && item.extras.length > 0
      ? `<p class="item-extras">+ ${item.extras.map(e => e.name).join(', ')}</p>`
      : '';
    const obsText = item.observation
      ? `<p class="item-obs">Obs: ${item.observation}</p>`
      : '';

    const itemUnitPrice = item.price + (item.extras ? item.extras.reduce((s, e) => s + e.price, 0) : 0);

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          ${extrasListText}
          ${obsText}
          <p class="item-price">R$ ${itemUnitPrice.toFixed(2).replace('.', ',')}</p>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="removeFromCart('${item.id}')"><ion-icon name="remove-outline"></ion-icon></button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="addToConfiguredCart('${item.id}')"><ion-icon name="add-outline"></ion-icon></button>
        </div>
      </div>
    `;
  }).join('');
}

window.addToConfiguredCart = (uniqueId) => {
  const item = cart.find(i => i.id === uniqueId);
  if (item) {
    item.quantity++;
    updateUI();
    animateBadge();
  }
};

function setupEventListeners() {
  document.getElementById('cart-icon-btn').onclick = openCartModal;
  document.getElementById('view-cart-btn').onclick = openCartModal;
  document.getElementById('close-modal-btn').onclick = closeModal;
  document.getElementById('close-config-btn').onclick = closeConfigModal;
  document.getElementById('send-order-btn').onclick = sendOrder;

  confirmItemBtn.onclick = () => {
    const observation = observationField.value.trim();
    addToCart(
      currentConfig.baseItem.id,
      currentConfig.baseItem.name,
      currentConfig.baseItem.price,
      currentConfig.selectedExtras,
      observation
    );
    closeConfigModal();
  };

  // Delivery Toggle logic
  deliveryToggles.forEach(btn => {
    btn.onclick = () => {
      deliveryToggles.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDeliveryType = btn.getAttribute('data-value');

      if (selectedDeliveryType === 'Delivery') {
        addressContainer.classList.remove('hidden');
      } else {
        addressContainer.classList.add('hidden');
      }
    };
  });

  // Payment Method change logic (Troco)
  paymentMethodSelect.onchange = () => {
    if (paymentMethodSelect.value === 'Dinheiro') {
      changeContainer.classList.remove('hidden');
    } else {
      changeContainer.classList.add('hidden');
    }
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeConfigModal();
    }
  });
}

function openCartModal() {
  if (cart.length === 0) return;
  cartModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeConfigModal() {
  configModal.classList.add('hidden');
  document.body.style.overflow = '';
  currentConfig = null;
}

function closeModal() {
  cartModal.classList.add('hidden');
  document.body.style.overflow = '';
}

function sendOrder() {
  const clientName = customerNameInput.value.trim();
  const paymentMethod = paymentMethodSelect.value;
  const address = customerAddressInput.value.trim();
  const change = needChangeInput.value.trim();

  // Basic Validation
  if (!clientName) {
    alert("Por favor, informe seu nome.");
    customerNameInput.focus();
    return;
  }

  if (selectedDeliveryType === 'Delivery' && !address) {
    alert("Por favor, informe o endereço para entrega.");
    customerAddressInput.focus();
    return;
  }

  const totalPrice = cart.reduce((sum, item) => {
    const extrasPrice = item.extras ? item.extras.reduce((s, e) => s + e.price, 0) : 0;
    return sum + ((item.price + extrasPrice) * item.quantity);
  }, 0);

  let message = `*🍔 NOVO PEDIDO - A&A LANCHES*\n\n`;
  message += `👤 *Nome:* ${clientName}\n`;
  message += `🛵 *Tipo:* ${selectedDeliveryType}\n`;

  if (selectedDeliveryType === 'Delivery') {
    message += `📍 *Endereço:* ${address}\n`;
    message += `⚠️ _Taxa de entrega a combinar pela região._\n`;
  }

  message += `\n----------------------------\n`;

  cart.forEach(item => {
    const extrasPrice = item.extras ? item.extras.reduce((s, e) => s + e.price, 0) : 0;
    const unitTotal = item.price + extrasPrice;

    message += `*${item.quantity}x* ${item.name}\n`;
    if (item.extras && item.extras.length > 0) {
      message += `_Adicionais: ${item.extras.map(e => e.name).join(', ')}_\n`;
    }
    if (item.observation) {
      message += `_Obs: ${item.observation}_\n`;
    }
    message += `Subtotal: R$ ${(unitTotal * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
  });

  message += `----------------------------\n`;
  message += `*Total:* R$ ${totalPrice.toFixed(2).replace('.', ',')}\n`;
  message += `*Pagamento:* ${paymentMethod}\n`;

  if (paymentMethod === 'Dinheiro' && change) {
    message += `💵 *Troco para:* ${change}\n`;
  }

  message += `\n_Enviado via Catálogo Virtual_`;

  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
}

init();

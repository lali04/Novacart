(() => {
  const STORAGE_KEY = "cart";

  /** @type {{id:string,name:string,price:number,image:string,category?:string,}[]} */
  const products = [
    {
      id: "p1",
      name: "Noise-Cancelling Headphones",
      price: 2999,
      image:
        "https://media.istockphoto.com/id/1363897157/photo/wireless-in-ear-headphones-insulated-with-black-leather-on-a-white-background.jpg?s=612x612&w=0&k=20&c=xKbI2RhOxin3w6zSPrfXS4QMJdYXn9i9PxTZkhJ0EBw=",
      category: "Audio",
    },
    {
      id: "p2",
      name: "Minimal Desk Lamp",
      price: 1499,
      image:
        "https://i.pinimg.com/736x/ae/f7/f9/aef7f9c681acb04ffa2d6bd72d80953e.jpg",
      category: "Home",
    },
    {
      id: "p3",
      name: "Premium Backpack",
      price: 2199,
      image:
        "https://nashermiles.com/cdn/shop/files/1_90f0026c-bd34-4b54-a682-31c5f28b76fa.jpg?crop=center&height=1600&v=1753254782&width=1600",
      category: "Accessories",
    },
    {
      id: "p4",
      name: "Stainless Steel Bottle",
      price: 699,
      image:
        "https://vinodcookware.com/cdn/shop/products/1m0a3042_copy.jpg?v=1746014555",
      category: "Lifestyle",
    },
    {
      id: "p5",
      name: "Smart Fitness Band",
      price: 1999,
      image:
        "https://d57avc95tvxyg.cloudfront.net/images/detailed/8529/smart_fitness_band_for_haier_e617_dd21_by_maxbhicom.jpg?t=1689318040",
      category: "Wearables",
    },
    {
      id: "p6",
      name: "Wireless Mouse",
      price: 899,
      image:
        "https://www.portronics.com/cdn/shop/files/Toad321500X1500Blue1.jpg?v=1699100039",
      category: "Tech",
    },
    {
      id: "p7",
      name: "Bluetooth Speaker",
      price: 1799,
      image:
        "https://shop.zebronics.com/cdn/shop/files/Zeb-Axon-200--pic-1.jpg?v=1734502510&width=2000",
      category: "Audio",
    },
    {
      id: "p8",
      name: "Ceramic Coffee Mug",
      price: 399,
      image:
        "https://femora.in/cdn/shop/files/FMBNNSHBLKMRL_1.jpg?v=1719041481",
      category: "Home",
    },
    {
      id: "p9",
      name: "Phone Tripod Stand",
      price: 549,
      image:
        "https://5.imimg.com/data5/SELLER/Default/2022/5/CC/XF/RJ/114542219/tripod.jpg",
      category: "Creator",
    },
    {
      id: "p10",
      name: "Classic Wrist Watch",
      price: 2599,
      image:
        "https://dailywatch.com/cdn/shop/files/Foxton_Watch_Stand_-_Charbon_Black_Euro_Oak.jpg?v=1745475401&width=2160",
      category: "Accessories",
    },
    {
      id: "p11",
      name: "Mechanical Keyboard",
      price: 3299,
      image:
        "https://media.wired.com/photos/681ac7fd9837f8e72253f356/4:3/w_640%2Cc_limit/Lofree-Flow84-Mechanical-Keyboard-Top-View-Reviewer-Photo-SOURCE-Henri-Robbins.jpg.jpg",
      category: "Tech",
    },
    {
      id: "p12",
      name: "Scented Candle Set",
      price: 799,
      image:
        "https://www.themaevastore.com/cdn/shop/files/Artboard_1_18_600x600_crop_center.jpg?v=1753257256",
      category: "Home",
    },
    {
      id: "p13",
      name: "Cotton T-Shirt (Classic Fit)",
      price: 599,
      image:
        "https://5.imimg.com/data5/PB/GN/MY-33513309/all-type-of-t-shirts-500x500.jpg",
      category: "Fashion",
    },
    {
      id: "p14",
      name: "Running Shoes (Everyday)",
      price: 2799,
      image:
        "https://rukminim2.flixcart.com/image/480/640/xif0q/shoe/z/c/b/-original-imahgctgmugfhy9a.jpeg?q=90",
      category: "Fashion",
    },
    {
      id: "p15",
      name: "Sunglasses (UV Protection)",
      price: 899,
      image:
        "https://www.dervin.in/cdn/shop/files/DRVN739a.jpg?v=1720950397",
      category: "Accessories",
    },
    {
      id: "p16",
      name: "Wireless Earbuds",
      price: 2499,
      image:
        "https://www.boat-lifestyle.com/cdn/shop/files/ACCG6DS7WDJHGWSH_0.png?v=1727669669",
      category: "Audio",
    },
    {
      id: "p17",
      name: "Laptop Sleeve (13–14 inch)",
      price: 799,
      image:
        "https://rukminim2.flixcart.com/image/480/480/xif0q/bag/a/j/g/-original-imahjxh9kz5sswdn.jpeg?q=90",
      category: "Tech",
    },
    {
      id: "p18",
      name: "Portable Power Bank (10,000 mAh)",
      price: 1199,
      image:
        "https://m.media-amazon.com/images/I/61s+OTDUsKL.jpg",
      category: "Tech",
    },
    {
      id: "p19",
      name: "Desk Organizer Set",
      price: 649,
      image:
        "https://www.blumonaco.com/cdn/shop/products/BluMonacoRoseGoldInterlockingOfficeSuppliesOrganizerforWomenDesk.jpg?v=1637806590",
      category: "Home",
    },
    {
      id: "p20",
      name: "Notebook (Hardcover)",
      price: 299,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPoFXRVJNQklwGJjZ0_V1jenQAP4b721sdQg&s",
      category: "Stationery",
    },
    {
      id: "p21",
      name: "Gel Pen Pack (Set of 10)",
      price: 249,
      image:
        "https://i.etsystatic.com/11180409/r/il/71deef/1631715647/il_570xN.1631715647_k0ma.jpg",
      category: "Stationery",
    },
    {
      id: "p22",
      name: "Yoga Mat (Non-Slip)",
      price: 999,
      image:
        "https://www.cockatooindia.com/cdn/shop/files/61z-Ks-b0GL._SL1500.jpg?v=1737374339",
      category: "Fitness",
    },
    {
      id: "p23",
      name: "Resistance Bands Set",
      price: 799,
      image:
        "https://m.media-amazon.com/images/I/614AO333IYL._AC_UF894,1000_QL80_.jpg",
      category: "Fitness",
    },
    {
      id: "p24",
      name: "Kitchen Knife Set (Stainless)",
      price: 1899,
      image:
        "https://i5.walmartimages.com/seo/Kitchen-Knife-Set-6-Pieces-German-Stainless-Steel-Small-Kitchen-Knives-Set-with-Wooden-Block-Cutlery-Block-Set_36ae3527-05d3-4605-b23a-dc26edf7dfe8.a9438ca7ca23971925e307f114961405.jpeg",
      category: "Kitchen",
    },
    {
      id: "p25",
      name: "Non-Stick Pan (28cm)",
      price: 1399,
      image:
        "https://m.media-amazon.com/images/I/71x+vTYeKlL.jpg",
      category: "Kitchen",
    },
    {
      id: "p26",
      name: "Skincare Moisturizer (Daily)",
      price: 699,
      image:
        "https://cdn.tirabeauty.com/v2/billowing-snowflake-434234/tira-p/wrkr/products/pictures/item/free/original/1107025/a5KSb2hcR-8906087779292_1.jpg",
      category: "Beauty",
    },
    {
      id: "p27",
      name: "Perfume (Fresh Citrus)",
      price: 1599,
      image:
        "https://scentkart.com/cdn/shop/files/9_14524314-e802-46c1-9899-b570b062a9fc.png?v=1725881535",
      category: "Beauty",
    },
    {
      id: "p28",
      name: "Gaming Mouse Pad (XL)",
      price: 499,
      image:
        "https://warhammer.in/wp-content/uploads/2023/08/81sFJT18LlL._SL1500_.jpg",
      category: "Tech",
    },
    {
      id: "p29",
      name: "Indoor Plant Pot (Ceramic)",
      price: 549,
      image:
        "https://www.chhajedgarden.com/cdn/shop/files/pastel-textured-ceramic-flower-pots.jpg?v=1724910773",
      category: "Home",
    },
    {
      id: "p30",
      name: "Travel Duffel Bag",
      price: 2299,
      image:
        "https://m.media-amazon.com/images/I/81LX7hIpM4L.jpg",
      category: "Accessories",
    },
    {
      id: "p31",
      name: "Laptops",
      price: 45999,
      image:
        "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
      category: "Tech",
    },
    {
      id: "p32",
      name: "Smartphones",
      price: 19999,
      image:
        "https://images.indianexpress.com/2024/08/7142Yat1NiL._SX679_.jpg",
      category: "Tech",
    }
  ];

  const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

  /** @returns {{id:string,qty:number}[]} */
  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((x) => x && typeof x.id === "string")
        .map((x) => ({ id: x.id, qty: Number.isFinite(x.qty) ? x.qty : Number(x.qty) || 0 }))
        .filter((x) => x.qty > 0);
    } catch {
      return [];
    }
  }

  

  /** @param {{id:string,qty:number}[]} cart */
  function writeCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function getCartCount() {
    return readCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function setCartCountUI() {
    const count = getCartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
    });
  }

  /** @param {string} id */
  function addToCart(id) {
    const cart = readCart();
    const existing = cart.find((x) => x.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    writeCart(cart);
    setCartCountUI();
  }

  /** @param {string} id */
  function removeFromCart(id) {
    writeCart(readCart().filter((x) => x.id !== id));
    setCartCountUI();
  }

  /** @param {string} id @param {number} delta */
  function changeQty(id, delta) {
    const cart = readCart();
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    writeCart(cart);
    setCartCountUI();
  }

  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = year));
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const links = document.querySelector("[data-nav-links]");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.addEventListener("click", (e) => {
      const target = /** @type {HTMLElement} */ (e.target);
      if (target && target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /** @param {typeof products[number]} p */
  function productCardHTML(p) {
    const safeName = escapeHtml(p.name);
    return `
      <article class="card reveal">
        <div class="card-media">
          <img src="${p.image}" alt="${safeName}" loading="lazy" />
        </div>
        <div class="card-body">
          <h3 class="card-title">${safeName}</h3>
          <div class="card-meta">
            <span class="price">${formatINR(p.price)}</span>
            <button class="btn btn-ghost" type="button" data-add-to-cart data-id="${p.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `.trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderProducts() {
    const grids = Array.from(document.querySelectorAll("[data-products]"));
    if (grids.length === 0) return;

    const searchInput = document.querySelector("[data-search]");
    const productCountPill = document.querySelector("[data-product-count]");

    let filtered = products.slice();

    const doRender = () => {
      grids.forEach((grid) => {
        const limitAttr = grid.getAttribute("data-limit");
        const limit = limitAttr ? Number(limitAttr) : undefined;
        const toShow = Number.isFinite(limit) && limit > 0 ? filtered.slice(0, limit) : filtered;
        grid.innerHTML = toShow.map(productCardHTML).join("");
      });

      if (productCountPill) {
        productCountPill.textContent = `${filtered.length} items`;
      }
    };

    doRender();

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const q = String(searchInput.value || "").trim().toLowerCase();
        filtered = q
          ? products.filter(
              (p) =>
                p.name.toLowerCase().includes(q) ||
                (p.category ? p.category.toLowerCase().includes(q) : false)
            )
          : products.slice();
        doRender();
      });
    }

    document.addEventListener("click", (e) => {
      const target = /** @type {HTMLElement} */ (e.target);
      const btn = target?.closest?.("[data-add-to-cart]");
      if (!btn) return;
      const id = btn.getAttribute("data-id");
      if (!id) return;
      addToCart(id);
      flashButton(/** @type {HTMLButtonElement} */ (btn));
    });
  }

  /** @param {HTMLButtonElement} btn */
  function flashButton(btn) {
    const original = btn.textContent;
    btn.textContent = "Added";
    btn.disabled = true;
    window.setTimeout(() => {
      btn.textContent = original || "Add to Cart";
      btn.disabled = false;
    }, 650);
  }

  function renderCartPage() {
    const itemsRoot = document.querySelector("[data-cart-items]");
    if (!itemsRoot) return;

    const empty = document.querySelector("[data-cart-empty]");
    const subtotalEl = document.querySelector("[data-summary-subtotal]");
    const totalEl = document.querySelector("[data-summary-total]");
    const checkoutBtn = document.querySelector("[data-checkout]");

    const byId = new Map(products.map((p) => [p.id, p]));

    const rowHTML = (p, qty) => {
      const lineTotal = p.price * qty;
      return `
        <div class="cart-row" data-cart-row data-id="${p.id}">
          <div class="cart-item-title" data-cell>
            <span>Item</span>
            <span>${escapeHtml(p.name)}</span>
          </div>
          <div class="right" data-cell>
            <span class="muted">Price</span>
            <span>${formatINR(p.price)}</span>
          </div>
          <div class="center" data-cell>
            <span class="muted">Qty</span>
            <span class="qty">
              <button class="qty-btn" type="button" aria-label="Decrease quantity" data-qty-minus>−</button>
              <span class="qty-value" data-qty>${qty}</span>
              <button class="qty-btn" type="button" aria-label="Increase quantity" data-qty-plus>+</button>
            </span>
          </div>
          <div class="right" data-cell>
            <span class="muted">Total</span>
            <span>${formatINR(lineTotal)}</span>
          </div>
          <div class="center" data-cell>
            <span class="muted">Remove</span>
            <button class="icon-btn" type="button" aria-label="Remove item" title="Remove" data-remove>✕</button>
          </div>
        </div>
      `.trim();
    };

    const render = () => {
      const cart = readCart();
      const valid = cart
        .map((item) => ({ item, product: byId.get(item.id) }))
        .filter((x) => Boolean(x.product));

      if (valid.length === 0) {
        itemsRoot.innerHTML = "";
        if (empty) empty.hidden = false;
        if (subtotalEl) subtotalEl.textContent = formatINR(0);
        if (totalEl) totalEl.textContent = formatINR(0);
        return;
      }

      if (empty) empty.hidden = true;

      const subtotal = valid.reduce((sum, x) => sum + x.product.price * x.item.qty, 0);
      if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
      if (totalEl) totalEl.textContent = formatINR(subtotal);

      itemsRoot.innerHTML = valid.map((x) => rowHTML(x.product, x.item.qty)).join("");
    };

    render();

    itemsRoot.addEventListener("click", (e) => {
      const target = /** @type {HTMLElement} */ (e.target);
      const row = target?.closest?.("[data-cart-row]");
      const id = row?.getAttribute?.("data-id");
      if (!id) return;

      if (target.closest("[data-remove]")) {
        removeFromCart(id);
        render();
        return;
      }
      if (target.closest("[data-qty-minus]")) {
        changeQty(id, -1);
        render();
        return;
      }
      if (target.closest("[data-qty-plus]")) {
        changeQty(id, +1);
        render();
      }
    });

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        alert("Demo checkout: cart saved in LocalStorage. You can extend this with payment later.");
      });
    }
  }

  initYear();
  initMobileNav();
  setCartCountUI();
  renderProducts();
  renderCartPage();
})();


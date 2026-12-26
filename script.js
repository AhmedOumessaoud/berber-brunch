"use strict";
// Restaurant order and WhatsApp number confirmed by the user.
const WHATSAPP_NUMBER = "212662548923";
const DICTIONARY = {
  fr: {
    deliveryAvailable: "Livraison disponible",
    orderNow: "Passer ma commande",
    howOrder: "Comment commander ?",
    stepOne: "Ajoutez vos plats",
    stepTwo: "Validez votre panier",
    stepThree: "Envoyez sur WhatsApp",
    pickup: "Sur place : Berber Brunch — Vallée du Dadès",

    photoNote:
      "Photos de référence : présentation et accompagnements indicatifs.",
    skip: "Aller au menu",
    language: "Langue",
    place: "AU CŒUR DE LA VALLÉE DU DADÈS",
    hero: "Un brunch.<br>Tout un voyage.",
    slogan: "Saveurs authentiques du Maroc",
    discover: "Découvrir le menu",
    mountains: "De nos montagnes à votre table.",
    welcome: "Bienvenue dans la vallée du Dadès !",
    categories: [
      "Brunchs signature",
      "Petit-déjeuner marocain",
      "Sain & international",
      "Boissons chaudes & froides",
    ],
    subtitles: [
      "Nos formules brunch",
      "Les classiques du Maroc",
      "Brunch sain et international",
      "Notre sélection de boissons",
    ],
    eat: "Mangez selon vos envies",
    allergies:
      "Options végétariennes disponibles. Demandez-nous les plats végétaliens, sans gluten et sans lactose. Merci de signaler toute allergie avant de commander.",
    contact: "Nous contacter sur WhatsApp",
    add: "+ Ajouter",
    added: "Ajouté au panier",
    viewCart: "Voir mon panier",
    yourCart: "Votre panier",
    total: "Total",
    mode: "Comment souhaitez-vous commander ?",
    modes: ["À table", "À emporter", "Livraison"],
    name: "Votre nom",
    table: "Votre table",
    address: "Adresse de livraison",
    deliveryFees: "Les frais de livraison seront confirmés par le restaurant.",
    order: "Commander sur WhatsApp",
    orderNote: "Votre commande sera confirmée par le restaurant sur WhatsApp.",
    empty: "Votre panier attend ses premières saveurs.",
    emptyAction: "Découvrir le menu",
    nameError: "Veuillez indiquer votre nom.",
    tableError: "Veuillez sélectionner votre table.",
    addressError: "Veuillez indiquer votre adresse de livraison.",
    emptyError: "Ajoutez un produit pour commander.",
    configError: "Le numéro WhatsApp du restaurant doit être configuré.",
    greeting: "Bonjour BERBER BRUNCH !",
    newOrder: "Nouvelle commande",
    client: "Client",
    modeLabel: "Mode",
    tableLabel: "Table",
    addressLabel: "Adresse",
    thanks: "Merci !",
    remove: "Supprimer",
    increase: "Augmenter la quantité",
    decrease: "Diminuer la quantité",
    close: "Fermer",
    cart: "Panier",
    items: "articles",
  },
  en: {
    deliveryAvailable: "Delivery available",
    orderNow: "Place my order",
    howOrder: "How to order?",
    stepOne: "Add your dishes",
    stepTwo: "Review your cart",
    stepThree: "Send on WhatsApp",
    pickup: "Dine-in: Berber Brunch — Dades Valley",

    photoNote:
      "Reference photos: presentation and accompaniments are illustrative.",
    skip: "Skip to menu",
    language: "Language",
    place: "IN THE HEART OF THE DADES VALLEY",
    hero: "A brunch.<br>A whole journey.",
    slogan: "Authentic Flavours of Morocco",
    discover: "Explore the menu",
    mountains: "From our mountains to your table.",
    welcome: "Welcome to the Dades Valley!",
    categories: [
      "Signature brunches",
      "Moroccan breakfast",
      "Healthy & international",
      "Hot & cold drinks",
    ],
    subtitles: [
      "Made for sharing",
      "The classics of Morocco",
      "Healthy and international brunch",
      "Our drinks selection",
    ],
    eat: "Eat your way",
    allergies:
      "Vegetarian options available. Please ask about vegan, gluten-free and lactose-free dishes. Tell our team about allergies before ordering.",
    contact: "Contact us on WhatsApp",
    add: "+ Add",
    added: "Added to your cart",
    viewCart: "View my cart",
    yourCart: "Your cart",
    total: "Total",
    mode: "How would you like to order?",
    modes: ["Dine-in", "Takeaway", "Delivery"],
    name: "Your name",
    table: "Your table",
    address: "Delivery address",
    deliveryFees: "Delivery fees will be confirmed by the restaurant.",
    order: "Order on WhatsApp",
    orderNote: "The restaurant will confirm your order on WhatsApp.",
    empty: "Your cart is waiting for its first flavours.",
    emptyAction: "Explore the menu",
    nameError: "Please enter your name.",
    tableError: "Please select your table.",
    addressError: "Please enter your delivery address.",
    emptyError: "Add a product to place an order.",
    configError: "The restaurant WhatsApp number must be configured.",
    greeting: "Hello BERBER BRUNCH!",
    newOrder: "New order",
    client: "Customer",
    modeLabel: "Order type",
    tableLabel: "Table",
    addressLabel: "Address",
    thanks: "Thank you!",
    remove: "Remove",
    increase: "Increase quantity",
    decrease: "Decrease quantity",
    close: "Close",
    cart: "Cart",
    items: "items",
  },
  es: {
    deliveryAvailable: "Entrega disponible",
    orderNow: "Hacer mi pedido",
    howOrder: "¿Cómo pedir?",
    stepOne: "Añade tus platos",
    stepTwo: "Revisa tu cesta",
    stepThree: "Envía por WhatsApp",
    pickup: "En el local: Berber Brunch — Valle del Dadès",

    photoNote:
      "Fotos de referencia: presentación y acompañamientos orientativos.",
    skip: "Ir al menú",
    language: "Idioma",
    place: "EN EL CORAZÓN DEL VALLE DEL DADÈS",
    hero: "Un brunch.<br>Todo un viaje.",
    slogan: "Sabores auténticos de Marruecos",
    discover: "Descubrir el menú",
    mountains: "De nuestras montañas a tu mesa.",
    welcome: "¡Bienvenido al valle del Dadès!",
    categories: [
      "Brunchs de la casa",
      "Desayuno marroquí",
      "Sano e internacional",
      "Bebidas calientes y frías",
    ],
    subtitles: [
      "Sabores para compartir",
      "Los clásicos de Marruecos",
      "Brunch sano e internacional",
      "Nuestra selección de bebidas",
    ],
    eat: "Come a tu manera",
    allergies:
      "Opciones vegetarianas disponibles. Pregunta por platos veganos, sin gluten y sin lactosa. Informa al equipo de tus alergias antes de pedir.",
    contact: "Contactar por WhatsApp",
    add: "+ Añadir",
    added: "Añadido a tu cesta",
    viewCart: "Ver mi cesta",
    yourCart: "Tu cesta",
    total: "Total",
    mode: "¿Cómo deseas pedir?",
    modes: ["En mesa", "Para llevar", "Entrega"],
    name: "Tu nombre",
    table: "Tu mesa",
    address: "Dirección de entrega",
    deliveryFees: "El restaurante confirmará los gastos de entrega.",
    order: "Pedir por WhatsApp",
    orderNote: "El restaurante confirmará tu pedido por WhatsApp.",
    empty: "Tu cesta espera sus primeros sabores.",
    emptyAction: "Descubrir el menú",
    nameError: "Introduce tu nombre.",
    tableError: "Selecciona tu mesa.",
    addressError: "Introduce la dirección de entrega.",
    emptyError: "Añade un producto para pedir.",
    configError: "Se debe configurar el número de WhatsApp del restaurante.",
    greeting: "¡Hola BERBER BRUNCH!",
    newOrder: "Nuevo pedido",
    client: "Cliente",
    modeLabel: "Modalidad",
    tableLabel: "Mesa",
    addressLabel: "Dirección",
    thanks: "¡Gracias!",
    remove: "Eliminar",
    increase: "Aumentar cantidad",
    decrease: "Reducir cantidad",
    close: "Cerrar",
    cart: "Cesta",
    items: "artículos",
  },
  it: {
    deliveryAvailable: "Consegna disponibile",
    orderNow: "Invia il mio ordine",
    howOrder: "Come ordinare?",
    stepOne: "Aggiungi i tuoi piatti",
    stepTwo: "Controlla il carrello",
    stepThree: "Invia su WhatsApp",
    pickup: "Sul posto: Berber Brunch — Valle del Dadès",

    photoNote:
      "Foto di riferimento: presentazione e accompagnamenti indicativi.",
    skip: "Vai al menu",
    language: "Lingua",
    place: "NEL CUORE DELLA VALLE DEL DADÈS",
    hero: "Un brunch.<br>Un intero viaggio.",
    slogan: "Sapori autentici del Marocco",
    discover: "Scopri il menu",
    mountains: "Dalle nostre montagne alla tua tavola.",
    welcome: "Benvenuti nella valle del Dadès!",
    categories: [
      "Brunch della casa",
      "Colazione marocchina",
      "Sano e internazionale",
      "Bevande calde e fredde",
    ],
    subtitles: [
      "Sapori da condividere",
      "I classici del Marocco",
      "Brunch sano e internazionale",
      "La nostra selezione di bevande",
    ],
    eat: "Mangia a modo tuo",
    allergies:
      "Opzioni vegetariane disponibili. Chiedi dei piatti vegani, senza glutine e senza lattosio. Segnala eventuali allergie prima di ordinare.",
    contact: "Contattaci su WhatsApp",
    add: "+ Aggiungi",
    added: "Aggiunto al carrello",
    viewCart: "Vedi il carrello",
    yourCart: "Il tuo carrello",
    total: "Totale",
    mode: "Come desideri ordinare?",
    modes: ["Al tavolo", "Da asporto", "Consegna"],
    name: "Il tuo nome",
    table: "Il tuo tavolo",
    address: "Indirizzo di consegna",
    deliveryFees: "Il ristorante confermerà le spese di consegna.",
    order: "Ordina su WhatsApp",
    orderNote: "Il ristorante confermerà il tuo ordine su WhatsApp.",
    empty: "Il tuo carrello aspetta i primi sapori.",
    emptyAction: "Scopri il menu",
    nameError: "Inserisci il tuo nome.",
    tableError: "Seleziona il tavolo.",
    addressError: "Inserisci l’indirizzo di consegna.",
    emptyError: "Aggiungi un prodotto per ordinare.",
    configError: "Configura il numero WhatsApp del ristorante.",
    greeting: "Ciao BERBER BRUNCH!",
    newOrder: "Nuovo ordine",
    client: "Cliente",
    modeLabel: "Modalità",
    tableLabel: "Tavolo",
    addressLabel: "Indirizzo",
    thanks: "Grazie!",
    remove: "Rimuovi",
    increase: "Aumenta quantità",
    decrease: "Riduci quantità",
    close: "Chiudi",
    cart: "Carrello",
    items: "articoli",
  },
};
const $ = (s) => document.querySelector(s);
const storage = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Private browsing can disable storage. */
    }
  },
};
let language = storage.get(
  "berber-language",
  (navigator.language || "fr").slice(0, 2),
);
if (!DICTIONARY[language]) language = "fr";
let cart = storage.get("berber-cart", {});
if (!cart || typeof cart !== "object" || Array.isArray(cart)) cart = {};
cart = Object.fromEntries(
  Object.entries(cart).filter(
    ([id, q]) =>
      PRODUCTS.some((p) => p.id === +id) &&
      Number.isSafeInteger(q) &&
      q > 0 &&
      q <= 99,
  ),
);
let mode = "dinein";
const urlTable = Number(new URLSearchParams(location.search).get("table"));
let table =
  Number.isInteger(urlTable) && urlTable >= 1 && urlTable <= 10
    ? urlTable
    : null;
let activeCategory = 0,
  toastTimer;
const iconPaths = [
  '<path d="M3 19h26M5 17a11 11 0 0 1 22 0ZM16 6V3m-2 0h4"/>',
  '<path d="M7 3v10m-3-10v7q0 4 6 0V3M7 14v15M23 3q-6 0-6 8t6 5q6-5 0-13Zm0 13v13"/>',
  '<path d="M16 29V16M16 20Q1 22 3 5q15 1 13 15ZM16 16Q14 2 29 2q1 14-13 14Z"/>',
  '<path d="M5 12h19v8q0 9-10 9t-9-9Zm19 1h3q6 1 1 7h-4M4 30h23M10 2q-3 3 0 6m7-6q-3 3 0 6"/>',
];
const icons = iconPaths.map(
  (path) =>
    `<svg viewBox="0 0 32 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`,
);
const t = (key) => DICTIONARY[language][key];
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const money = (n) => `${n} MAD`;
function totals() {
  return PRODUCTS.reduce(
    (a, p) => ({
      count: a.count + (cart[p.id] || 0),
      total: a.total + p.price * (cart[p.id] || 0),
    }),
    { count: 0, total: 0 },
  );
}
const PHOTO_MAP = {
  1: { file: "0", position: "50% 38%" },
  2: { file: "0", position: "70% 25%" },
  3: { file: "breakfast", position: "50% 70%" },
  4: { file: "4" },
  5: { file: "5" },
  6: { file: "6" },
  7: { file: "7", position: "50% 60%" },
  8: { file: "0", crop: [480, 215, 420, 315] },
  9: { file: "0", crop: [190, 380, 440, 330] },
  10: { file: "10", position: "50% 60%" },
  11: { file: "11", position: "50% 65%" },
  12: { file: "pancakes", position: "65% 63%" },
  13: { file: "13", position: "45% 57%" },
  14: { file: "14", crop: [160, 300, 660, 550], sourceSize: [900, 1200] },
  15: { file: "15", position: "20% 52%" },
  16: { file: "16" },
  17: { file: "17", position: "50% 60%" },
  18: { file: "18", position: "50% 48%" },
  19: { file: "19" },
  20: { file: "20" },
  21: { file: "21" },
  22: { file: "22" },
  23: { file: "23" },
};
function photo(p, cls = "") {
  if(p.category===3) return `<div class="photo ${cls} drink-photo"><img src="images/generated-v2/${p.id}.webp" alt="${escapeHtml(p.name[language])}" loading="lazy" width="900" height="675"></div>`;
  const asset = PHOTO_MAP[p.id];
  let style = `object-position:${asset.position || "50% 50%"};`;
  if (asset.crop) {
    const [x, y, w, h] = asset.crop;
    const [sw, sh] = asset.sourceSize || [900, 1200];
    style = `width:${(sw / w) * 100}%;height:${(sh / h) * 100}%;left:${(-x / w) * 100}%;top:${(-y / h) * 100}%;right:auto;bottom:auto;max-width:none;object-fit:fill;`;
  }
  return `<div class="photo ${cls}${p.category === 3 ? " drink-photo" : ""}" style="--photo-bg:url('images/real/${asset.file}.webp')"><img src="images/real/${asset.file}.webp" alt="${escapeHtml(p.name[language])}" loading="lazy" width="900" height="675" style="${style}"></div>`;
}
function quantity(p) {
  const q = cart[p.id] || 0;
  return q
    ? `<div class="stepper"><button type="button" data-change="-1" data-id="${p.id}" aria-label="${t("decrease")} · ${escapeHtml(p.name[language])}">−</button><span>${q}</span><button type="button" data-change="1" data-id="${p.id}" aria-label="${t("increase")} · ${escapeHtml(p.name[language])}" ${q >= 99 ? "disabled" : ""}>+</button></div>`
    : `<button class="add" data-change="1" data-id="${p.id}" aria-label="${t("add")} · ${escapeHtml(p.name[language])}">${t("add")}</button>`;
}
function renderMenu() {
  $("#category-tabs").innerHTML = t("categories")
    .map(
      (name, i) =>
        `<a href="#category-${i}" class="${i === activeCategory ? "active" : ""}" ${i === activeCategory ? 'aria-current="true"' : ""}><span class="category-icon" aria-hidden="true">${icons[i]}</span>${name}</a>`,
    )
    .join("");
  $("#menu").innerHTML = t("categories")
    .map(
      (name, i) =>
        `<section class="menu-section" id="category-${i}"><div class="section-heading"><div><span class="eyebrow">BERBER BRUNCH</span><h2><span class="section-number">${i + 1}. </span>${name}</h2><p>${t("subtitles")[i]}</p></div><span aria-hidden="true">◇ⵣ◇</span></div><div class="grid">${PRODUCTS.filter(
          (p) => p.category === i,
        )
          .map(
            (p) =>
              `<article class="card" data-product="${p.id}">${photo(p)}<div class="card-content"><h3>${escapeHtml(p.name[language])}</h3><p>${escapeHtml(p.description[language])}</p><div class="card-bottom"><span class="price">${p.price}<small>MAD</small></span><div class="quantity-slot">${quantity(p)}</div></div></div></article>`,
          )
          .join("")}</div></section>`,
    )
    .join("");
}
function renderCart() {
  const { count, total } = totals();
  $("#cart-count").textContent = count;
  $(".bar-count").textContent = count;
  $("#bar-total").textContent = money(total);
  $("#cart-total").textContent = money(total);
  $("#cart-bar").hidden = count === 0;
  $("#open-cart").setAttribute(
    "aria-label",
    `${t("cart")} · ${count} ${t("items")}`,
  );
  $("#checkout").hidden = count === 0;
  $("#cart-items").innerHTML = count
    ? PRODUCTS.filter((p) => cart[p.id])
        .map(
          (p) =>
            `<div class="cart-row">${photo(p)}<div><h3>${escapeHtml(p.name[language])}</h3><p>${money(p.price)}</p>${quantity(p)}</div><div class="row-end"><strong>${money(p.price * cart[p.id])}</strong><button class="remove" data-remove="${p.id}" aria-label="${t("remove")} · ${escapeHtml(p.name[language])}">×</button></div></div>`,
        )
        .join("")
    : `<div class="empty"><span aria-hidden="true">ⵣ</span><p>${t("empty")}</p><button class="add" id="empty-menu">${t("emptyAction")}</button></div>`;
}
function renderMode() {
  $("#modes").innerHTML = ["dinein", "takeaway", "delivery"]
    .map(
      (m, i) =>
        `<button type="button" data-mode="${m}" class="${m === mode ? "selected" : ""}" aria-pressed="${m === mode}"><span aria-hidden="true">${["♧", "▣", "♧"][i]}</span>${t("modes")[i]}</button>`,
    )
    .join("");
  $("#tables").innerHTML = Array.from(
    { length: 10 },
    (_, i) =>
      `<button type="button" data-table="${i + 1}" class="${table === i + 1 ? "selected" : ""}" aria-pressed="${table === i + 1}" aria-label="${t("tableLabel")} ${i + 1}">${i + 1}</button>`,
  ).join("");
  $("#tables-field").hidden = mode !== "dinein";
  $("#address-field").hidden = mode !== "delivery";
  $("#address").required = mode === "delivery";
  $("#customer").required = true;
}
function translate() {
  document.documentElement.lang = language;
  $("#language").value = language;
  $("#language-flag").src = `images/icons/flag-${language}.svg`;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n);
    if (el.dataset.i18n === "hero") el.innerHTML = v;
    else el.textContent = v;
  });
  $("#close-cart").setAttribute("aria-label", t("close"));
  $(".categories").setAttribute("aria-label", t("categories").join(", "));
  $(".hero-visual").setAttribute("aria-label", t("categories")[0]);
  $("#contact").hidden = !WHATSAPP_NUMBER;
  $("#contact").href = `https://wa.me/${WHATSAPP_NUMBER}`;
  $("#form-error").textContent = "";
  renderMenu();
  renderCart();
  renderMode();
}
function showToast(message) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2200);
}
function flyToCart(source) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !source) return;
  const from = source.getBoundingClientRect(),
    to = $("#open-cart").getBoundingClientRect();
  const node = source.cloneNode(true);
  node.classList.add("fly");
  Object.assign(node.style, {
    left: from.left + "px",
    top: from.top + "px",
    width: from.width + "px",
    height: from.height + "px",
  });
  document.body.append(node);
  node
    .animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 0.9 },
        {
          transform: `translate(${to.left - from.left}px,${to.top - from.top}px) scale(.08)`,
          opacity: 0.2,
        },
      ],
      { duration: 600, easing: "cubic-bezier(.25,.7,.4,1)" },
    )
    .finished.then(() => {
      node.remove();
      $("#open-cart").classList.remove("bounce");
      void $("#open-cart").offsetWidth;
      $("#open-cart").classList.add("bounce");
    })
    .catch(() => node.remove());
}
function changeQuantity(id, delta, button) {
  const p = PRODUCTS.find((p) => p.id === id);
  if (!p) return;
  const next = Math.min(99, Math.max(0, (cart[id] || 0) + delta));
  if (next === (cart[id] || 0)) return;
  if (delta > 0) {
    flyToCart(button?.closest(".card")?.querySelector(".photo"));
    showToast(t("added"));
  }
  if (next) cart[id] = next;
  else delete cart[id];
  storage.set("berber-cart", cart);
  const wasCart = !!button?.closest("#cart-dialog"),
    focusDelta = button?.dataset.change;
  const slot = document.querySelector(`[data-product="${id}"] .quantity-slot`);
  if (slot) slot.innerHTML = quantity(p);
  renderCart();
  if (wasCart) {
    const replacement = document.querySelector(
      `.cart-row [data-id="${id}"][data-change="${focusDelta}"]`,
    );
    (replacement || $("#close-cart")).focus();
  } else if (button) {
    (
      slot?.querySelector(`[data-change="${focusDelta}"]`) ||
      slot?.querySelector("button")
    )?.focus({ preventScroll: true });
  }
}
function openCart() {
  renderCart();
  $("#form-error").textContent = "";
  $("#cart-dialog").showModal();
}
function buildMessage(name, address) {
  const lines = [
    t("greeting"),
    "",
    t("newOrder"),
    "",
    `${t("client")} : ${name}`,
    `${t("modeLabel")} : ${t("modes")[["dinein", "takeaway", "delivery"].indexOf(mode)]}`,
  ];
  if (mode === "dinein") lines.push(`${t("tableLabel")} : ${table}`);
  if (mode === "delivery") lines.push(`${t("addressLabel")} : ${address}`);
  lines.push(
    "",
    ...PRODUCTS.filter((p) => cart[p.id]).map(
      (p) =>
        `${cart[p.id]} × ${p.name[language]} — ${money(p.price * cart[p.id])}`,
    ),
    "",
    `${t("total").toUpperCase()} : ${money(totals().total)}`,
  );
  if (mode === "delivery") lines.push(t("deliveryFees"));
  lines.push("", t("thanks"));
  return lines.join("\n");
}
$("#language").addEventListener("change", (e) => {
  language = e.target.value;
  storage.set("berber-language", language);
  translate();
});
$("#open-cart").addEventListener("click", openCart);
$("#cart-bar").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", () => $("#cart-dialog").close());
$("#cart-dialog").addEventListener("click", (e) => {
  if (e.target === $("#cart-dialog")) {
    const r = e.target.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      e.target.close();
  }
});
document.addEventListener("click", (e) => {
  const change = e.target.closest("[data-change]");
  if (change) {
    changeQuantity(+change.dataset.id, +change.dataset.change, change);
    return;
  }
  const remove = e.target.closest("[data-remove]");
  if (remove) {
    changeQuantity(+remove.dataset.remove, -99, remove);
    return;
  }
  const m = e.target.closest("[data-mode]");
  if (m) {
    mode = m.dataset.mode;
    $("#form-error").textContent = "";
    renderMode();
    $(`[data-mode="${mode}"]`).focus();
    return;
  }
  const tb = e.target.closest("[data-table]");
  if (tb) {
    table = +tb.dataset.table;
    $("#form-error").textContent = "";
    renderMode();
    $(`[data-table="${table}"]`).focus();
    return;
  }
  if (e.target.closest("#empty-menu")) {
    $("#cart-dialog").close();
    $("#menu").scrollIntoView();
  }
});
$("#order-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#customer").value.trim(),
    address = $("#address").value.trim();
  let error = "",
    focus;
  if (!totals().count) error = t("emptyError");
  else if (!name) {
    error = t("nameError");
    focus = $("#customer");
  } else if (mode === "dinein" && !table) {
    error = t("tableError");
    focus = $("#tables button");
  } else if (mode === "delivery" && !address) {
    error = t("addressError");
    focus = $("#address");
  } else if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) error = t("configError");
  $("#form-error").textContent = error;
  if (error) {
    focus?.focus();
    return;
  }
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(name, address))}`,
    "_blank",
    "noopener,noreferrer",
  );
});
let scrollQueued = false;
window.addEventListener(
  "scroll",
  () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      let current = 0;
      document.querySelectorAll(".menu-section").forEach((s, i) => {
        if (s.getBoundingClientRect().top < 150) current = i;
      });
      if (current !== activeCategory) {
        const tab = document.querySelectorAll("#category-tabs a")[current];
        const track = document.querySelector("#category-tabs");
        if (tab && track && track.scrollWidth > track.clientWidth)
          track.scrollTo({
            left:
              tab.offsetLeft -
              track.offsetLeft -
              (track.clientWidth - tab.clientWidth) / 2,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
        activeCategory = current;
        document.querySelectorAll("#category-tabs a").forEach((a, i) => {
          a.classList.toggle("active", i === current);
          if (i === current) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }
    });
  },
  { passive: true },
);
translate();

document.querySelector("#menu-order").addEventListener("click", openCart);

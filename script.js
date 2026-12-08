

/* ===== CONFIG: replace everything here for a real client ===== */
var CONFIG = {
  "name": "Billz Events and Catering Services",
  "eyebrow": "Event planning · Catering · Snacks · Drinks and cocktails",
  "title": "Reliable, trusted catering for your events.",
  "text": "Looking for reliable and trusted catering? Relax, Billz Events and Catering Services is your sure bet. From party meals to large-scale cooking, we cater for big and small events. Pick your meals, add them to the cart and send your order on WhatsApp.",
  "phone": "ADD PHONE NUMBER",
  "email": "",
  "whatsapp": "234XXXXXXXXXX",
  "address": "No 1, off Lucky Way, Benin City, Edo State",
  "hours": "Event planning, culinary training, snacks, large-scale cooking, drinks and cocktails.",
  "fine": "We are budget friendly.",
  "currency": "₦",
  "cats": [
    {
      "id": "meals",
      "title": "Meals",
      "days": "Order ahead for events"
    }
  ],
  "menu": [
    {
      "id": "b1",
      "cat": "meals",
      "name": "Party meals",
      "desc": "Rice and chicken party packs for events, offices and celebrations.",
      "price": 2500,
      "img": "images/party-packs.jpeg"
    },
    {
      "id": "b2",
      "cat": "meals",
      "name": "Party Jollof platter",
      "desc": "Number one Nigerian party jollof vendor. A trial will convince you.",
      "price": 5000,
      "img": "images/jollof-platter.jpeg"
    },
    {
      "id": "b3",
      "cat": "meals",
      "name": "White rice and assorted stew",
      "desc": "White rice with rich assorted meat stew. We cater to both large and small events.",
      "price": 3000,
      "img": "images/white-rice-stew.jpeg"
    },
    {
      "id": "b4",
      "cat": "meals",
      "name": "Seafood platter",
      "desc": "A delicious taste you cannot resist: rice, noodles, soup, prawn, corn and coleslaw.",
      "price": 8000,
      "img": "images/seafood-platter.jpeg"
    },
    {
      "id": "b5",
      "cat": "meals",
      "name": "Sumptuous meals",
      "desc": "Jollof and fried rice, fish, moi moi, plantain and coleslaw on one plate.",
      "price": 5500,
      "img": "images/sumptuous-platter.jpeg"
    }
  ]
};
/* ===== end CONFIG ===== */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return CONFIG.currency + Number(n).toLocaleString("en-NG"); };
  var byId = {};
  CONFIG.menu.forEach(function (m) { byId[m.id] = m; });
  var catById = {};
  CONFIG.cats.forEach(function (c) { catById[c.id] = c; });

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("billz-events-cart") || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!byId[k] || !(cart[k] > 0)) delete cart[k]; });
  function save() { try { localStorage.setItem("billz-events-cart", JSON.stringify(cart)); } catch (e) {} }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var bowl = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h38a19 19 0 0 1-38 0z"/><path d="M17 40h14"/><path d="M18 14c0-3 3-3 3-6M26 14c0-3 3-3 3-6"/></svg>';
  function thumb(m) { return m.img ? '<img src="' + esc(m.img) + '" alt="' + esc(m.name) + '" loading="lazy">' : bowl; }

  /* static text */
  document.title = CONFIG.name;
  $("brandName").textContent = CONFIG.name;
  $("heroEyebrow").textContent = CONFIG.eyebrow;
  $("heroTitle").textContent = CONFIG.title;
  $("heroText").textContent = CONFIG.text;
  $("fAddr").textContent = CONFIG.address;
  $("fHours").textContent = CONFIG.hours;
  $("fPhone").textContent = "Call or WhatsApp: " + CONFIG.phone;
    $("fFine").textContent = "© " + new Date().getFullYear() + " " + CONFIG.name + ". " + CONFIG.fine;


  /* menu: every item, no dropdown */
  function renderMenu() {
    $("menu").innerHTML = '<div class="grid">' + CONFIG.menu.map(function (m) {
      return '<button type="button" class="card" data-id="' + m.id + '"><div class="thumb">' + thumb(m) + '</div><div class="card-body"><h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p><div class="card-foot"><span class="price">' + money(m.price) + '</span><span class="add-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.6 9H8z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg></span></div></div></button>';
    }).join("") + '</div>';
  }
  renderMenu();


  /* hero slider */
  (function () {
    var imgs = document.querySelectorAll("#slides img"), dots = $("dots"), i = 0, timer;
    for (var k = 0; k < imgs.length; k++) dots.insertAdjacentHTML("beforeend", '<button type="button" aria-label="Photo ' + (k + 1) + '"></button>');
    var ds = dots.querySelectorAll("button");
    function show(n) { imgs[i].classList.remove("on"); ds[i].classList.remove("on"); i = (n + imgs.length) % imgs.length; imgs[i].classList.add("on"); ds[i].classList.add("on"); }
    function start() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 4000); }
    ds.forEach(function (d, k) { d.onclick = function () { show(k); start(); }; });
    ds[0].classList.add("on"); start();
  })();

  /* item dialog */
  var cur = null, q = 1;
  var itemDlg = $("item"), cartDlg = $("cart");
  function setQty(n) { q = Math.max(1, Math.min(50, n)); $("iQty").textContent = q; $("iAdd").textContent = "Add to cart"; $("iBuy").textContent = "Buy now · " + money(cur.price * q); }
  function openItem(id) {
    cur = byId[id];
    $("iThumb").innerHTML = thumb(cur);
    $("iTag").textContent = catById[cur.cat].title + " · " + catById[cur.cat].days;
    $("iName").textContent = cur.name;
    $("iDesc").textContent = cur.desc;
    $("iPrice").textContent = money(cur.price);
    setQty(1);
    itemDlg.showModal();
  }
  $("menu").addEventListener("click", function (e) {
    var b = e.target.closest(".card");
    if (b) openItem(b.getAttribute("data-id"));
  });
  $("iMinus").onclick = function () { setQty(q - 1); };
  $("iPlus").onclick = function () { setQty(q + 1); };
  $("iAdd").onclick = function () {
    cart[cur.id] = (cart[cur.id] || 0) + q;
    save(); render(); itemDlg.close();
    toast(q + " × " + cur.name + " added");
  };
  $("iBuy").onclick = function () {
    cart[cur.id] = (cart[cur.id] || 0) + q;
    save(); render(); itemDlg.close();
    $("send").onclick();
  };

  /* cart */
  function lines() { return Object.keys(cart).map(function (id) { return { m: byId[id], n: cart[id] }; }); }
  function totalAmt() { return lines().reduce(function (s, l) { return s + l.m.price * l.n; }, 0); }
  function orderText() {
    var ls = lines();
    return "Hello " + CONFIG.name + ", I would like to order:\n" +
      ls.map(function (l) { return "- " + l.n + " x " + l.m.name + " (" + money(l.m.price * l.n) + ")"; }).join("\n") +
      "\nTotal: " + money(totalAmt());
  }
  function render() {
    var ls = lines(), count = ls.reduce(function (s, l) { return s + l.n; }, 0);
    var c = $("count"); c.textContent = count; c.setAttribute("data-zero", count ? "false" : "true");
    $("lines").innerHTML = ls.length ? ls.map(function (l) {
      return '<li class="line" data-id="' + l.m.id + '"><div class="lthumb">' + thumb(l.m) + '</div><div class="linfo"><b>' + esc(l.m.name) + '</b><div class="sub">' + money(l.m.price) + ' each</div></div><div class="amt">' + money(l.m.price * l.n) + '</div>' +
        '<div class="qty"><button type="button" data-act="dec" aria-label="Fewer ' + esc(l.m.name) + '">&minus;</button><output>' + l.n + '</output><button type="button" data-act="inc" aria-label="More ' + esc(l.m.name) + '">+</button></div>' +
        '<button type="button" class="rm" data-act="rm">Remove</button></li>';
    }).join("") : '<li class="empty">Your cart is empty. Pick a meal from the menu to start.</li>';
    $("total").textContent = money(totalAmt());
    var has = ls.length > 0;
    var send = $("send");
    send.disabled = !has; send.style.opacity = has ? "" : ".45";
  }
  $("lines").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]"); if (!b) return;
    var id = b.closest(".line").getAttribute("data-id"), a = b.getAttribute("data-act");
    if (a === "inc") cart[id] = Math.min(50, cart[id] + 1);
    if (a === "dec") { cart[id] -= 1; if (cart[id] <= 0) delete cart[id]; }
    if (a === "rm") delete cart[id];
    save(); render();
  });
  /* checkout form: name + shipping address, then WhatsApp */
  var coDlg = $("checkout");
  $("send").onclick = function () {
    if (!lines().length) return;
    var n = lines().reduce(function (t, l) { return t + l.n; }, 0);
    $("coSum").textContent = n + (n === 1 ? " item" : " items") + " · Total " + money(totalAmt());
    $("coErr").hidden = true;
    coDlg.showModal();
    $("coName").focus();
  };
  $("coForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("coName").value.trim(), addr = $("coAddr").value.trim();
    if (!name || !addr) { $("coErr").hidden = false; return; }
    var text = orderText() + "\n\nName: " + name + "\nShipping address: " + addr;
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    coDlg.close(); cartDlg.close();
    toast("Opening WhatsApp to send your order");
  });
  [$("coName"), $("coAddr")].forEach(function (el) { el.addEventListener("input", function () { $("coErr").hidden = true; }); });
  function openCart() { render(); cartDlg.showModal(); }
  $("openCart").onclick = openCart; $("heroCart").onclick = openCart;

  /* shared dialog behaviour: close button, backdrop click */
  [itemDlg, cartDlg, coDlg].forEach(function (d) {
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
  });

  var tt;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  render();
})();
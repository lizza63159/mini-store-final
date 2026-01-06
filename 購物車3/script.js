// --- 1. 基礎工具 ---
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 });
const params = new URLSearchParams(location.search);

// --- 2. 核心資料金庫 ---
const USER_PRODUCTS_KEY = "mini-store-user-products";
const CART_KEY = "mini-store-cart-v1";
const WISHLIST_KEY = "mini-store-wishlist";
const ORDERS_KEY = "mini-store-orders-v1";
const STATS_KEY = "mini-store-stats-v1"; 
const MODE_KEY = "mini-store-mode-v1";

// 靜態資料
const CATS = [
  { id: "clothes", name: "衣服", img: "images/index/index_cloth.avif" },
  { id: "makeup", name: "美妝", img: "images/index/index_makeup.webp" },
  { id: "games", name: "電玩", img: "images/index/index_games.avif" },
  { id: "food", name: "美食", img: "images/index/index_food.webp" },
  { id: "books", name: "書籍", img: "images/index/index_book.avif" },
  { id: "pets", name: "寵物", img: "images/index/index_pets.jpg" },
  { id: "sports", name: "運動用品", img: "images/index/index_sports.jpg" },
  { id: "live", name: "居家生活", img: "images/index/index_live.jpg" }
];
const BANNER_IMAGES = [
  "images/index/index_cloth.avif",
  "images/index/index_games.avif",
  "images/index/index_pets.jpg"
];
const DEFAULT_PRODUCTS = [
  { 
    id: "sku-101", 
    title: "美式寬鬆Oversize圓領衛衣", 
    price: 399, 
    cat: "clothes", 
    // 封面圖 (目錄頁顯示)
    img: "images/clothes/clothes1_1.webp", 
    // 圖片集 (詳情頁輪播顯示，建議第一張放跟封面一樣的)
    images: [
      "images/clothes/clothes1_1.webp",
      "images/clothes/clothes1_2.webp",
      "images/clothes/clothes1_3.webp"
    ],
    description: "觸感細緻、四季皆宜，版型寬鬆舒適，穿出慵懶時尚感。" 
  },
  { 
    id: "sku-102", 
    title: "彈性長褲", 
    price: 890, 
    cat: "clothes", 
    img: "images/clothes/clothes2_1.webp", 
    images: [
      "images/clothes/clothes2_1.webp",
      "images/clothes/clothes2_2.webp",
      "images/clothes/clothes2_3.webp"
    ],
    description: "高彈力面料，活動自如，修身剪裁適合各種場合。" 
  },
  { 
    id: "sku-103", 
    title: "純棉外套", 
    price: 1290, 
    cat: "clothes", 
    img: "images/clothes/clothes3_1.webp", 
    images: [
      "images/clothes/clothes3_1.webp",
      "images/clothes/clothes3_2.webp",
      "images/clothes/clothes3_3.webp"
    ],
    description: "街頭百搭、素面加絨。男女皆可穿的連帽外套" 
  },
  { 
    id: "sku-105", 
    title: "清新水感冰透唇釉", 
    price: 260, 
    cat: "makeup", 
    img: "images/makeup/makeup1_1.webp", 
    images: [
      "images/makeup/makeup1_1.webp",
      "images/makeup/makeup1_2.webp"
    ],
    description: "清新水感冰透唇釉" 
  },
  { 
    id: "sku-104", 
    title: "腮紅", 
    price: 120, 
    cat: "makeup", 
    img: "images/makeup/makeup2_1.webp", 
    images: [
      "images/makeup/makeup2_1.webp",
      "images/makeup/makeup2_2.webp",
      "images/makeup/makeup2_3.webp"
    ],
    description: "腮紅 單色腮紅 啞光腮紅 低飽和腮紅" 
  },
  { 
    id: "sku-209", 
    title: "珂慕美妝店 雙頭眉筆", 
    price: 99, 
    cat: "makeup", 
    img: "images/makeup/makeup3_1.webp", 
    images: [
      "images/makeup/makeup3_1.webp",
      "images/makeup/makeup3_2.webp",
      "images/makeup/makeup3_3.webp"
    ],
    description: "這款眉筆是經過測試過的，防水，不暈染，持久，非常好用！" 
  },
  { 
    id: "sku-201", 
    title: "Microsoft 微軟 XBOX 無線控制器", 
    price: 1190, 
    cat: "games", 
    img: "images/games/games1_1.webp", 
    images: [
      "images/games/games1_1.webp",
      "images/games/games1_2.webp",
      "images/games/games1_3.webp"
    ],
    description: "低延遲藍牙連線，手感極佳，支援多平台，玩家必備神器。" 
  },
    { 
    id: "sku-202", 
    title: "NS2 Switch 2代主機", 
    price: 14380, 
    cat: "games", 
    img: "images/games/games2_1.webp", 
    images: [
      "images/games/games2_1.webp",
      "images/games/games2_2.webp",
      "images/games/games2_3.webp"
    ],
    description: "畫質清晰流暢，隨時隨地暢玩遊戲。適合大螢幕遊玩與家庭娛樂。" 
  },
  { 
    id: "sku-203", 
    title: "Sony PlayStation PS5", 
    price: 14580, 
    cat: "games", 
    img: "images/games/games3_1.webp", 
    images: [
      "images/games/games3_1.webp",
      "images/games/games3_2.webp"
    ],
    description: "畫質清晰流暢，隨時隨地暢玩遊戲。適合大螢幕遊玩與家庭娛樂。" 
  },
  { 
    id: "sku-204", 
    title: "義美小泡芙", 
    price: 28, 
    cat: "food", 
    img: "images/food/food1_1.webp", 
    images: [
      "images/food/food1_1.webp",
      "images/food/food1_2.webp",
      "images/food/food1_3.webp"
    ],
    description: "義美小泡芙，便宜又好吃" 
  },
  { 
    id: "sku-205", 
    title: "來一客泡麵", 
    price: 28, 
    cat: "food", 
    img: "images/food/food2_1.webp", 
    images: [
      "images/food/food2_1.webp",
      "images/food/food2_2.webp",
      "images/food/food2_3.jpg"
    ],
    description: "享受這一刻，來一客" 
  },
  { 
    id: "sku-206", 
    title: "日清迷你杯麵", 
    price: 29, 
    cat: "food", 
    img: "images/food/food3_1.webp", 
    images: [
      "images/food/food3_1.webp",
      "images/food/food3_2.webp",
      "images/food/food3_3.webp"
    ],
    description: "喜歡吃小包裝麵食的您😏 一定要試這款🔺 NISSIN日清杯麵🔺" 
  },
  { 
    id: "sku-106", 
    title: "原子習慣", 
    price: 320, 
    cat: "books", 
    img: "images/book/book1_1.webp", 
    images: [
      "images/book/book1_1.webp",
      "images/book/book1_2.webp",
      "images/book/book1_3.webp"
    ],
    description: "原子習慣: 細微改變帶來巨大成就的實證法則。" 
  },
  { 
    id: "sku-207", 
    title: "我是貓【獨家收錄1905年初版貓版畫‧漱石山房紀念館特輯】：夏目漱石最受歡迎成名作", 
    price: 350, 
    cat: "books", 
    img: "images/book/book2_1.webp", 
    images: [
      "images/book/book2_1.webp",
      "images/book/book2_2.jpg"
    ],
    description: "本版本特別收錄《我是貓》特輯，帶領讀者全方位了解《我是貓》的寫作歷程、出版軼聞，以及夏目漱石的文學與人生。另外，編輯部獨家第一手採訪2017年9月新開幕「漱石山房紀念館」，漱石老師的粉絲絕對不可錯過！" 
  },
  { 
    id: "sku-208", 
    title: "小王子: 最值得珍藏的名家譯本 (第2版/星空版)/Le Petit Prince/翁端．聖-戴克思修伯里", 
    price: 250, 
    cat: "books", 
    img: "images/book/book3_1.webp", 
    images: [
      "images/book/book3_1.webp",
      "images/book/book3_2.webp",
      "images/book/book3_3.webp"
    ],
    description: "「真正重要的東西，眼睛是看不見的。」──在一個功利、價值錯亂的時代，小王子引領我們找回童年的清澈。" 
  },
  { 
    id: "sku-210", 
    title: "寵物尿布墊", 
    price: 299, 
    cat: "pets", 
    img: "images/pets/pet1_1.webp", 
    images: [
      "images/pets/pet1_1.webp",
      "images/pets/pet1_2.webp",
      "images/pets/pet1_3.webp"
    ],
    description: "經濟型寵物尿墊!! 簡單好用！" 
  },
  { 
    id: "sku-211", 
    title: "貓抓板 長方形貓抓板", 
    price: 299, 
    cat: "pets", 
    img: "images/pets/pet2_1.webp", 
    images: [
      "images/pets/pet2_1.webp",
      "images/pets/pet2_2.webp",
      "images/pets/pet2_3.webp"
    ],
    description: "瓦楞紙材質，磨爪不傷爪" 
  },
  { 
    id: "sku-212", 
    title: "水族造景 黑土 底土", 
    price: 149, 
    cat: "pets", 
    img: "images/pets/pet3_1.webp", 
    images: [
      "images/pets/pet3_1.webp",
      "images/pets/pet3_2.webp",
      "images/pets/pet3_3.webp"
    ],
    description: "不髒水、易清洗，給您一個美觀的魚缸" 
  },
  { 
    id: "sku-213", 
    title: "瑜珈墊 10MM加厚瑜珈墊 加大瑜伽墊 瑜珈軟墊 運動器材", 
    price: 125, 
    cat: "sports", 
    img: "images/sports/sport1_1.webp", 
    images: [
      "images/sports/sport1_1.webp",
      "images/sports/sport1_2.webp",
      "images/sports/sport1_3.webp"
    ],
    description: "保護自己，放鬆身體" 
  },
  { 
    id: "sku-214", 
    title: "防滑塑身啞鈴 居家健身 健身器材", 
    price: 179, 
    cat: "sports", 
    img: "images/sports/sport2_1.webp", 
    images: [
      "images/sports/sport2_1.webp",
      "images/sports/sport2_2.webp",
      "images/sports/sport2_3.webp"
    ],
    description: "防滑紋理、細膩觸感、六角造型、放置安全" 
  },
  { 
    id: "sku-215", 
    title: "NIKE 排球護膝套 緩衝護膝 輕量薄型 雙入裝", 
    price: 759, 
    cat: "sports", 
    img: "images/sports/sport3_1.webp", 
    images: [
      "images/sports/sport3_1.webp",
      "images/sports/sport3_2.webp",
      "images/sports/sport3_3.webp"
    ],
    description: "吸震，衝擊吸收。透氣， 棉質材質，透氣乾爽。輕量薄型設計。" 
  },
  { 
    id: "sku-216", 
    title: "地毯 短絨毛地毯 北歐絨毛大地毯 ", 
    price: 859, 
    cat: "live", 
    img: "images/live/live1_1.webp", 
    images: [
      "images/live/live1_1.webp",
      "images/live/live1_2.webp",
      "images/live/live1_3.webp"
    ],
    description: "羊羔絨面料，舒適柔軟，吸水透氣" 
  },
  { 
    id: "sku-217", 
    title: "吸水浴巾 大浴巾 珊瑚絨浴巾", 
    price: 169, 
    cat: "live", 
    img: "images/live/live2_1.webp", 
    images: [
      "images/live/live2_1.webp",
      "images/live/live2_2.webp",
      "images/live/live2_3.webp"
    ],
    description: "快速吸水 柔軟面料 不掉毛絮的吸水浴巾✨" 
  },
  { 
    id: "sku-218", 
    title: "Farcent法頌 香水室內擴香 植萃精油", 
    price: 215, 
    cat: "live", 
    img: "images/live/live3_1.webp", 
    images: [
      "images/live/live3_1.webp",
      "images/live/live3_2.webp",
      "images/live/live3_3.webp"
    ],
    description: "展現自我品味 美化家居生活" 
  }
];

// 資料讀取
function loadUserProducts(){ try{ return JSON.parse(localStorage.getItem(USER_PRODUCTS_KEY)) ?? []; }catch{ return []; } }
function allProducts() { return [...DEFAULT_PRODUCTS, ...loadUserProducts()]; }

// 讀取購物車 (包含自動除錯邏輯)
let cart = loadCart();
function loadCart(){ 
  let c = {};
  try { c = JSON.parse(localStorage.getItem(CART_KEY)) ?? {}; } catch { c = {}; }
  
  // 自動清理無效商品
  const validIds = allProducts().map(p => p.id);
  const cleanCart = {};
  let isDirty = false;
  Object.keys(c).forEach(id => {
    if (validIds.includes(id)) { cleanCart[id] = c[id]; } 
    else { isDirty = true; }
  });
  if (isDirty) localStorage.setItem(CART_KEY, JSON.stringify(cleanCart));
  return cleanCart;
}

let wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
let userMode = localStorage.getItem(MODE_KEY) || "buyer"; 
let stats = JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
function loadOrders(){ try{ return JSON.parse(localStorage.getItem(ORDERS_KEY)) ?? []; } catch { return []; } }

// 存檔函式
const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const saveWishlist = () => localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
const saveStats = () => localStorage.setItem(STATS_KEY, JSON.stringify(stats));
const saveUserProducts = (list) => localStorage.setItem(USER_PRODUCTS_KEY, JSON.stringify(list));
const saveOrders = (list) => localStorage.setItem(ORDERS_KEY, JSON.stringify(list));

// --- 3. 購物車核心功能 (皇上要的「小框框」就在這！) ---
function renderCartContent() {
  const itemsEl = $("#cartItems");
  if (!itemsEl) return { subtotal: 0, shipping: 0, grand: 0 };

  const entries = Object.entries(cart);
  if (entries.length === 0) {
    itemsEl.innerHTML = "<li style='text-align:center;padding:2rem;color:var(--muted)'>🛒 購物車是空的<br>快去選購喜歡的寶物吧！</li>";
    return { subtotal: 0, shipping: 0, grand: 0 };
  }

  let subtotal = 0;
  itemsEl.innerHTML = entries.map(([id, qty]) => {
    const p = allProducts().find(x => x.id === id);
    if (!p) return ""; 
    const line = p.price * qty;
    subtotal += line;
    return `
      <li class="cart-item" data-id="${id}" style="display:flex;gap:0.8rem;align-items:center;border-bottom:1px dashed var(--border);padding-bottom:0.8rem;margin-bottom:0.8rem">
        <img src="${p.img}" style="width:60px;height:60px;object-fit:cover;border-radius:6px;background:#000">
        <div style="flex:1">
          <div style="font-weight:600;margin-bottom:0.2rem">${p.title}</div>
          <div style="font-size:0.85rem;color:var(--muted)">
            ${money.format(p.price)} × 
            <input class="cart-qty-input" type="number" min="1" value="${qty}" style="width:50px;padding:4px;border-radius:4px;border:1px solid var(--border);background:var(--bg);color:var(--ink);text-align:center">
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:bold;color:var(--brand-2)">${money.format(line)}</div>
          <button class="cart-remove-btn" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:0.8rem;margin-top:0.4rem;text-decoration:underline">移除</button>
        </div>
      </li>`;
  }).join("");

  const shipping = subtotal > 0 ? 80 : 0;
  return { subtotal, shipping, grand: subtotal + shipping };
}

// 綁定購物車內部的事件（刪除、改數量）
function bindCartEvents() {
  const list = $("#cartItems");
  if (!list) return;
  
  // 防止重複綁定，先移除舊的（雖然 replaceWith 更徹底，但這裡用 onclick 覆蓋最安全）
  list.onclick = (e) => {
    const btn = e.target.closest(".cart-remove-btn");
    if (btn) {
      const id = btn.closest(".cart-item").dataset.id;
      delete cart[id];
      saveCart(); updateUI();
    }
  };
  
  list.oninput = (e) => {
    if (e.target.classList.contains("cart-qty-input")) {
      const id = e.target.closest(".cart-item").dataset.id;
      const val = parseInt(e.target.value);
      if (val > 0) { cart[id] = val; saveCart(); updateUI(); }
    }
  };
  
  const clearBtn = $("#clearBtn");
  if(clearBtn) clearBtn.onclick = () => {
    if(confirm("確定要清空購物車嗎？")) { cart = {}; saveCart(); updateUI(); }
  };
}

// --- 4. 身份與 Header 初始化 (最重要的修復！) ---
function initHeader() {
  const nav = $(".nav");
  
  // 1. 建立模式切換按鈕
  if (nav && !$("#modeToggleBtn")) {
    const toggleBtn = document.createElement("a");
    toggleBtn.id = "modeToggleBtn";
    toggleBtn.href = "#";
    toggleBtn.className = "nav-link";
    toggleBtn.style.color = "var(--brand-3)";
    toggleBtn.innerHTML = userMode === "buyer" ? "🔄 進入賣家模式" : "🔄 回到買家模式";
    toggleBtn.onclick = (e) => {
      e.preventDefault();
      userMode = userMode === "buyer" ? "seller" : "buyer";
      localStorage.setItem(MODE_KEY, userMode);
      location.reload();
    };
    nav.appendChild(toggleBtn);
  }

  // 2. 處理購物車按鈕 (關鍵！)
  const cartBtn = $("#cartToggle");
  const cartPanel = $("#cartPanel");

  if (userMode === "buyer") {
    // 買家模式：隱藏後台連結
    $$(".nav-link").forEach(a => { if(a.href.includes("admin.html")) a.style.display = "none"; });
    
    if (cartBtn) {
      cartBtn.style.display = "inline-flex";
      // ★★★ 這裡就是皇上要的：點擊切換小框框 ★★★
      cartBtn.onclick = (e) => {
        e.preventDefault(); // 防止頁面亂跳
        if(cartPanel) {
          cartPanel.hidden = !cartPanel.hidden; // 切換顯示/隱藏
          // 確保打開時內容是最新的
          if(!cartPanel.hidden) updateUI();
        }
      };
    }
  } else {
    // 賣家模式：隱藏購物車按鈕
    if (cartBtn) cartBtn.style.display = "none";
    if (cartPanel) cartPanel.hidden = true;
    showToast("⚖️ 賣家巡視模式");
  }
}

// --- 5. 頁面渲染邏輯 ---
function initBannerSlider(){
  const host = document.getElementById("bannerSlider");
  if(!host) return;
  host.innerHTML = "";
  BANNER_IMAGES.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src; img.className = i === 0 ? "is-active" : "";
    host.appendChild(img);
  });
  const imgs = [...host.querySelectorAll("img")];
  let idx = 0;
  setInterval(() => {
    imgs[idx].classList.remove("is-active");
    idx = (idx + 1) % imgs.length;
    imgs[idx].classList.add("is-active");
  }, 3000);
}

function renderHomeCats(){
  const grid = $("#categoryGrid"); if(!grid) return;
  grid.innerHTML = CATS.map(c => `<a class="cat-card" href="catalog.html?cat=${c.id}"><span class="cat-chip">${c.name}</span><img src="${c.img}"><div class="content"><h3>${c.name}</h3></div></a>`).join("");
}

function renderCatalog(){
  const list = $("#products"); if(!list) return;
  const catQ = params.get("cat"); const q = $("#q");
  const tabs = $("#catTabs");
  if(tabs) tabs.innerHTML = [{id:"all",name:"全部"}, ...CATS].map(c=>`<a class="tab ${ (c.id===catQ || (!catQ && c.id==='all')) ? 'is-active':'' }" href="catalog.html?cat=${c.id==='all'?'':c.id}">${c.name}</a>`).join("");

  function applyRender(){
    const kw = (q?.value || "").trim().toLowerCase();
    const pool = allProducts().filter(p => !catQ || p.cat===catQ);
    const results = pool.filter(p => !kw || p.title.toLowerCase().includes(kw));
    list.innerHTML = results.map(p => {
      const isActive = wishlist.includes(p.id) ? 'is-active' : '';
      const s = stats[p.id] || { views: 0, sales: 0 };
      return `<article class="card" data-id="${p.id}"><button class="wish-btn ${isActive}">❤️</button><a href="product.html?id=${p.id}"><img src="${p.img}"></a><div class="content"><h3><a class="title-link" href="product.html?id=${p.id}">${p.title}</a></h3><div class="price">${money.format(p.price)}</div>${userMode === 'seller' ? `<div class="muted">👁️ ${s.views} | 📦 ${s.sales}</div>` : ''}<div class="qty"><input type="number" min="1" value="1" /><button class="btn primary add">加入</button></div></div></article>`;
    }).join("");
  }
  applyRender();
  if(q) q.addEventListener("input", applyRender);
  list.onclick = (e) => {
    const card = e.target.closest(".card"); if(!card) return; const id = card.dataset.id;
    if(e.target.closest(".add")) { const qty = Math.max(1, parseInt(card.querySelector("input").value || "1", 10)); cart[id] = (cart[id] ?? 0) + qty; saveCart(); updateUI(); showToast("🛒 已加入購物車！"); }
    if(e.target.closest(".wish-btn")) { const idx = wishlist.indexOf(id); if(idx===-1){ wishlist.push(id); e.target.closest(".wish-btn").classList.add("is-active"); showToast("💖 已收藏"); } else { wishlist.splice(idx,1); e.target.closest(".wish-btn").classList.remove("is-active"); showToast("💔 已移除"); } saveWishlist(); }
  };
}

function renderProductDetail() {
  const host = $("#productDetail"); 
  if (!host) return;
  
  const id = params.get("id"); 
  const p = allProducts().find(x => x.id === id);
  
  if (!p) { 
    host.innerHTML = `<div class="order-result" style="text-align:center;padding:3rem">查無此商品，請返回目錄。</div>`; 
    $("#crumbTitle").textContent = "查無此商品"; 
    return; 
  }
  
  if (userMode === "buyer") trackStat(id, 'views');
  
  // 更新麵包屑
  $("#crumbTitle").textContent = p.title;
  const catObj = CATS.find(c => c.id === p.cat); 
  if(catObj) { 
    const el=$("#crumbCat"); 
    if(el){ el.href=`catalog.html?cat=${catObj.id}`; el.textContent=catObj.name; } 
  }

  const isFav = wishlist.includes(p.id) ? 'is-active' : ''; 
  // 取得圖片陣列，如果沒有多圖，就用主圖當作陣列
  const images = p.images && p.images.length > 0 ? p.images : [p.img];
  let currentIdx = 0; // 追蹤目前是第幾張圖

  // --- 生成 HTML (注意這裡新增了 gallery-main 和 nav-arrow) ---
  host.innerHTML = `
    <div class="gallery">
      <div class="gallery-main">
        <button class="nav-arrow prev" id="btnPrev">❮</button>
        <img src="${images[0]}" class="hero-img" id="heroImg">
        <button class="nav-arrow next" id="btnNext">❯</button>
      </div>
      <div class="thumbs">
        ${images.map((src, i) => `<img src="${src}" data-index="${i}" class="${i === 0 ? 'is-active' : ''}">`).join('')}
      </div>
    </div>
    
    <div class="p-info">
      <div class="stack">
        <h1>${p.title}</h1>
        <div class="p-meta">分類：${catObj ? catObj.name : p.cat}</div>
        <div class="p-price">${money.format(p.price)}</div>
        <p class="p-desc">${p.description || "暫無描述"}</p>
        
        <button id="p-wish" class="wish-btn ${isFav}" style="position:static;width:fit-content;padding:.5rem 1rem">
          ${isFav ? '❤️ 已收藏' : '🤍 收藏商品'}
        </button>
        
        <div class="qty" style="margin-top:1rem">
          <input id="p-qty" type="number" min="1" value="1" />
          <button class="btn primary" id="p-add">加入購物車</button>
        </div>
        
        ${userMode === 'seller' ? `<div class="order-result" style="margin-top:1.5rem;border:1px solid var(--brand-2)"><strong>賣家數據：</strong> 瀏覽 ${stats[id]?.views || 0} | 銷量 ${stats[id]?.sales || 0}</div>` : ''}
      </div>
    </div>
  `;

  // --- 綁定事件與邏輯 ---
  
  const heroImg = $("#heroImg");
  const thumbImgs = $$(".thumbs img", host);
  const btnPrev = $("#btnPrev");
  const btnNext = $("#btnNext");

  // 如果只有一張圖，隱藏箭頭
  if (images.length <= 1) {
    btnPrev.classList.add("hidden");
    btnNext.classList.add("hidden");
  }

  // 更新圖片的共用函式
  function updateGallery(index) {
    currentIdx = index;
    // 1. 換大圖
    heroImg.src = images[currentIdx];
    // 2. 更新小圖選中狀態
    thumbImgs.forEach(img => img.classList.remove('is-active'));
    thumbImgs[currentIdx].classList.add('is-active');
  }

  // 點擊箭頭 (下一張)
  btnNext.onclick = () => {
    let newIndex = currentIdx + 1;
    if (newIndex >= images.length) newIndex = 0; // 超過最後一張就回到第一張
    updateGallery(newIndex);
  };

  // 點擊箭頭 (上一張)
  btnPrev.onclick = () => {
    let newIndex = currentIdx - 1;
    if (newIndex < 0) newIndex = images.length - 1; // 小於第一張就跳到最後一張
    updateGallery(newIndex);
  };

  // 點擊下方小縮圖
  thumbImgs.forEach(img => { 
    img.onclick = () => { 
      updateGallery(parseInt(img.dataset.index));
    }; 
  });

  // 加入購物車與收藏按鈕邏輯 (保持原樣)
  $("#p-add").onclick = () => { 
    const qty = Math.max(1, parseInt($("#p-qty").value || "1", 10)); 
    cart[p.id] = (cart[p.id] ?? 0) + qty; 
    saveCart(); updateUI(); 
    showToast("🛒 已加入購物車！"); 
  };
  
  $("#p-wish").onclick = (e) => { 
    const idx = wishlist.indexOf(p.id); 
    if(idx === -1){ 
      wishlist.push(p.id); 
      e.target.classList.add("is-active"); 
      e.target.textContent = "❤️ 已收藏";
      showToast("💖 已收藏"); 
    } else { 
      wishlist.splice(idx, 1); 
      e.target.classList.remove("is-active"); 
      e.target.textContent = "🤍 收藏商品";
      showToast("💔 取消收藏"); 
    } 
    saveWishlist(); 
  };

  // 渲染下方的「相關商品」
  const relHost = $("#related"); 
  if(relHost) { 
    const related = allProducts().filter(x => x.id !== p.id && x.cat === p.cat).slice(0, 4); 
    relHost.innerHTML = related.map(r => `
      <article class="card" data-id="${r.id}">
        <a href="product.html?id=${r.id}"><img src="${r.img}"></a>
        <div class="content">
          <h3><a href="product.html?id=${r.id}" class="title-link">${r.title}</a></h3>
          <div class="price">${money.format(r.price)}</div>
        </div>
      </article>
    `).join(""); 
  }
}

function renderWishlistPage() {
  const host = $("#wishlistGrid"); if (!host) return;
  const favProducts = allProducts().filter(p => wishlist.includes(p.id));
  const emptyMsg = $("#wishlistEmpty");
  if (favProducts.length === 0) { if (emptyMsg) emptyMsg.hidden = false; host.innerHTML = ""; return; }
  if (emptyMsg) emptyMsg.hidden = true;
  host.innerHTML = favProducts.map(p => `<article class="card" data-id="${p.id}"><button class="wish-btn is-active">❤️</button><a href="product.html?id=${p.id}"><img src="${p.img}"></a><div class="content"><h3>${p.title}</h3><div class="price">${money.format(p.price)}</div><button class="btn primary add-from-wish">加入購物車</button></div></article>`).join("");
  host.onclick = (e) => { const card = e.target.closest(".card"); if(!card) return; const id = card.dataset.id; if(e.target.closest(".wish-btn")) { wishlist = wishlist.filter(x=>x!==id); saveWishlist(); renderWishlistPage(); showToast("💔 已移除"); } else if(e.target.closest(".add-from-wish")) { cart[id]=(cart[id]??0)+1; saveCart(); updateUI(); showToast("🛒 已加入！"); } };
}

// --- 6. 結帳與後台 ---
function setupCheckout(){
  $("#placeOrder")?.addEventListener("click", (e)=>{
    e.preventDefault();
    const name = $("#name").value; if(!name){ alert("請填寫資料"); return; }
    Object.entries(cart).forEach(([id, qty]) => trackStat(id, 'sales'));
    const items = Object.entries(cart).map(([id, qty]) => { const p = allProducts().find(x=>x.id===id); return p ? { title: p.title, qty, price: p.price, img: p.img } : null; }).filter(Boolean);
    const order = { orderNo: "MO"+Date.now(), name, items, date: new Date().toISOString(), grand: parseInt($("#grandTotal").textContent.replace(/\D/g,'')||0) };
    const orders = loadOrders(); orders.unshift(order); saveOrders(orders);
    cart = {}; saveCart(); updateUI(); $("#checkoutForm").hidden=true; $("#orderResult").hidden=false; $("#orderResult").innerHTML = `<div class="success">訂單已成立！</div><p>感謝您的購買。</p><a href="orders.html" class="btn">查看訂單</a>`;
  });
}

function setupSeller(){
  const form = $("#sellerForm"); if(!form) return;
  const sel = $("#s_cat"); if(sel) sel.innerHTML = CATS.map(c=>`<option value="${c.id}">${c.name}</option>`).join("");
  $("#s_submit")?.addEventListener("click", (e)=>{
    e.preventDefault();
    const title = $("#s_title").value.trim(); const price = parseInt($("#s_price").value,10); const cat = $("#s_cat").value;
    const img = $("#s_img").value.trim() || "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600&auto=format&fit=crop";
    if(!title || !(price>=0)){ alert("請填寫完整"); return; }
    const id = "u-" + Date.now().toString(36);
    const list = loadUserProducts(); list.unshift({ id, title, price, cat, img, description: $("#s_desc").value });
    saveUserProducts(list); $("#sellerForm").reset(); renderSellerList(); alert("已新增！");
  });
  function renderSellerList(){
    const host = $("#sellerList"); if(!host) return; const list = loadUserProducts();
    host.innerHTML = list.length ? list.map(p=>`<article class="card" data-id="${p.id}"><img src="${p.img}"><div class="content"><h3>${p.title}</h3><div class="price">${money.format(p.price)}</div><button class="btn danger del">刪除</button></div></article>`).join("") : `<p class="muted">無上架商品</p>`;
    host.onclick=(e)=>{ if(e.target.closest(".del")){ saveUserProducts(loadUserProducts().filter(x=>x.id!==e.target.closest(".card").dataset.id)); renderSellerList(); } };
  }
  renderSellerList();
}

function renderOrders(){
  const host = $("#ordersList"); if(!host) return; const orders = loadOrders();
  host.innerHTML = orders.length ? orders.map(o => `<article class="card" style="padding:1rem"><strong>${o.orderNo}</strong><br><span class="muted">${new Date(o.date).toLocaleString()}</span><div class="price">總計：${money.format(o.grand||0)}</div><ul style="margin:0.5rem 0;padding-left:1.2rem">${o.items.map(i=>`<li>${i.title} x ${i.qty}</li>`).join('')}</ul></article>`).join("") : "目前無訂單";
}

// --- 7. 全域更新 ---
function updateUI() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  if ($("#cartCount")) $("#cartCount").textContent = count;
  
  // 關鍵：每次更新 UI 時，都要重新渲染購物車內容，這樣打開小框框時才有東西
  const { subtotal, shipping, grand } = renderCartContent();
  $("#subtotal") && ($("#subtotal").textContent = money.format(subtotal));
  $("#shipping") && ($("#shipping").textContent = subtotal > 0 ? money.format(shipping) : "—");
  $("#grandTotal") && ($("#grandTotal").textContent = subtotal > 0 ? money.format(grand) : "—");
  
  const checkoutBtn = $("#goCheckout");
  if (checkoutBtn) { if (count === 0) { checkoutBtn.classList.add("disabled"); checkoutBtn.style.pointerEvents = "none"; checkoutBtn.style.opacity = "0.5"; } else { checkoutBtn.classList.remove("disabled"); checkoutBtn.style.pointerEvents = "auto"; checkoutBtn.style.opacity = "1"; } }
}
function trackStat(id, type) { if (!stats[id]) stats[id] = { views: 0, sales: 0 }; stats[id][type]++; saveStats(); }
function showToast(message) { const toast = document.createElement("div"); toast.className = "toast"; toast.textContent = message; document.body.appendChild(toast); setTimeout(() => toast.classList.add("fade-out"), 2000); setTimeout(() => toast.remove(), 2300); }

// --- 8. 啟動 (所有事情都準備好再開始) ---
document.addEventListener("DOMContentLoaded", () => {
  initHeader(); // 初始化按鈕事件
  renderHomeCats();
  initBannerSlider();
  renderCatalog();
  renderProductDetail();
  renderWishlistPage();
  setupSeller();
  setupCheckout();
  renderOrders();
  
  bindCartEvents(); // 綁定購物車內部的事件
  updateUI();       // 更新右上角數字與購物車內容
  
  const yr = $("#year"); if(yr) yr.textContent = new Date().getFullYear();
});
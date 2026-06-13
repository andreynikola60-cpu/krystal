/* ════════════════════════════════════════════
   КРИСТАЛ — общий скрипт (все страницы)
   ════════════════════════════════════════════ */

/* ── Шапка и футер вставляются на каждую страницу ── */
const PHONE_DISPLAY = "+7 (702) 000-00-00";
const PHONE_TEL = "tel:+77020000000";

function renderHeader(active) {
  const links = [
    ["index.html",    "Главная"],
    ["catalog.html",  "Каталог стёкол"],
    ["index.html#services", "Услуги"],
    ["contacts.html", "Контакты"],
  ];
  const menu = links.map(([href, label]) =>
    `<a href="${href}" class="${href === active ? "active" : ""}">${label}</a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
  <div class="topbar">
    <div class="container">
      <span>📍 Павлодар, ул. Кабдеша Нуркина, 114/1 · ежедневно 9:00–19:00</span>
      <a href="${PHONE_TEL}">${PHONE_DISPLAY}</a>
    </div>
  </div>
  <header class="site">
    <div class="container nav">
      <a class="logo" href="index.html">
        <svg class="logo-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 3 44 17 36 45H12L4 17 24 3Z" fill="#19a7ce"/>
          <path d="M24 3 44 17 24 24 4 17 24 3Z" fill="#9fd7e8"/>
          <path d="M24 24 44 17 36 45H24V24Z" fill="#0f7fa0"/>
        </svg>
        <span>КРИСТАЛ<small>автостёкла · Павлодар</small></span>
      </a>
      <nav class="menu" id="menu">${menu}</nav>
      <div class="nav-cta">
        <a class="phone" href="${PHONE_TEL}">${PHONE_DISPLAY}</a>
        <button class="btn btn-primary" onclick="openModal()">Обратный звонок</button>
        <button class="burger" onclick="document.getElementById('menu').classList.toggle('open')" aria-label="Меню">☰</button>
      </div>
    </div>
  </header>`);

  document.querySelectorAll("#menu a").forEach(a =>
    a.addEventListener("click", () => document.getElementById("menu").classList.remove("open")));
}

function renderFooter() {
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>КРИСТАЛ</h4>
          <p>Продажа, установка и замена автомобильных стёкол в Павлодаре. Ремонт сколов и трещин, полировка и тонировка.</p>
        </div>
        <div class="footer-nav">
          <h4>Навигация</h4>
          <a href="index.html">Главная</a>
          <a href="catalog.html">Каталог стёкол</a>
          <a href="index.html#services">Услуги</a>
          <a href="contacts.html">Контакты</a>
        </div>
        <div>
          <h4>Связаться</h4>
          <p><a href="${PHONE_TEL}">${PHONE_DISPLAY}</a><br>
          <a href="mailto:info@kristal-glass.kz">info@kristal-glass.kz</a><br>
          Павлодар, ул. Кабдеша Нуркина, 114/1</p>
        </div>
      </div>
      <div class="copy">
        <span>© «Кристал», 2026. Учебный сайт для практики.</span>
        <a href="#">Политика конфиденциальности</a>
      </div>
    </div>
  </footer>

  <div class="modal" id="modal">
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal()" aria-label="Закрыть">×</button>
      <div id="modalFields">
        <h3>Обратный звонок</h3>
        <p>Оставьте номер — перезвоним в течение 15 минут в рабочее время.</p>
        <input type="text" id="m-name" placeholder="Ваше имя">
        <input type="tel" id="m-phone" placeholder="+7 (___) ___-__-__">
        <button class="btn btn-primary" onclick="sendCall()">Жду звонка</button>
      </div>
      <div class="form-ok" id="modalOk">
        <b>Спасибо!</b>
        <p>Мы перезвоним вам в ближайшее время.</p>
      </div>
    </div>
  </div>

  <button class="to-top" id="toTop" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Наверх">↑</button>`);

  document.getElementById("modal").addEventListener("click", e => {
    if (e.target.id === "modal") closeModal();
  });
}

/* ── Модалка обратного звонка ── */
function openModal() {
  document.getElementById("modalFields").style.display = "block";
  document.getElementById("modalOk").style.display = "none";
  document.getElementById("modal").classList.add("open");
}
function closeModal() { document.getElementById("modal").classList.remove("open"); }
function sendCall() {
  if (!document.getElementById("m-phone").value.trim()) return;
  document.getElementById("modalFields").style.display = "none";
  document.getElementById("modalOk").style.display = "block";
  setTimeout(closeModal, 2200);
}
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ── Кнопка «наверх» ── */
window.addEventListener("scroll", () => {
  const b = document.getElementById("toTop");
  if (b) b.classList.toggle("show", window.scrollY > 600);
});

/* ── Анимация счётчиков ── */
function initCounters() {
  const counters = document.querySelectorAll(".stat b");
  if (!counters.length) return;
  const fmt = n => n.toLocaleString("ru-RU");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count, dur = 1400, t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3)))) + (p === 1 && target >= 1000 ? "+" : "");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: .5 });
  counters.forEach(c => io.observe(c));
}

/* ── Форма заявки на главной ── */
function sendOrder(e) {
  e.preventDefault();
  document.getElementById("formFields").style.display = "none";
  document.getElementById("formOk").style.display = "block";
  return false;
}

/* Предзаполнение формы из параметров URL (?car=...&service=...) */
function prefillOrderForm() {
  const car = getParamSafe("car"), service = getParamSafe("service");
  const fCar = document.getElementById("f-car");
  const fService = document.getElementById("f-service");
  if (car && fCar) fCar.value = car;
  if (service && fService) {
    [...fService.options].forEach(o => { if (o.text === service) fService.value = o.text; });
  }
  if ((car || service) && location.hash === "#order") {
    setTimeout(() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" }), 200);
  }
}
function getParamSafe(k) { return new URLSearchParams(location.search).get(k) || ""; }

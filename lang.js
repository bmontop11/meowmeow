// Версия комплекта файлов сайта (должна совпадать со style.css)
const SITE_VERSION = 3;

// Общий файл переводов для ВСЕХ страниц сайта.
// Чтобы изменить текст — правьте его здесь.
// Ключ (например "blog") совпадает с data-i18n="blog" в разметке.
// Если значение — список из трёх строк, это формы множественного числа
// (1 клиника / 2–4 клиники / 5+ клиник), {n} заменяется на число.

const TEXTS = {
  en: {
    title:   "mewo-meow-meow — your animal portal",
    tagline: "your animal portal",
    login:   "Log in",
    blog:    "blog",
    eshop:   "e-shop",
    vet:     "vet advices",
    welcome: "Welcome to",
    name:    "Cutest Zoo Portal!",
    d1:      "Discover helpful tips, adorable pets,",
    d2:      "and everything you need for a happy life",
    d3:      "with your furry friends!",
    explore: "Explore now",
    f1t: "Useful Tips",    f1s: "from experts",
    f2t: "Adorable Pets",  f2s: "for adoption",
    f3t: "Pet Shop",       f3s: "to spoil your pet",

    // ----- страница vet advices -----
    vtitle:   "Vet clinics map — mewo-meow-meow",
    vh1:      "Find a vet near you",
    vsub:     "Veterinary clinics across Slovakia and Czechia on one map.",
    vall:     "All",
    vsk:      "Slovakia",
    vcz:      "Czechia",
    vsearch:  "Search by name, city or street",
    vnear:    "Near me",
    vcount:   ["{n} clinic", "{n} clinics", "{n} clinics"],
    vloading: "Loading clinics…",
    verror:   "Could not load all clinics. Please check your internet connection.",
    vretry:   "Try again",
    vnone:    "No clinics found.",
    vunnamed: "Veterinary clinic",
    vphone:   "Phone",
    vweb:     "Website",
    vhours:   "Opening hours",
    v24:      "24/7 / emergency",
    vlocfail: "Could not get your location.",
    vlisthint:"The list shows clinics in the visible part of the map (up to {n}). Zoom in to see more.",
    vnote:    "Map data © OpenStreetMap contributors. Information may be incomplete — please call the clinic before visiting."
  },

  sk: {
    title:   "mewo-meow-meow — tvoj zvierací portál",
    tagline: "tvoj zvierací portál",
    login:   "Prihlásiť",
    blog:    "blog",
    eshop:   "e-shop",
    vet:     "rady veterinára",
    welcome: "Vitajte na",
    name:    "Najmilšom Zoo Portáli!",
    d1:      "Objavte užitočné tipy, rozkošné zvieratká",
    d2:      "a všetko, čo potrebujete pre šťastný život",
    d3:      "so svojimi chlpatými kamarátmi!",
    explore: "Preskúmať",
    f1t: "Užitočné tipy",  f1s: "od odborníkov",
    f2t: "Milé zvieratká",  f2s: "na adopciu",
    f3t: "Zverimex",        f3s: "rozmaznajte miláčika",

    vtitle:   "Mapa veterinárnych kliník — mewo-meow-meow",
    vh1:      "Nájdite veterinára vo svojom okolí",
    vsub:     "Veterinárne kliniky na Slovensku a v Česku na jednej mape.",
    vall:     "Všetky",
    vsk:      "Slovensko",
    vcz:      "Česko",
    vsearch:  "Hľadať podľa názvu, mesta alebo ulice",
    vnear:    "Pri mne",
    vcount:   ["{n} klinika", "{n} kliniky", "{n} klinik"],
    vloading: "Načítavam kliniky…",
    verror:   "Nepodarilo sa načítať všetky kliniky. Skontrolujte pripojenie na internet.",
    vretry:   "Skúsiť znova",
    vnone:    "Nenašli sa žiadne kliniky.",
    vunnamed: "Veterinárna klinika",
    vphone:   "Telefón",
    vweb:     "Web",
    vhours:   "Otváracie hodiny",
    v24:      "Nonstop / pohotovosť",
    vlocfail: "Nepodarilo sa zistiť vašu polohu.",
    vlisthint:"Zoznam ukazuje kliniky vo viditeľnej časti mapy (najviac {n}). Priblížte mapu a uvidíte ďalšie.",
    vnote:    "Údaje mapy © prispievatelia OpenStreetMap. Informácie môžu byť neúplné — pred návštevou kliniku radšej zavolajte."
  },

  cs: {
    title:   "mewo-meow-meow — tvůj zvířecí portál",
    tagline: "tvůj zvířecí portál",
    login:   "Přihlásit",
    blog:    "blog",
    eshop:   "e-shop",
    vet:     "rady veterináře",
    welcome: "Vítejte na",
    name:    "Nejmilejším Zoo Portálu!",
    d1:      "Objevte užitečné tipy, rozkošná zvířátka",
    d2:      "a vše, co potřebujete pro šťastný život",
    d3:      "se svými chlupatými kamarády!",
    explore: "Prozkoumat",
    f1t: "Užitečné tipy",  f1s: "od odborníků",
    f2t: "Milá zvířátka",  f2s: "k adopci",
    f3t: "Zvěřimex",       f3s: "rozmazlete mazlíčka",

    vtitle:   "Mapa veterinárních klinik — mewo-meow-meow",
    vh1:      "Najděte veterináře ve svém okolí",
    vsub:     "Veterinární kliniky na Slovensku a v Česku na jedné mapě.",
    vall:     "Všechny",
    vsk:      "Slovensko",
    vcz:      "Česko",
    vsearch:  "Hledat podle názvu, města nebo ulice",
    vnear:    "Blízko mě",
    vcount:   ["{n} klinika", "{n} kliniky", "{n} klinik"],
    vloading: "Načítám kliniky…",
    verror:   "Nepodařilo se načíst všechny kliniky. Zkontrolujte připojení k internetu.",
    vretry:   "Zkusit znovu",
    vnone:    "Nebyly nalezeny žádné kliniky.",
    vunnamed: "Veterinární klinika",
    vphone:   "Telefon",
    vweb:     "Web",
    vhours:   "Otevírací doba",
    v24:      "Nonstop / pohotovost",
    vlocfail: "Nepodařilo se zjistit vaši polohu.",
    vlisthint:"Seznam ukazuje kliniky v zobrazené části mapy (nejvýše {n}). Přibližte mapu a uvidíte další.",
    vnote:    "Data mapy © přispěvatelé OpenStreetMap. Informace mohou být neúplné — před návštěvou raději klinice zavolejte."
  }
};

const DEFAULT_LANG = "en";   // сайт открывается на английском

// подпись и флаг для каждого языка
const LANGS = {
  en: { code: "ENG", flag: "flag-en", locale: "en-GB" },
  sk: { code: "SK",  flag: "flag-sk", locale: "sk-SK" },
  cs: { code: "CZ",  flag: "flag-cz", locale: "cs-CZ" }
};

let currentLang = DEFAULT_LANG;

// Получить текст по ключу: t("blog"), t("vcount", { n: 5 })
function t(key, vars) {
  let value = (TEXTS[currentLang] || {})[key];
  if (value === undefined) value = TEXTS[DEFAULT_LANG][key];
  if (Array.isArray(value)) {
    const n = vars && typeof vars.n === "number" ? vars.n : 0;
    let idx = 2;                                   // 5 и больше
    if (n === 1) idx = 0;
    else if (n >= 2 && n <= 4 && currentLang !== "en") idx = 1;
    else if (currentLang === "en") idx = 1;        // в английском: 1 clinic / N clinics
    value = value[idx];
  }
  value = String(value === undefined ? key : value);
  if (vars) {
    Object.keys(vars).forEach(function (k) {
      value = value.split("{" + k + "}").join(String(vars[k]));
    });
  }
  return value;
}

function setLang(lang) {
  if (!TEXTS[lang]) lang = DEFAULT_LANG;
  currentLang = lang;
  const dict = TEXTS[lang];

  document.documentElement.lang = lang;
  const titleKey = (document.body && document.body.dataset.title) || "title";
  document.title = dict[titleKey] || dict.title;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const value = dict[el.getAttribute("data-i18n")];
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const value = dict[el.getAttribute("data-i18n-placeholder")];
    if (typeof value === "string") el.setAttribute("placeholder", value);
  });

  // показываем в кнопке выбранный язык, а в списке прячем его
  const info = LANGS[lang];
  document.getElementById("langFlag").innerHTML = '<use href="#' + info.flag + '"/>';
  document.getElementById("langCode").textContent = info.code;
  document.querySelectorAll("#langList [data-item]").forEach(function (li) {
    li.hidden = (li.dataset.item === lang);
  });

  try { localStorage.setItem("lang", lang); } catch (e) {}

  // сообщаем остальным скриптам (например, карте), что язык сменился
  window.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}

// открыть / закрыть список языков
const langBox  = document.getElementById("lang");
const langBtn  = document.getElementById("langBtn");
const langList = document.getElementById("langList");

function toggleList(open) {
  langList.hidden = !open;
  langBox.classList.toggle("open", open);
  langBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

langBtn.addEventListener("click", function () { toggleList(langList.hidden); });

langList.querySelectorAll("[data-lang]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setLang(btn.dataset.lang);
    toggleList(false);
    langBtn.focus();
  });
});

document.addEventListener("click", function (e) {
  if (!langBox.contains(e.target)) toggleList(false);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { toggleList(false); langBtn.focus(); }
});

// Если человек уже выбирал язык раньше — вспоминаем его, иначе английский.
let savedLang = DEFAULT_LANG;
try { savedLang = localStorage.getItem("lang") || DEFAULT_LANG; } catch (e) {}
setLang(savedLang);

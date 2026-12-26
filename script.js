(function () {
  "use strict";

  // Polski jest w HTML. Angielski opis stoi obok, w atrybucie data-en.
  // Wpis bez data-en zostaje po polsku. Daty i przyciski tłumaczą się same.
  var KEY = "daily-apps-lang";
  var WORDS = { "Otwórz": "Open", "Kod": "Code" };
  var MONTHS = {
    stycznia: "January", lutego: "February", marca: "March", kwietnia: "April",
    maja: "May", czerwca: "June", lipca: "July", sierpnia: "August",
    "września": "September", "października": "October", listopada: "November", grudnia: "December"
  };

  var button = document.getElementById("lang");
  var items = [];

  function english(el, text) {
    if (el.dataset.en) return el.dataset.en;
    if (el.className === "date") {
      return text.replace(/[^\s\d]+/, function (month) { return MONTHS[month] || month; });
    }
    return WORDS[text] || text;
  }

  document.querySelectorAll("title, meta[data-en], h1, h2, main p, .links a").forEach(function (el) {
    var attr = el.tagName === "META" ? "content" : "textContent";
    var text = el[attr].trim();
    items.push({ el: el, attr: attr, pl: text, en: english(el, text) });
  });

  function show(lang) {
    document.documentElement.lang = lang;
    items.forEach(function (item) {
      if (item.en !== item.pl) item.el[item.attr] = item[lang];
      // Nazwy aplikacji i wpisy bez tłumaczenia czytnik ekranu ma czytać po polsku.
      else if (lang === "en") item.el.lang = "pl";
      else item.el.removeAttribute("lang");
    });
    button.textContent = lang === "en" ? "Polski" : "English";
    button.lang = lang === "en" ? "pl" : "en";
  }

  button.addEventListener("click", function () {
    var next = document.documentElement.lang === "en" ? "pl" : "en";
    show(next);
    try { localStorage.setItem(KEY, next); } catch (error) { /* prywatny tryb */ }
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (error) { /* prywatny tryb */ }
  if (saved === "en") show("en");
  button.hidden = false;
})();

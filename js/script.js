// zakladki
function pokazStrone() {
  var nazwa = location.hash.replace("#", "");
  if (nazwa == "") nazwa = "start";

  var strony = document.querySelectorAll(".page");
  for (var i = 0; i < strony.length; i++) {
    strony[i].classList.remove("widoczna");
  }
  var strona = document.getElementById("page-" + nazwa);
  if (strona) strona.classList.add("widoczna");
  else document.getElementById("page-start").classList.add("widoczna");

  var linki = document.querySelectorAll("nav a");
  for (var i = 0; i < linki.length; i++) {
    linki[i].classList.toggle("aktywny", linki[i].dataset.tab == nazwa);
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", pokazStrone);
pokazStrone();


// filtr wymagan
var wybranyTyp = "";

function filtrujWymagania() {
  var tekst = document.getElementById("szukaj").value.toLowerCase();
  var wiersze = document.querySelectorAll("#wymagania tr[data-typ]");
  for (var i = 0; i < wiersze.length; i++) {
    var w = wiersze[i];
    var pasujeTyp = wybranyTyp == "" || w.dataset.typ == wybranyTyp;
    var pasujeTekst = w.innerText.toLowerCase().includes(tekst);
    w.style.display = pasujeTyp && pasujeTekst ? "" : "none";
  }
}

var przyciskiTypu = document.querySelectorAll("[data-typ]");
for (var i = 0; i < przyciskiTypu.length; i++) {
  if (przyciskiTypu[i].tagName != "BUTTON") continue;
  przyciskiTypu[i].addEventListener("click", function () {
    var wszystkie = document.querySelectorAll("button[data-typ]");
    for (var j = 0; j < wszystkie.length; j++) wszystkie[j].classList.remove("wlaczony");
    this.classList.add("wlaczony");
    wybranyTyp = this.dataset.typ;
    filtrujWymagania();
  });
}
document.getElementById("szukaj").addEventListener("input", filtrujWymagania);


// instrukcja krok po kroku
var rola = "uczen";
var krok = 0;

function pokazKrok() {
  var lista = document.getElementById("kroki-" + rola);
  var kroki = lista.querySelectorAll("li");
  if (krok >= kroki.length) krok = 0;
  if (krok < 0) krok = 0;

  for (var i = 0; i < kroki.length; i++) {
    kroki[i].classList.toggle("teraz", i == krok);
  }

  // pokaz ekran w makiecie
  var ekrany = document.querySelectorAll(".ekran");
  for (var i = 0; i < ekrany.length; i++) ekrany[i].classList.remove("widoczna");
  var ekran = document.getElementById("ekran-" + kroki[krok].dataset.ekran);
  ekran.classList.add("widoczna");

  // zaznacz gdzie kliknac
  var stare = document.querySelectorAll(".zaznacz");
  for (var i = 0; i < stare.length; i++) stare[i].classList.remove("zaznacz");
  var element = ekran.querySelector('[data-hl="' + kroki[krok].dataset.hl + '"]');
  if (element) element.classList.add("zaznacz");

  document.getElementById("dalej").innerText = krok == kroki.length - 1 ? "Od nowa" : "Dalej";
}

var wszystkieKroki = document.querySelectorAll(".kroki li");
for (var i = 0; i < wszystkieKroki.length; i++) {
  wszystkieKroki[i].addEventListener("click", function () {
    var lista = this.parentElement.querySelectorAll("li");
    krok = Array.from(lista).indexOf(this);
    pokazKrok();
  });
}

document.getElementById("dalej").addEventListener("click", function () {
  krok++;
  pokazKrok();
});
document.getElementById("wstecz").addEventListener("click", function () {
  krok--;
  pokazKrok();
});

var przyciskiRoli = document.querySelectorAll("button[data-rola]");
for (var i = 0; i < przyciskiRoli.length; i++) {
  przyciskiRoli[i].addEventListener("click", function () {
    for (var j = 0; j < przyciskiRoli.length; j++) przyciskiRoli[j].classList.remove("wlaczony");
    this.classList.add("wlaczony");
    rola = this.dataset.rola;
    document.getElementById("kroki-uczen").hidden = rola != "uczen";
    document.getElementById("kroki-nauczyciel").hidden = rola != "nauczyciel";
    krok = 0;
    pokazKrok();
  });
}
pokazKrok();


// schemat architektury
var bloki = document.querySelectorAll(".blok");
for (var i = 0; i < bloki.length; i++) {
  bloki[i].addEventListener("click", function () {
    for (var j = 0; j < bloki.length; j++) bloki[j].classList.remove("wybrany");
    this.classList.add("wybrany");
    document.getElementById("opis-bloku").innerText = this.dataset.opis;
  });
}


// api ze swietami
document.getElementById("swieta").addEventListener("click", function () {
  var lista = document.getElementById("lista-swiat");
  lista.innerHTML = "<li>ładowanie...</li>";

  fetch("https://date.nager.at/api/v3/PublicHolidays/2026/PL")
    .then(function (odp) {
      return odp.json();
    })
    .then(function (dane) {
      lista.innerHTML = "";
      for (var i = 0; i < dane.length; i++) {
        var li = document.createElement("li");
        li.innerText = dane[i].date + " - " + dane[i].localName;
        lista.appendChild(li);
      }
    })
    .catch(function () {
      lista.innerHTML = "<li>nie udało się pobrać (brak internetu?)</li>";
    });
});

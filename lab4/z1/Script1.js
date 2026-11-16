
    const lista = document.getElementById("lista");
    const sazetak = document.getElementById("sazetak");
    const resetDugme = document.getElementById("reset");
    const stavke = lista.querySelectorAll("li");


    function prikaziStavku(li, zavrsena) {
        li.classList.toggle("zavrseno", zavrsena);
    li.querySelector(".status").textContent = zavrsena ? "✔ završeno" : "✘ nezavršeno";
    li.querySelector("button").textContent = zavrsena ? "Vrati" : "Završi";
    }


    function osvjeziSazetak() {
      const zavrseno = lista.querySelectorAll("li.zavrseno").length;
    sazetak.textContent = "Završeno: " + zavrseno + " od " + stavke.length;
    }


    lista.addEventListener("click", function (e) {
      const li = e.target.closest("li");
    if (!li) return;
    prikaziStavku(li, !li.classList.contains("zavrseno"));
    osvjeziSazetak();
    });

    resetDugme.addEventListener("click", function () {
        stavke.forEach(function (li) { prikaziStavku(li, false); });
    osvjeziSazetak();
    });


    stavke.forEach(function (li) {prikaziStavku(li, false); });
    osvjeziSazetak();


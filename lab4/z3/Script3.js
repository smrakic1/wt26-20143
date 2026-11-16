const forma = document.getElementById("forma");
const nazivUnos = document.getElementById("naziv");
const iznosUnos = document.getElementById("iznos");
const greska = document.getElementById("greska");
const tijelo = document.getElementById("tijelo");
const zbirNaziv = document.getElementById("zbirNaziv");
const zbirIznos = document.getElementById("zbirIznos");

function osvjeziZbir() {
    const redovi = tijelo.rows;
    let zbir = 0;
    for (let i = 0; i < redovi.length; i++) {
        zbir += Number(redovi[i].dataset.iznos);
    }
    zbirNaziv.textContent = "Ukupno (stavki: " + redovi.length + ")";
    zbirIznos.textContent = zbir.toFixed(2);
}

forma.addEventListener("submit", function (e) {
    e.preventDefault();

    const naziv = nazivUnos.value.trim();
    const iznosTekst = iznosUnos.value.trim().replace(",", ".");
    const iznos = Number(iznosTekst);

   
    if (naziv === "") {
        greska.textContent = "Naziv ne smije biti prazan.";
        return;
    }
    if (iznosTekst === "" || !Number.isFinite(iznos)) {
        greska.textContent = "Iznos mora biti broj.";
        return;
    }
    if (iznos < 0) {
        greska.textContent = "Iznos ne smije biti negativan.";
        return;
    }

    greska.textContent = "";

 
    const red = tijelo.insertRow(-1);
    red.dataset.iznos = iznos.toFixed(2);
    red.insertCell(0).textContent = naziv;
    const celija = red.insertCell(1);
    celija.textContent = iznos.toFixed(2);
    celija.className = "iznos";

    osvjeziZbir();
    forma.reset();
    nazivUnos.focus();
});

osvjeziZbir();
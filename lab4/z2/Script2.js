

    const naslov = document.getElementById("naslov");
    const tekst = document.getElementById("tekst");
    const kategorija = document.getElementById("kategorija");
    const greska = document.getElementById("greska");
    const pregled = document.getElementById("pregled");
    const oznaka = document.getElementById("oznaka");
    const pNaslov = document.getElementById("pNaslov");
    const pTekst = document.getElementById("pTekst");

    const NAZIVI = {vazno: "Važno", opce: "Opća informacija" };

    function prikaziGresku(poruka) {
        greska.textContent = poruka;
    greska.hidden = false;
    }

    function ocistiGresku() {
        greska.textContent = "";
    greska.hidden = true;
    }

    function prazanPregled() {
        pregled.className = "";
    oznaka.textContent = "Nema pregleda";
    pNaslov.textContent = "";
    pTekst.textContent = "Popunite formu i kliknite na „Pregled“.";
    }

    document.getElementById("dugmePregled").addEventListener("click", function () {
      const n = naslov.value.trim();
    const t = tekst.value.trim();


    const greske = [];
    if (n === "") greske.push("Naslov ne smije biti prazan.");
    if (t === "") greske.push("Tekst obavijesti ne smije biti prazan.");
      if (greske.length > 0) {
        prikaziGresku(greske.join(" "));
    return;
      }

 
    ocistiGresku();
    const k = kategorija.value;
    pregled.className = k;                
    oznaka.textContent = NAZIVI[k];
    pNaslov.textContent = n;              
    pTekst.textContent = t;
    });

    document.getElementById("dugmeReset").addEventListener("click", function () {
        document.getElementById("forma").reset();
    ocistiGresku();
    prazanPregled();
    });

    prazanPregled();
    ocistiGresku();

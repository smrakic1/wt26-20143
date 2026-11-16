
function izracunaj() {
    var unos = document.getElementById("radius").value.replace(",", ".");
    var r = parseFloat(unos);

    if (isNaN(r) || r < 0) {
        alert("Unesite ispravan (nenegativan) broj za radius!");
        document.getElementById("volume").value = "0.0000";
        return;
    }

    var v = (4 / 3) * Math.PI * Math.pow(r, 3);
    document.getElementById("volume").value = v.toFixed(4);
}

function prebaci(id) {
    var podstablo = document.getElementById("" + id);
    var znak = document.getElementById("znak-" + id);

    if (podstablo.style.display === "block") {
        podstablo.style.display = "none";
        znak.innerHTML = "+";
    } else {
        podstablo.style.display = "block";
        znak.innerHTML = "-";
    }
}

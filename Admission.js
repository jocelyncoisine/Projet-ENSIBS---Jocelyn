function AffichageTexte() {
document.getElementById("myfooterJS").innerHTML = "L'ENSIBS devient la 5ème école associée au réseau Polytech";
}

function Retrouveznous() {
document.getElementById("MyfooterJS2").style.fontSize = "35px";
document.getElementById("MyfooterJS2").style.color = "black";
document.getElementById("MyfooterJS2").style.backgroundColor = "lightblue";
document.getElementById("MyfooterJS2").innerHTML = "Adresse : 17 Bd Flandres Dunkerque 1940, 56100 Lorient";
}

function Dateactuelle() {
document.getElementById("section").textContent = new Date().toLocaleString("fr-FR", 
    {weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"});
}
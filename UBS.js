document.addEventListener("DOMContentLoaded", () => {
 
    const descriptions = {
        "droit.jpg": "Photo de la fac de droit",
        "iae.jpeg": "L'IAE Bretagne Sud propose une offre de formation diversifiee, allant de la 1ère année de Licence au Doctorat, en adequation avec les besoins des entreprises, pour preparer les managers de demain.",
        "ensibs_lorient.jpg": "Photo de l'ENSIBS de Lorient",
        "iut vannes.jpg": "Photo de l'IUT de Vannes",
        "lettres.jpg": "Photo de la fac de lettres",
        "pontivy.jpg": "Photo de l'IUT de Pontivy",
        "sciences.jpg": "Photo de la fac de sciences"
    };
 
    const zone = document.getElementById("description-text");
 
    document.addEventListener("click", (e) => {
        const nom = e.target.getAttribute("src");
        zone.textContent = descriptions[nom] || "Aucune description disponible.";
    });
});
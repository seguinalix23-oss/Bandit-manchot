// On définit les variables relatives aux rouleaux
const possibilites = ["$", "$$", "$$$", "7", "77", "777", "7", "7", "77"];

// Génération de l'index aléatoire
function tirerSymbole() {
    const index = Math.floor(Math.random() * possibilites.length);
    return possibilites[index];
}

// Récupération des éléments HTML (en dehors de la fonction pour la performance)
const btn = document.getElementById("boutonJouer");
const rouleau1 = document.getElementById("resultat1");
const rouleau2 = document.getElementById("resultat2");
const rouleau3 = document.getElementById("resultat3");
const zoneMessage = document.getElementById("message");



// On lie le clic bouton pour déclencher le tirage
btn.addEventListener("click", function() {
    
    // 1. Désactiver le bouton immédiatement pour éviter le spam
    btn.disabled = true;
    
    // 2. On tire les symboles (cachés en mémoire pour l'instant)
    const resultat1 = tirerSymbole();
    const resultat2 = tirerSymbole();
    const resultat3 = tirerSymbole();

    const sonJackpot = new Audio ("slot_jackpot.mp3")

    // 3. On prépare le visuel
    zoneMessage.textContent = "Le tirage est en cours...";
    rouleau1.classList.add("en-train-de-tourner");
    rouleau2.classList.add("en-train-de-tourner");
    rouleau3.classList.add("en-train-de-tourner");

    // 4. On arrête les rouleaux l'un après l'autre
    // Rouleau 1
    setTimeout(function() {
        rouleau1.classList.remove("en-train-de-tourner");
        rouleau1.textContent = resultat1;
    }, 1000);

    // Rouleau 2
    setTimeout(function() {
        rouleau2.classList.remove("en-train-de-tourner");
        rouleau2.textContent = resultat2;
    }, 1500);

    // Rouleau 3
    setTimeout(function() {
        rouleau3.classList.remove("en-train-de-tourner");
        rouleau3.textContent = resultat3;
    }, 2000);

    // 5. On affiche le message final après l'arrêt du dernier rouleau
    setTimeout(function() {
        btn.disabled = false; // Réactivation du bouton

        if (resultat1 === resultat2 && resultat1 === resultat3) {
            if (resultat1 === "$$$") {
                sonJackpot.play();
                zoneMessage.textContent = "Jackpot ! Vous avez gagné 1 000 000$ !";
            } else if (resultat1 === "777") {
                zoneMessage.textContent = "Mini-Jackpot ! Vous avez gagné 10 000$ !";
            } else if (resultat1 === "$$" || resultat1 === "77") {
                zoneMessage.textContent = "Bravo ! Vous avez gagné 1 000$ !";
            } else {
                zoneMessage.textContent = "Pas mal ! Vous avez gagné 10$ !";
            }
        } else {
            zoneMessage.textContent = "Vous avez perdu. Retentez votre chance.";
        }
    }, 2100); 
});
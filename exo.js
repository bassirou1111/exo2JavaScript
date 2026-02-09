// ======================
// Données de base
// ======================
let solde = 10000;

const menus = [
    "Dépôt",
    "Retrait",
    "Vérifier le solde",
    "Quitter le programme"
];

let etat = "menu"; // état courant du programme

// ======================
// Fonctions
// ======================

// Affichage du menu
function afficherMenu() {
    console.log("\nBIENVENU DANS VOTRE AGENCE DE TRANSFERT D'ARGENT\n");
    console.log("-----****----***********----****-----\n");

    for (let i = 0; i < menus.length; i++) {
        console.log(`${i + 1} - ${menus[i]}`);
    }

    console.log("\n-----****----***********----****-----\n");
    process.stdout.write("Choisissez votre menu (1-4): ");
}

// Dépôt
function effectuerDepot(montant) {
    if (isNaN(montant) || montant <= 0) {
        console.log("❌ Montant invalide !");
        return;
    }

    solde += montant;
    console.log(`✅ Dépôt réussi : ${montant} FCFA`);
    console.log(` Nouveau solde : ${solde.toLocaleString("fr-FR")} FCFA`);
}

// Retrait
function effectuerRetrait(montant) {
    if (isNaN(montant) || montant <= 0) {
        console.log("❌ Montant invalide !");
        return;
    }

    if (montant > solde) {
        console.log(`❌ Solde insuffisant ! Solde actuel : ${solde} FCFA`);
        return;
    }

    solde -= montant;
    console.log(`✅ Retrait réussi : ${montant} FCFA`);
    console.log(` Nouveau solde : ${solde.toLocaleString("fr-FR")} FCFA`);
}

// Vérification du solde
function verifierSolde() {
    console.log(` Votre solde actuel est : ${solde.toLocaleString("fr-FR")} FCFA`);
}

// Quitter l'application
function quitterApplication() {
    console.log("\n-----****----***********----****-----");
    console.log(" MERCI D'AVOIR UTILISÉ NOTRE SERVICE ");
    console.log(" À BIENTÔT DANS NOTRE AGENCE ");
    console.log("-----****----***********----****-----\n");

    process.stdin.pause();
    process.exit(0);
}

// ======================
// Démarrage
// ======================
afficherMenu();

// ======================
// Gestion unique du clavier
// ======================
process.stdin.on("data", (data) => {
    const input = data.toString().trim();

    if (etat === "menu") {
        if (input === "1") {
            etat = "depot";
            process.stdout.write("Entrez le montant à déposer (FCFA): ");
        }
        else if (input === "2") {
            etat = "retrait";
            process.stdout.write("Entrez le montant à retirer (FCFA): ");
        }
        else if (input === "3") {
            verifierSolde();
            afficherMenu();
        }
        else if (input === "4") {
            quitterApplication();
        }
        else {
            console.log("❌ Choix invalide !");
            afficherMenu();
        }
    }

    else if (etat === "depot") {
        effectuerDepot(parseFloat(input));
        etat = "menu";
        afficherMenu();
    }

    else if (etat === "retrait") {
        effectuerRetrait(parseFloat(input));
        etat = "menu";
        afficherMenu();
    }
});

// ======================
// Gestion Ctrl + C
// ======================
process.on("SIGINT", () => {
    console.log("\n Fermeture de l'application...");
    quitterApplication();
});

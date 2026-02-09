




let solde = 10000;
const menus = [
    "Dépôt",
    "Retrait",
    "Vérifier le solde",
    "Quitter le programme"
];

// Fonction pour afficher le menu
function afficherMenu() {
    console.log()
    console.log("BIENVENU DANS VOTRE AGENCE DE TRANSFERT D'ARGENT ");
    console.log()
    console.log("-----****----***********----****-----");
    console.log()
    for (let index = 0; index < menus.length; index++) {
        console.log(`${index + 1} - ${menus[index]}`);
    }
    console.log()
    console.log("-----****----***********----****-----");
    console.log()
    process.stdout.write("Choisissez votre menu (1-4): ");
    
    
}

// Fonction pour effectuer un dépôt
function effectuerDepot(montant) {
    if (isNaN(montant) || montant <= 0) {
        console.log(" Montant invalide ! Le montant doit être un nombre positif.");
        return false;
    }

    solde += montant;
    console.log(` Dépôt réussi ! ${montant} FCFA ont été ajoutés à votre compte.`);
    console.log(` Nouveau solde: ${solde} FCFA`);
    return true;
}

// Fonction pour effectuer un retrait
function effectuerRetrait(montant) {
    if (isNaN(montant) || montant <= 0) {
        console.log(" Montant invalide ! Le montant doit être un nombre positif.");
        return false;
    }

    if (montant > solde) {
        console.log(` Solde insuffisant ! Vous avez seulement ${solde} FCFA.`);
        return false;
    }

    solde -= montant;
    console.log(` Retrait réussi ! ${montant} FCFA ont été retirés de votre compte.`);
    console.log(` Nouveau solde: ${solde} FCFA`);
    return true;
}

// Fonction pour vérifier le solde
function verifierSolde() {
    console.log(` Votre solde actuel est: ${solde} FCFA`);
}

// Fonction pour quitter l'application
function quitterApplication() {
    console.log()
    console.log("-----****----***********----****-----");
    console.log()
    console.log("  MERCI D'AVOIR UTILISÉ NOTRE SERVICE  À BIENTÔT DANS NOTRE AGENCE ");
    console.log()
    console.log("-----****----***********----****-----");
    console.log()

    process.exit(0);
}



// Gestion des choix de l'utilisateur
function gererChoix(choix) {
    if (choix === '1') {
        process.stdout.write(" Entrez le montant à déposer (en FCFA): ");
        process.stdin.once('data', (data) => {
            const montant = parseFloat(data.toString().trim());
            effectuerDepot(montant);
            setTimeout(afficherMenu, 1000);
        });
    }
    else if (choix === '2') {
        process.stdout.write(" Entrez le montant à retirer (en FCFA): ");
        process.stdin.once('data', (data) => {
            const montant = parseFloat(data.toString().trim());
            effectuerRetrait(montant);
            setTimeout(afficherMenu, 1000);
        });
    }
    else if (choix === '3') {
        verifierSolde();
        setTimeout(afficherMenu, 1000);
    }
    else if (choix === '4') {
        quitterApplication();
    }
    else {
        console.log(" Choix invalide ! Veuillez choisir un nombre entre 1 et 4.");
        setTimeout(afficherMenu, 1000);
    }
}

// Démarrer l'application
afficherMenu();

process.stdin.on("data", (data) => {
    const choix = data.toString().trim();
    gererChoix(choix);
});

// Gestion de la fermeture avec Ctrl+C
process.on('SIGINT', () => {
    console.log("Fermeture de l'application...");
    quitterApplication();
});
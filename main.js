

let solde = 10000
const menus = [
    "depots",
    "retrait",
    "solde",
    "quitter le programme"
]
console.log(` Bienvenu dans votre agence de transfert d'argent`)
for (let index = 0; index < menus.length; index++) {
    console.log(`${index + 1} - ${menus[index]} `)

}
process.stdout.write("choisissez votre menu: ")
process.stdin.on("data", (data) => {
    const choice = data.toString().trim()
    console.log(choice)
    if (choice == 1) {
        console.log(depots)
        process.exit()
    }
})

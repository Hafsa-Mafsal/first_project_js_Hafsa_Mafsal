while (true) {
    let choice = prompt(
        "1 - Sign up\n" +
        "2 - Login\n" +
        "3 - Change password\n" +
        "Enter your choice:"
    );

    if (choice === "1") {
        console.log("Sign up");

    } else if (choice === "2") {
        console.log("Login");

    } else if (choice === "3") {
        console.log("Change password");

    } else if (choice === "exit") {
        continue;

    } else {
        console.log("Invalid choice");
    }
}
let dataBase = [];

function checkName() {
    while (true) {
        let name = prompt("Enter votre nom et prenom:");

        name = name.trim();

        if (name.replaceAll(" ", "").length < 5) {
            alert("Name must contain at least 5 characters");

        } else if (!/^[a-zA-Z ]+$/.test(name)) {
            alert("Name must contain only letters");

        } else {
            name = name.toLowerCase();

            name = name.split(" ").map(word =>word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
            return name;
        }}}



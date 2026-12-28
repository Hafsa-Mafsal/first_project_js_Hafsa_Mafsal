while (true) {
    let choice = prompt(
        "1 - Sign up\n" +
        "2 - Login\n" +
        "3 - Change password\n" +
        "Enter your choice:"
    );

    if (choice === "1") {
        signUp();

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


function signUp() {
    let dataBase = [];
    let name, email, age, password, password_confirmed;
    while (true) {
        name = prompt("Entre votre nom et prenom:");

        name = name.trim();

        if (name.replaceAll(" ", "").length < 5) {
            alert("Name must contain at least 5 characters");

        } else if (!/^[a-zA-Z ]+$/.test(name)) {
            alert("Name must contain only letters");

        } else {
            name = name.toLowerCase();

            name = name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
            return name;

        } break;
    }

    while (true) {
        age = prompt("Enter your age:");

        if (age === "exit" || age === null) {
            return;
        }

        if (/\s/.test(age)) {
            alert("Age must not contain spaces");

        } else if (age.length === 0 || age.length >= 3) {
            alert("Invalid age");

        } else if (!/^[0-9]+$/.test(age)) {
            alert("Age must contain only digits");

        } else {
            age = Number(age);
        } break;
    }

    while (true) {
        email = prompt("Entre votre email:")
        email = email.trim().toLowerCase();

        if (/\s/.test(email)) {
            alert("Email must not contain spaces");

        } else if (email.length < 10) {
            alert("Email must contain at least 10 characters");

        } else if (email.split("@").length !== 2) {
            alert("Email must contain exactly one @");

        } else if (dataBase.some(user => user.email === email)) {
            alert("Email already exists");

        } else {
            break;  
        }
    }


    let user = {
        name: name,
        email: email,
        age: age,
        password: password
    };
        dataBase.push(user);

    alert("Account created successfully!");

    console.log(dataBase);
}









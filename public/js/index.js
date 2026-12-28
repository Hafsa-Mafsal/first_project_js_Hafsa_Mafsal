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
        login();

    } else if (choice === "3") {
        changePassword();

    } else if (choice === "exit") {
        continue;

    } else {
        console.log("Invalid choice");
    }
}


function signUp() {
    let dataBase = [];
    let name, email, age, password, password_confirme, balance;
    while (true) {
        name = prompt("Entre votre nom et prenom:");

        name = name.trim();

        if (name.replaceAll(" ", "").length < 5) {
            alert("Name must contain at least 5 characters");
            continue;

        } else if (!/^[a-zA-Z ]+$/.test(name)) {
            alert("Name must contain only letters");
            continue;

        } else {
            name = name.toLowerCase();

            name = name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

            break;
        }
    }

    while (true) {
        age = prompt("Entre votre age:");

        if (/\s/.test(age)) {
            alert("Age must not contain spaces");
            continue;
        } else if (age.length === 0 || age.length >= 3) {
            alert("Invalid age");
            continue;
        } else if (!/^[0-9]+$/.test(age)) {
            alert("Age must contain only digits");
            continue;
        } else {
            age = Number(age);
        } break;
    }

    while (true) {
        email = prompt("Entre votre email:")
        email = email.trim().toLowerCase();

        if (/\s/.test(email)) {
            alert("Email must not contain spaces");
            continue;
        } else if (email.length < 10) {
            alert("Email must contain at least 10 characters");
            continue;
        } else if (email.split("@").length !== 2) {
            alert("Email must contain exactly one @");
            continue;
        } else if (dataBase.some(user => user.email === email)) {
            alert("Email already exists");
            continue;
        } else {
            break;
        }
    }

    while (true) {
        password = prompt("Entre votre password:");
        password = password.trim();

        if (/\s/.test(password)) {
            alert("Password must not contain spaces");

        } else if (password.length < 7) {
            alert("Password must contain at least 7 characters");

        } else if (!/[@#\-+*\/]/.test(password)) {
            alert("Password must contain a special character");

        } else {
            break;
        }
    }

    password_confirme = prompt("Confirme votre password:");
    if (password_confirme !== password) {
        alert("Passwords do not match. U're blocked!");
        return;
    }

    while (true) {
        balance = prompt("Enter your initial balance in DH:");

        if (balance === "exit" || balance === null) {
            return;
        }

        if (balance.trim() === "" ||
            !Number.isFinite(Number(balance)) ||
            Number(balance) < 0) {

            alert("Invalid balance");
            continue;
        }

        balance = Number(balance);

        break;
    }

    let user = {
        name: name,
        email: email,
        age: age,
        password: password,
        balance: balance,
        history: []
    };
    dataBase.push(user);

    alert("Account created successfully!");

    console.log(dataBase);
}


function login() {
    let email, password, currentUser;

    while (true) {
        email = prompt("Enter your email:");

        email = email.trim().toLowerCase();

        currentUser = dataBase.find(user => user.email === email);

        if (currentUser === undefined) {
            alert("Email not found");
            continue;
        }

        break;
    }

    while (true) {
        password = prompt("Enter your password:");

        if (password === "exit" || password === null) {
            return;
        }

        if (password !== currentUser.password) {
            alert("Incorrect password");
            continue;
        }
        break;
    }
    alert("Mrhba biiiiiiiiiiik a " + currentUser.name);

    bankServices(currentUser);
}


function changePassword() {

    let email, currentUser, newPassword, confirmation;


    while (true) {
        email = prompt("Enter your existing email:");
        email = email.trim().toLowerCase();

        currentUser = dataBase.find(user => user.email === email);

        if (currentUser === undefined) {
            alert("Email not found");
            continue;
        }

        break;
    }


    while (true) {
        newPassword = prompt("Enter your new password:");

        newPassword = newPassword.trim();

        if (/\s/.test(newPassword)) {
            alert("Password must not contain spaces");
            continue;
        }

        if (newPassword.length < 7) {
            alert("Password must contain at least 7 characters");
            continue;
        }

        if (!/[@#\-+*\/]/.test(newPassword)) {
            alert("Password must contain a special character");
            continue;
        }

        break;
    }


    confirmation = prompt("Confirm your new password:");

    if (confirmation !== newPassword) {
        alert("Passwords do not match. You are blocked!");
        return;
    }

    currentUser.password = newPassword;

    alert("Password changed successfully!");
}


function bankServices(user) {

    while (true) {

        let choice = prompt(
            "Welcome " + user.name + "\n" +
            "Your balance: " + user.balance + " DH\n\n" +

            "1 - Logout\n" +
            "2 - Withdraw Money\n" +
            "3 - Deposit Money\n" +
            "4 - Take a Loan\n" +
            "5 - Invest\n" +
            "6 - History\n\n" +

            "Enter your choice:"
        );

        if (choice === "exit" || choice === null) {
            return;
        }

        if (choice === "1") {

            alert("Logout successful");
            return;

        } else if (choice === "2") {

            withdraw(user);

        } else if (choice === "3") {

            deposit(user);

        } else if (choice === "4") {

            takeLoan(user);

        } else if (choice === "5") {

            invest(user);

        } else if (choice === "6") {

            showHistory(user);

        } else {

            alert("Invalid choice");
            continue;
        }
    }
}


function withdraw(user) {

    while (true) {

        let amount = prompt("Enter amount to withdraw:");

        if (amount === "exit" || amount === null) {
            return;
        }

        if (amount.trim() === "") {
            alert("Invalid amount");
            continue;
        }

        amount = Number(amount);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Invalid amount");
            continue;
        }

        if (amount > user.balance) {
            alert("Insufficient balance");
            continue;
        }

        user.balance -= amount;

        user.history.push({
            type: "Withdraw",
            amount: amount,
            balance: user.balance
        });

        alert("Withdrawal successful!");
        alert("New balance: " + user.balance + " DH");

        break;
    }
}






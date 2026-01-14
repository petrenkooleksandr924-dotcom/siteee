document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const password = document.getElementById("password").value;
    const termsAccepted = document.getElementById("terms").checked;
    const message = document.getElementById("message");

    if (password.length < 8) {
        message.textContent = "Пароль повинен містити щонайменше 8 символів.";
        message.style.color = "red";
        return;
    }

    if (!termsAccepted) {
        message.textContent = "Ви повинні прийняти умови користування.";
        message.style.color = "red";
        return;
    }

    message.textContent = "Реєстрація пройшла успішно!";
    message.style.color = "green";
});
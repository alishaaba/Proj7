// javascript login and singn
function handleLogin(event) {
    event.preventDefault();
    const loginUsername = document.getElementById("loginUsername").value.trim();
    const loginPassword = document.getElementById("loginPassword").value.trim();

    if (loginUsername === "" || loginPassword === "") {
        alert("Please fill in all fields.");
        return false;
    }
    localStorage.setItem("username", loginUsername);
    localStorage.setItem("welcome", "true"); 
    location.href = "Home.html"; 
    return true;
}
function validateForm(event) {
    event.preventDefault(); 
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const termsChecked = document.getElementById("terms").checked;
    if (username === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        return false;
    }
    if (!termsChecked) {
        alert("You must agree to the terms & conditions.");
        return false;
    }
    localStorage.setItem("username", username);
    localStorage.setItem("welcome", "true"); 
    location.href = "Home.html"; 
    return true;
}
 const username = localStorage.getItem("username");
  const welcome = localStorage.getItem("welcome");
  if (username && welcome === "true") {
    alert("Welcome, " + username + "!");
    localStorage.setItem("welcome", "false");
  }
//footer

    const subscribeBtn = document.querySelector('.footer-btn');
    const emailInput = document.querySelector('.footer-input');

    subscribeBtn.addEventListener('click', function () {
        const email = emailInput.value;
        if (email === '') {
            alert("Please enter your email.");
        } else if (!email.includes('@') || !email.includes('.')) {
            alert("Please enter a valid email address.");
        } else {
            alert("Thank you for subscribing!");
            emailInput.value = "";
        }
    });


    const icons = document.querySelectorAll('.icon1');

    window.addEventListener('scroll', () => {
        icons.forEach(icon => {
            const rect = icon.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                icon.classList.add('show');
            }
        });
    });





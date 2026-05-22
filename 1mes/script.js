// LOGIN

const loginBtn = document.getElementById("loginBtn");
const loginScreen = document.getElementById("loginScreen");
const mainSite = document.getElementById("mainSite");

loginBtn.addEventListener("click", () => {

  const user = document.getElementById("user").value;
  const password = document.getElementById("password").value;

  // ALTERE AQUI
  if(user === "amor" && password === "2904"){

    loginScreen.style.opacity = "0";

    setTimeout(() => {
      loginScreen.style.display = "none";
      mainSite.style.display = "block";
      document.body.style.overflow = "auto";
    }, 800);

  }else{
    alert("Usuário ou senha incorretos ❤️");
  }

});

// THEME

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeToggle.innerHTML = "☀";
  }else{
    themeToggle.innerHTML = "🌙";
  }

});

// SCROLL REVEAL

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

  reveals.forEach((el) => {

    const top = el.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }

  });

});

// COUNTER

const startDate = new Date("2026-04-29T00:00:00");

function updateCounter(){

  const now = new Date();

  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (diff % (1000 * 60 * 60)) / (1000 * 60)
  );

  const seconds = Math.floor(
    (diff % (1000 * 60)) / 1000
  );

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;

}

setInterval(updateCounter,1000);


// TYPING EFFECT

const text = `
Desde o momento em que você apareceu,
minha vida ganhou cor, sentido e paz.

Você transformou dias comuns em memórias inesquecíveis.
Seu sorriso virou meu lugar favorito no mundo.

Cada segundo ao seu lado vale mais do que qualquer coisa.
E mesmo depois desse tanto tempo e de te ver tantas vezes,
ainda olho pra você como se fosse a primeira vez.

Eu amo você infinitamente ❤️
`;

let index = 0;

function typeText(){

  if(index < text.length){

    document.getElementById("typedText").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText,35);

  }

}

typeText();
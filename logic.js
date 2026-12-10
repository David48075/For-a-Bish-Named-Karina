




// first time using DOM leemaaaooo

// oh and also if you are reading my javascript code ur extra gay




function createburger() {
    const floatingburger = document.createElement("div");
    floatingburger.classList.add("floating-burger");
    floatingburger.innerText = "🍔";
    floatingburger.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(floatingburger);
    
    setTimeout(() => {
        floatingburger.remove();
    }, 5000);
}

setInterval(createburger, 350);











const cardButton = document.querySelector("#card-button");
const cardIntroduction = document.querySelector("#card-introduction");
const congratulations = document.querySelector("#congratulations");


cardButton.addEventListener("click", () => {
    cardIntroduction.style.display = "none";
    congratulations.style.display = "block";
});














const BirthdayCard = document.querySelector("#birthday-card");
const header = document.querySelector("header");
const button = document.querySelector("#surprise-button");
const rickRollSection = document.querySelector("#rick-roll");


if (button) {
    button.addEventListener("click", () => {
      BirthdayCard.style.display = "none";
      header.style.display = "none";
      rickRollSection.style.display = "block";
      const video = rickRollSection.querySelector("video");
      video.play();
      
      
      
      confetti({
        particleCount: 2000,
        spread: 360,
        startVelocity: 25,
        decay: 0.98,
        gravity: 1,
        origin: { x: 0.5, y: 0.5 }
      });
      
      
      setTimeout(() => {
        confetti({
          particleCount: 500,
          spread: 360,
          startVelocity: 20,
          decay: 0.98,
          gravity: 1,
          origin: { x: 0.2, y: 0.3 }
        });
        confetti({
          particleCount: 500,
          spread: 360,
          startVelocity: 20,
          decay: 0.98,
          gravity: 1,
          origin: { x: 0.8, y: 0.3 }
        });
      }, 50);
    });
}


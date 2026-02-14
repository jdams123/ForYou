window.addEventListener("load", () => {

  // Smooth bloom start
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 800);

  const message = "Flowers for you babyy😘🌸 ";
  const titleElement = document.getElementById("title");

  titleElement.innerHTML = "";
  titleElement.style.opacity = "0";
  titleElement.style.transform = "translateY(20px)";
  titleElement.style.transition = "all 1.5s ease";

  // Wait until flower bloom animation finishes
  setTimeout(() => {

    titleElement.style.opacity = "1";
    titleElement.style.transform = "translateY(0)";

    let index = 0;

    function typeEffect() {
      if (index < message.length) {
        titleElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
      }
    }

    typeEffect();

  }, 4000); // appears after bloom timing
  loveBtn.addEventListener("click", () => {
  window.location.href = "love.html";
});
});
window.addEventListener('load', () => {
  setTimeout(() => {
    const button = document.querySelector('.button-container');
    button.classList.add('show');  
  }, 7000); 
});
document.addEventListener("DOMContentLoaded", function () {

  const navLinks = document.querySelectorAll("nav ul li a");
  const sections = document.querySelectorAll("section");

  navLinks.forEach(function (link) {

      link.addEventListener("click", function (event) {

          const target = document.querySelector(
              this.getAttribute("href")
          );

          if (target) {
              event.preventDefault();

              target.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
              });
          }

      });

  });


  window.addEventListener("scroll", function () {

      let current = "";

      sections.forEach(function (section) {

          const sectionTop = section.offsetTop - 180;
          const sectionBottom =
              sectionTop + section.offsetHeight;

          if (
              window.scrollY >= sectionTop &&
              window.scrollY < sectionBottom
          ) {
              current = section.getAttribute("id");
          }

      });


      navLinks.forEach(function (link) {

          link.classList.remove("active");

          if (
              link.getAttribute("href") === "#" + current
          ) {
              link.classList.add("active");
          }

      });

  });


  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {

      card.addEventListener("click", function () {
          this.classList.toggle("selected");
      });

  });


  const skills = document.querySelectorAll(".skill");

  skills.forEach(function (skill) {

      skill.addEventListener("click", function () {
          this.classList.toggle("selected");
      });

  });


  const footer = document.querySelector("footer p");

  if (footer) {
      footer.innerHTML =
          "© " +
          new Date().getFullYear() +
          " Ganesh Agrawal | All Rights Reserved";
  }

});
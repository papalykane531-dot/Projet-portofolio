console.log("Portfolio chargé avec succès");

/* FORMULAIRE CONTACT */

const form = document.querySelector('.contact-form');

form.addEventListener('submit', function(e){

  e.preventDefault();

  alert('Message envoyé avec succès !');

});

/* ANIMATION MENU */

const links = document.querySelectorAll('.nav-links a');

links.forEach(link => {

  link.addEventListener('mouseenter', function(){

    this.style.transform = "scale(1.1)";

  });

  link.addEventListener('mouseleave', function(){

    this.style.transform = "scale(1)";

  });

});

/* ANIMATION CARDS */

const cards = document.querySelectorAll(
  '.skill-card, .project-card'
);

cards.forEach(card => {

  card.addEventListener('mouseenter', function(){

    this.style.boxShadow =
    "0 20px 40px rgba(0,0,0,0.4)";

  });

  card.addEventListener('mouseleave', function(){

    this.style.boxShadow = "none";

  });

});

/* MESSAGE DE BIENVENUE */

window.addEventListener('load', function(){

  console.log(
    "Bienvenue sur le portfolio de Kara"
  );

});
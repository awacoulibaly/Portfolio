/* ==========================================================
   CONFIGURATION
   ==========================================================

   IMPORTANT :
   Les DEUX éléments ci-dessous sont les seules informations
   que tu dois normalement modifier dans ce fichier.

   1. Ton adresse email
   2. Les intitulés qui apparaissent dans le hero
   ========================================================== */


const CONFIGURATION = {

  /*
   * TON EMAIL
   *
   * Exemple :
   * contactEmail: "awa.coulibaly@gmail.com"
   */

  contactEmail:
    "votre.email@example.com",


  /*
   * INTITULÉS ANIMÉS
   *
   * Tu peux modifier les intitulés ici sans toucher au reste
   * du JavaScript.
   */

  animatedTitles: [

    "Chargée de projets environnement",

    "Chargée d’études environnement",

    "Chargée de projets climat",

    "Communication & projets à impact"

  ]

};



/* ==========================================================
   NAVIGATION MOBILE
   ========================================================== */


const header =
  document.querySelector(".site-header");


const navToggle =
  document.querySelector(".nav-toggle");


const navLinks =
  document.querySelector(".nav-links");



navToggle?.addEventListener("click", () => {

  const isOpen =
    navLinks.classList.toggle("open");

  navToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});



/*
 * Fermer le menu après avoir cliqué
 * sur une section.
 */

navLinks?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    navToggle?.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});



/* ==========================================================
   HEADER STICKY
   ========================================================== */


const updateHeader = () => {

  if (!header) return;

  header.classList.toggle(
    "scrolled",
    window.scrollY > 12
  );

};


window.addEventListener(
  "scroll",
  updateHeader,
  { passive: true }
);


updateHeader();



/* ==========================================================
   ANNÉE AUTOMATIQUE
   ========================================================== */


const yearElement =
  document.getElementById("year");


if (yearElement) {

  yearElement.textContent =
    new Date().getFullYear();

}



/* ==========================================================
   MACHINE À ÉCRIRE
   ========================================================== */


const typedTitle =
  document.getElementById("typed-title");


const reducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;



let titleIndex = 0;

let charIndex = 0;

let deleting = false;



function typeLoop() {

  if (
    !typedTitle ||
    !CONFIGURATION.animatedTitles.length
  ) {

    return;

  }


  const currentTitle =
    CONFIGURATION.animatedTitles[titleIndex];



  /*
   * Écriture
   */

  if (!deleting) {

    charIndex++;

    typedTitle.textContent =
      currentTitle.slice(
        0,
        charIndex
      );


    /*
     * Quand le mot est terminé,
     * on attend quelques secondes.
     */

    if (
      charIndex ===
      currentTitle.length
    ) {

      deleting = true;

      setTimeout(
        typeLoop,
        reducedMotion
          ? 800
          : 2600
      );

      return;

    }

  }


  /*
   * Effacement
   */

  else {

    charIndex--;

    typedTitle.textContent =
      currentTitle.slice(
        0,
        charIndex
      );


    /*
     * Quand tout est effacé,
     * on passe au titre suivant.
     */

    if (charIndex === 0) {

      deleting = false;

      titleIndex =
        (
          titleIndex + 1
        ) %
        CONFIGURATION
          .animatedTitles
          .length;

    }

  }


  setTimeout(

    typeLoop,

    reducedMotion
      ? 20
      : deleting
        ? 35
        : 65

  );

}



/*
 * Si l'utilisateur a activé
 * prefers-reduced-motion,
 * on évite l'animation.
 */

if (reducedMotion) {

  if (
    typedTitle &&
    CONFIGURATION.animatedTitles.length
  ) {

    typedTitle.textContent =
      CONFIGURATION.animatedTitles[0];

  }

}

else {

  typeLoop();

}



/* ==========================================================
   APPARITION DES SECTIONS AU SCROLL
   ========================================================== */


const revealElements =
  document.querySelectorAll(".reveal");



if (
  reducedMotion ||
  !("IntersectionObserver" in window)
) {

  revealElements.forEach(element => {

    element.classList.add(
      "is-visible"
    );

  });

}

else {

  const revealObserver =
    new IntersectionObserver(

      (entries, observer) => {

        entries.forEach(entry => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "is-visible"
            );


            observer.unobserve(
              entry.target
            );

          }

        });

      },

      {
        threshold: 0.12
      }

    );


  revealElements.forEach(element => {

    revealObserver.observe(element);

  });

}



/* ==========================================================
   NAVIGATION ACTIVE
   ========================================================== */


const sections =
  document.querySelectorAll(
    "main section[id]"
  );


const navigationItems =
  document.querySelectorAll(
    ".nav-links a"
  );



if (
  "IntersectionObserver" in window
) {

  const sectionObserver =
    new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (
            !entry.isIntersecting
          ) {

            return;

          }


          navigationItems.forEach(link => {

            link.classList.toggle(

              "active",

              link.getAttribute("href") ===
              `#${entry.target.id}`

            );

          });

        });

      },

      {
        rootMargin:
          "-35% 0px -55% 0px",

        threshold:
          0

      }

    );


  sections.forEach(section => {

    sectionObserver.observe(section);

  });

}



/* ==========================================================
   EMAIL / COORDONNÉES
   ========================================================== */


const emailDisplay =
  document.getElementById(
    "email-display"
  );


const linkedinLink =
  document.getElementById(
    "linkedin-link"
  );


const githubLink =
  document.getElementById(
    "github-link"
  );



/*
 * L'adresse email est récupérée
 * depuis CONFIGURATION.
 */

if (
  emailDisplay &&
  CONFIGURATION.contactEmail
) {

  emailDisplay.href =
    `mailto:${CONFIGURATION.contactEmail}`;

}



/* ==========================================================
   FORMULAIRE DE CONTACT
   ==========================================================

   IMPORTANT :

   Aucune donnée n'est envoyée vers un serveur.

   Le formulaire construit simplement
   un lien mailto: et ouvre le logiciel
   de messagerie du visiteur.
   ========================================================== */


const contactForm =
  document.getElementById(
    "contact-form"
  );



contactForm?.addEventListener(
  "submit",
  event => {

    event.preventDefault();


    /*
     * Récupération des données
     */

    const formData =
      new FormData(contactForm);


    const name =
      String(
        formData.get("name") || ""
      ).trim();


    const email =
      String(
        formData.get("email") || ""
      ).trim();


    const subject =
      String(
        formData.get("subject") || ""
      ).trim();


    const message =
      String(
        formData.get("message") || ""
      ).trim();



    /*
     * Vérification de l'adresse email
     */

    if (
      !CONFIGURATION.contactEmail ||
      CONFIGURATION.contactEmail.includes(
        "example.com"
      )
    ) {

      alert(
        "Remplace d’abord CONFIGURATION.contactEmail dans script.js par ton adresse email."
      );

      return;

    }



    /*
     * Construction du message
     */

    const body = [

      `Nom : ${name}`,

      `Email : ${email}`,

      "",

      message

    ].join("\n");



    /*
     * Construction du mailto
     */

    const mailto =

      `mailto:${CONFIGURATION.contactEmail}` +

      `?subject=${encodeURIComponent(subject)}` +

      `&body=${encodeURIComponent(body)}`;



    /*
     * Ouverture du client mail
     */

    window.location.href =
      mailto;

  }
);



/* ==========================================================
   LIENS DES RÉALISATIONS
   ==========================================================

   Pour le moment, les liens sont des placeholders.

   Quand tu auras les vrais liens, tu pourras simplement
   remplacer href="#" dans index.html.
   ========================================================== */


document
  .querySelectorAll(".placeholder-link")
  .forEach(link => {

    link.addEventListener(
      "click",
      event => {

        event.preventDefault();


        alert(
          "Lien à renseigner : ajoute ici le lien réel vers le projet, le PDF ou la réalisation."
        );

      }
    );

  });



/* ==========================================================
   BOUTON CV
   ==========================================================

   Lorsque tu auras ton CV PDF :

   1. Place le fichier dans le même dossier que index.html
   2. Exemple :
      CV-Awa-Coulibaly.pdf

   3. Dans index.html, remplace :

      href="#"

   par :

      href="CV-Awa-Coulibaly.pdf"
   ========================================================== */


document
  .getElementById("cv-link")
  ?.addEventListener(
    "click",
    event => {

      event.preventDefault();


      alert(
        "Ajoute ton fichier CV PDF dans le même dossier que index.html puis remplace le href du bouton CV."
      );

    }
  );
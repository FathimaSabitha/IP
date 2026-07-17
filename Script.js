// ===============================
// Fade in cards on page load
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = "all .8s ease";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, 250 * index);

});

// ===============================
// Floating effect
// ===============================

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = -(y - rect.height / 2) / 35;
        const rotateY = (x - rect.width / 2) / 35;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;

    });

});

// ===============================
// Smooth scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// Button ripple effect
// ===============================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function () {

        this.animate(

            [
                { transform: "scale(1)" },
                { transform: "scale(.95)" },
                { transform: "scale(1)" }
            ],

            {
                duration: 250,
                easing: "ease-out"
            }

        );

    });

});

// ===============================
// Hero fade
// ===============================

const hero = document.querySelector("header");

hero.style.opacity = "0";
hero.style.transform = "translateY(30px)";

window.addEventListener("load", () => {

    setTimeout(() => {

        hero.style.transition = "all 1s ease";

        hero.style.opacity = "1";

        hero.style.transform = "translateY(0)";

    }, 150);

});

// ===============================
// Welcome message
// ===============================

const hour = new Date().getHours();

const title = document.querySelector("header h1");

if (hour < 12) {

    title.innerHTML = "🌞 Good Morning";

}
else if (hour < 17) {

    title.innerHTML = "🌼 Good Afternoon";

}
else {

    title.innerHTML = "🌙 Good Evening";

}

// ===============================
// Footer Year
// ===============================

const footer = document.querySelector("footer");

footer.innerHTML += `<br><br>© ${new Date().getFullYear()} All Rights Reserved`;
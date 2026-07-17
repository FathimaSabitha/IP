// ===========================================
// APPLE INSPIRED UI INTERACTIONS
// ===========================================

// Progress Bar

const progressBar = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / docHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ===========================================
// Back To Top
// ===========================================

const topButton = document.querySelector(".top-button");

topButton.style.opacity = "0";
topButton.style.pointerEvents = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topButton.style.opacity = "1";
        topButton.style.pointerEvents = "auto";

    } else {

        topButton.style.opacity = "0";
        topButton.style.pointerEvents = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===========================================
// Reveal Cards On Scroll
// ===========================================

const cards = document.querySelectorAll(".question-card");

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

},

{

    threshold: 0.15

}

);

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(60px)";

    card.style.transition =
        "all .8s cubic-bezier(.2,.8,.2,1)";

    observer.observe(card);

});

// ===========================================
// Active Sidebar
// ===========================================

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".sidebar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===========================================
// Smooth Hover Effect
// ===========================================

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = -(y - rect.height / 2) / 40;

        const rotateY = (x - rect.width / 2) / 40;

        card.style.transform =

            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-6px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =

            "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";

    });

});

// ===========================================
// Ripple Effect
// ===========================================

document.querySelectorAll(".sidebar a").forEach(link => {

    link.addEventListener("click", function () {

        this.animate(

            [

                { transform: "scale(1)" },

                { transform: "scale(.96)" },

                { transform: "scale(1)" }

            ],

            {

                duration: 250,

                easing: "ease"

            }

        );

    });

});

// ===========================================
// Active Link Style
// ===========================================

const style = document.createElement("style");

style.innerHTML = `

.sidebar nav a.active{

background:white;

color:#4F8EF7;

font-weight:700;

box-shadow:0 10px 25px rgba(79,142,247,.15);

}

`;

document.head.appendChild(style);

// ===========================================
// Hero Fade In
// ===========================================

const hero = document.querySelector(".hero");

hero.style.opacity = "0";

hero.style.transform = "translateY(40px)";

window.addEventListener("load", () => {

    setTimeout(() => {

        hero.style.transition = "all 1s ease";

        hero.style.opacity = "1";

        hero.style.transform = "translateY(0px)";

    }, 200);

});

// ===========================================
// Floating Animation
// ===========================================

setInterval(() => {

    topButton.animate(

        [

            { transform: "translateY(0px)" },

            { transform: "translateY(-5px)" },

            { transform: "translateY(0px)" }

        ],

        {

            duration: 2000,

            easing: "ease-in-out"

        }

    );

}, 2500);

// ===========================================
// Console Message
// ===========================================

console.log("%c📘 IP Theory Revision Ready!",

"color:#4F8EF7;font-size:18px;font-weight:bold;");
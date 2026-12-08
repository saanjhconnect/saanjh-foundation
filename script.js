
// Saanjh Foundation Website

document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        '.nav-links a, .hero a, .volunteer-section a'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Footer year updates automatically
    const footer = document.querySelector("footer p:last-child");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " Saanjh. All Rights Reserved.";
    }

});

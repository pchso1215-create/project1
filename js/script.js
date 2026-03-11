// $(document).ready(function () {
//     $("nav a").on('click', function (event) {
//         if (this.hash !== "") {
//             event.preventDefault();
//             var hash = this.hash;
//             $('html, body').animate({
//                 scrollTop: $(hash).offset().top
//             }, 800, function () {
//                 window.location.hash = hash;
//             });
//         }
//     });
//   //   $(window).scroll(function() {
//   //   if ($(document).scrollTop() > 100) {
//   //     $("header").addClass("test");
//   //   } else {
//   //     $("header").removeClass("test");
//   //   }
//   // });
// });
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const hash = this.hash;

            if (hash !== "") {
                event.preventDefault();

                const target = document.querySelector(hash);

                window.scrollTo({
                    top: target.offsetTop,
                    behavior: "smooth"
                });

                history.pushState(null, null, hash);
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      const hash = link.hash;

      if (hash) {
        e.preventDefault();

        const target = document.querySelector(hash);

        window.scrollTo({
          top: target.offsetTop,
          behavior: "smooth"
        });

        history.pushState(null, null, hash);
      }
    });
  });
});
document.querySelectorAll("nav a").forEach(link =>
  link.addEventListener("click", e => {
    const target = document.querySelector(link.hash);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  })
);
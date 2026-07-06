window.addEventListener("load", function () {

    const slides = document.querySelectorAll(".slide");

    let index = 0;

    setInterval(function () {

        slides[index].classList.remove("active");

        index++;

        if (index >= slides.length) {
            index = 0;
        }

        slides[index].classList.add("active");

    }, 3000);

});
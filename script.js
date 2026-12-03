const slides = [

    "slides/slide1.pdf",
    "slides/slide2.pdf",
    "slides/slide3.pdf",
    "slides/slide 4.pdf",
    "slides/slide 5.pdf",
    "slides/slide 6.pdf"
]


const slideViewer = document.getElementById("slideViewer");
const nextButton = document .getElementById("next");
const previousButton = document .getElementById("previous");
const pageNumber = document .getElementById("page-number");


let currentSlide = 0;

function showSlide() {
    slideViewer.src = slides[currentSlide] + "#toolbar=0";

    pageNumber.textContent =
        String(currentSlide + 1).padStart(2, "0")
        + " / " +
        String(slides.length).padStart(2, "0");

    previousButton.disabled = currentSlide === 0;
    nextButton.disabled = currentSlide === slides.length - 1;
}


nextButton.addEventListener("click", function () {

    if (currentSlide < slides.length - 1) {

        currentSlide++;

        showSlide();

    }

});



previousButton.addEventListener("click", function () {

    if (currentSlide > 0) {
        currentSlide--;
        showSlide();
    }

});


showSlide();

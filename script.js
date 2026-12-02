const slides = [

    "slides/slide1.pdf",
    "slides/slide2.png",
    "slides/slide3.png",
    "slides/slide4.png"
]


const slideImage = document.getElementById("slide");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");
const pageNumber = document.getElementById("page-number");

let currentSlide = 0;




function showSlide() {

    slideImage.src = slides[currentSlide];

    pageNumber.textContent =
        String(currentSlide + 1).padStart(2, "0")
        + " / " +
        String(slides.length).padStart(2, "0");

    

    slideImage.style.animation = "none";
    slideImage.offsetHeight;
    slideImage.style.animation = "";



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

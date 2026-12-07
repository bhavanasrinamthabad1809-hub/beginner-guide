
const startButton = document.getElementById("startButton");
const welcomeScreen = document.getElementById("welcomeScreen");
const videoSection = document.getElementById("videoSection");
const introVideo = document.getElementById("introVideo");

startButton.addEventListener("click", function () {

    console.log("START button clicked!");

    welcomeScreen.classList.add("hidden");
    videoSection.classList.remove("hidden");

    <iframe width="560" height="315" src="https://www.youtube.com/embed/glOVVP-1Fsc?si=cNP_XaPhzdWfYCDh" 
    title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; 
    picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin"
     allowfullscreen></iframe>

});


const slides = [

    "slides/slide1.pdf",
    "slides/slide2.pdf",
    "slides/slide 3.pdf",
    "slides/slide 4.pdf",
    "slides/slide 5.pdf",
    "slides/slide 6 (1).pdf",
    "slides/slide 7.pdf",
    "slides/slide 8.pdf",
    "slides/Slide9 (1).pdf",
    "slides/slide18 (1).pdf",
    "slides/slide10.pdf",
    "slides/slide11.pdf",
    "slides/slide12.pdf",
    "slides/slide13.pdf",
    "slides/slide14.pdf",
    "slides/slide16.pdf",
    "slides/slide17.pdf",
    "slides/slide20 (1).pdf",
    "slides/slide21.pdf",
    "slides/slide19.pdf",
    "slides/slide15 .pdf",
    "slides/slide00.pdf",
    "slides/slide25.pdf",
    "slides/slide22.pdf",
    "slides/slide23.pdf",
    "slides/slide24.pdf",
    "slides/slide26.pdf",
    "slides/slide27 (1).pdf"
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



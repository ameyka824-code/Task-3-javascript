const images = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg",
    "images/slide4.jpg"
];

let current = 0;

const slide = document.getElementById("slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

function showImage(index) {
    slide.src = images[index];
}

next.addEventListener("click", () => {
    current++;

    if (current >= images.length) {
        current = 0;
    }

    showImage(current);
});

prev.addEventListener("click", () => {
    current--;

    if (current < 0) {
        current = images.length - 1;
    }

    showImage(current);
});

// Auto Slide every 3 seconds
setInterval(() => {
    current++;

    if (current >= images.length) {
        current = 0;
    }

    showImage(current);
}, 3000);
let index = 0;
let slides = document.querySelectorAll(".slide");

function showSlide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

function nextSlide(){
    index++;
    if(index >= slides.length) index = 0;
    showSlide(index);
}

function prevSlide(){
    index--;
    if(index < 0) index = slides.length - 1;
    showSlide(index);
}

function scrollToSection(id){
    document.getElementById(id).scrollIntoView({
        behavior:"smooth"
    });
}

const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.8;
    faders.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if(top < trigger){
            section.classList.add("show");
        }
    });
});

const progressBars = document.querySelectorAll(".progress-bar");

window.addEventListener("load", () => {
    progressBars.forEach(bar => {
        const percent = bar.getAttribute("data-percent");
        bar.style.width = percent + "%";
    });
});

let currentIndex = 0;
const sections = document.querySelectorAll(".section");

function scrollToSectionIndex(index){
    sections[index].scrollIntoView({
        behavior: "smooth"
    });
}

function nextSection(){
    if(currentIndex < sections.length - 1){
        currentIndex++;
        scrollToSectionIndex(currentIndex);
    }
}

function prevSection(){
    if(currentIndex > 0){
        currentIndex--;
        scrollToSectionIndex(currentIndex);
    }
}
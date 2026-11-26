const track = document.getElementById("track")
const images = document.querySelectorAll(".track img")

let index = 0
const visible = 3
const umumiyslaydlar = images.length - visible + 1

function moveTo(aylanish) {
    index = aylanish
    const visible = 3
    const slidewidth = images[0].clientWidth;
    track.style.transform = `translateX(-${slidewidth * index}px)`


}
setInterval(() => {
    index ++
    if (index >= umumiyslaydlar) index = 0
    moveTo(index)
},1500);

const viewbtn = document.getElementById("viewAll")
const hidebtn = document.getElementById("hideAll")

viewbtn.addEventListener("click", function () {
    const hiddenimages = document.querySelectorAll(".hidden")
    hiddenimages.forEach(img => img.classList.remove("hidden"))

    viewbtn.style.display = "none"
    hidebtn.style.display = "inline-block"
})

hidebtn.addEventListener("click", function () {
    const hiddenimages = document.querySelectorAll(".div7")

    hiddenimages.forEach((img, index) => {
        if (index >= 4) img.classList.add('hidden')
    })

    viewbtn.style.display = "inline-block"
    hidebtn.style.display = "none"
})






let slides = document.querySelectorAll('.slide')
let current = 0

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active')
        if (i === index) slide.classList.add('active')
    })
}


document.querySelector('.next').onclick = function () {
    current++
    if (current >= slides.length) current = 0;
    showSlide(current)
}
 document.querySelector('.prev').onclick = function() {
    current--
    if (current >= slides.length) current = 0
    showSlide(current)
 }
 function nextSlide(){
    current++
    if (current >= slides.length) current = 0
    showSlide(current)

 }
 setInterval(nextSlide, 1500)
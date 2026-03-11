document.addEventListener("DOMContentLoaded", function () {


const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");


if (hamburger && navLinks){

hamburger.addEventListener("click", function(){

navLinks.classList.toggle("active");

});

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link){

link.addEventListener("click", function(){

navLinks.classList.remove("active");

});

});

}



/* MODAL IMAGE */

const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");


window.openModal = function(imageSrc){

modal.style.display = "block";
modalImg.src = imageSrc;

}


closeBtn.onclick = function(){

modal.style.display = "none";

}


window.onclick = function(event){

if(event.target == modal){

modal.style.display = "none";

}

}

});
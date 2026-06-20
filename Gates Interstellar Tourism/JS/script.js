alert("Gates Interstellar Tourism Javascript BLAST OFF, Javascript is working and flying high!");
function showMessage() {
    document.getElementById("message").innerHTML =
        "CLICK THIS BUTTON IF YOUR READY TO LEARN ABOUT INTERSTELLAR TOURISM WITH GATES";
}

function changeMessage() {
    document.getElementById("welcomeMessage").innerHTML =
        "MISSION APPROVED - YOUR FLIGHT INTO THE BEST SPACE TOURISM WEBSITE IS CLEARED FOR LAUNCH!....JUST ALWAYS REMEMBER, FLYING THE GATES WAY IS ALWAYS THE BEST WAY";
}

var images = [
    "Images/Black Hole.jpg",
    "Images/EarthInTheWindow.jpg",
    "Images/Neptune.jpg",
    "Images/Saturn.jpg"]; 
let currentImage = 0;

function nextImage() {
    currentImage++;
    if (currentImage >= images.length) {
        currentImage = 0;
    }
    document.getElementById("Saturn").src = images[currentImage];
}


function previousImage() 
{ 
currentImage--; 
if(currentImage < 0) 
{ 
currentImage = images.length - 1; 
} 
document.getElementById("Saturn").src = 
images[currentImage]; 
} 

document.addEventListener("DOMContentLoaded", function() {
    let form = document.getElementById("contactForm");

    if (form) {
         form.addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
      document.getElementById("formFeedback").innerHTML =
          "Please fill out all fields.";
      return;
  }

     document.getElementById("formFeedback").innerHTML =
     "Message Sent Successfully!";
  });   }
});
function toggleFAQ(id) {
    let answer = document.getElementById(id);
    if (answer.style.display === "none" || answer.style.display === "") {
        answer.style.display = "block";
    } else {
        answer.style.display = "none";
    }
}
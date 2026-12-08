/*** You will not need this file until Unit 5 ***/




/*** Dark Mode ***


  Purpose:
  - Use this code to add a dark mode feature to your website.


  When To Modify:
  - [X] Project 5 (REQUIRED FEATURE)
  - [ ] Any time after
***/




// Step 1: Select the theme button


let themeButton = document.getElementById("theme-button");




// Step 2: Write the callback function


const toggleDarkMode = () => {


    // Toggle the dark-mode class on the body
    document.body.classList.toggle("dark-mode");


    // Update the button text so the user knows what mode
    // they can switch to next
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
}




// Step 3: Register a 'click' event listener for the theme button,
// and tell it to use toggleDarkMode as its callback function


themeButton.addEventListener("click", toggleDarkMode);








/*** Form Handling [PLACEHOLDER] [ADDED IN UNIT 6] ***/


/*** Form Handling ***


  Purpose:
  - When the user submits the RSVP form, the name and state they
    entered should be added to the list of participants.


  When To Modify:
  - [X] Project 6 (REQUIRED FEATURE)
  - [X] Project 6 (STRETCH FEATURE)
  - [X] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/




// Step 1: Add your query for the submit RSVP button here


let rsvpButton = document.getElementById("rsvp-button");




// RSVP count starts at 3 because three participants
// are already listed when the page loads
let count = 3;




// Step 2: Write the callback function


const addParticipant = (person) => {


   
    // Create a new paragraph for the participant
    let newParticipant = document.createElement("p");




    // Add the participant's name and state
    // Email is collected but is not displayed publicly
    newParticipant.textContent =
    "🎟️ " + person.name + " from " + person.state + " has RSVP'd.";


    // Find the participant list
    let participantDiv = document.querySelector(".rsvp-participants");




    // Add the new participant to the list
    participantDiv.appendChild(newParticipant);




    /*** Project 6 Stretch Feature: RSVP Count ***/


 // Find the existing RSVP count
let oldCount = document.getElementById("rsvp-count");


// Increase the RSVP count by 1
count = count + 1;


// Update the existing count message
oldCount.textContent =
    "⭐ " + count + " people have RSVP'd to this event!";  
}




// Step 3:
// The old RSVP event listener was removed for Project 7.
// The RSVP button now calls validateForm() below before
// addParticipant() is allowed to run.








/*** Form Validation [PLACEHOLDER] [ADDED IN UNIT 7] ***/


/*** Form Validation ***


  Purpose:
  - Prevents invalid form submissions from being added
    to the list of participants.


  When To Modify:
  - [X] Project 7 (REQUIRED FEATURE)
  - [X] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/




// Step 1:
// We actually don't need to select the form button again --
// we already did it in the RSVP code above.




// Step 2: Write the callback function


const validateForm = (event) => {


    // Prevent the page from refreshing
    event.preventDefault();




    // This variable keeps track of whether
    // any form input contains an error
    let containsErrors = false;




    // Get all of the input elements from the RSVP form
    let rsvpInputs = document.getElementById("rsvp-form").elements;
// Create an object to store the RSVP information
let person = {
    name: rsvpInputs[0].value,
    email: rsvpInputs[1].value,
    state: rsvpInputs[2].value
};


    // Loop through all RSVP form inputs
    for (let i = 0; i < rsvpInputs.length; i++) {


        // Check if the current input has fewer than 2 characters
        if (rsvpInputs[i].value.length < 2) {


            // Mark the form as containing an error
            containsErrors = true;


            // Add the error class to the invalid input
            rsvpInputs[i].classList.add("error");


        } else {


            // Remove the error class if the input is valid
            rsvpInputs[i].classList.remove("error");
        }
    }




    /*** Email Validation - Project 7 Stretch Feature ***/


    // Select the email input
    let email = document.getElementById("email");




    // Check whether the email does NOT contain an @ symbol
    if (!person.email.includes("@")) {


        // Mark the form as containing an error
        containsErrors = true;


        // Add the error class to the email input
        email.classList.add("error");


    } else {


        // Remove the error class if the email is valid
        email.classList.remove("error");
    }




    // If there are no errors, add the participant
    // and clear the form
    if (containsErrors == false) {


        // Add the participant to the RSVP list
        addParticipant(person);
        toggleModal(person);




        // Loop through all form inputs again
        for (let i = 0; i < rsvpInputs.length; i++) {


            // Clear each input after a successful RSVP
            rsvpInputs[i].value = "";


            // Make sure no error class remains
            rsvpInputs[i].classList.remove("error");
        }
    }
}




// Step 3:
// Replace the old form button event listener with one
// that calls validateForm()


rsvpButton.addEventListener("click", validateForm);








/*** Scroll Animations ***/


// Step 1: Select all revealable elements
let revealableContainers = document.querySelectorAll('.revealable');


// Step 2: Reveal elements when they are in view
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];


        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);


        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add('active');
        }
        else {
            current.classList.remove('active');
        }
    }
}


// Step 3: Check for revealable containers when scrolling
window.addEventListener('scroll', reveal);


// Reduce Motion Button
let reduceMotionButton = document.getElementById('reduce-motion-button');


const reduceMotion = () => {
    document.body.classList.toggle('reduce-motion');


    if (document.body.classList.contains('reduce-motion')) {
        reduceMotionButton.textContent = 'Reduce Motion: ON';
    }
    else {
        reduceMotionButton.textContent = 'Reduce Motion: OFF';
    }
}


reduceMotionButton.addEventListener('click', reduceMotion);
/*** Success Modal - Project 9 ***/


const toggleModal = (person) => {


    // Select the modal and its text
    let modal = document.getElementById("success-modal");
    let modalContent = document.getElementById("modal-text");


    // Display the modal
    modal.style.display = "flex";


    // Create a personalized confirmation message
    modalContent.textContent =
        `Thank you, ${person.name}, for joining us in building stronger, more sustainable coastal communities! We look forward to seeing you at our event!`;
    // Automatically close the modal after 5 seconds
    setTimeout(() => {
        modal.style.display = "none";
    }, 3000);
}


/*** Close Modal - Stretch Feature ***/


let closeModalButton = document.getElementById("close-modal-button");


closeModalButton.addEventListener("click", () => {
    document.getElementById("success-modal").style.display = "none";
});


/*** Newsletter Signup ***/
let newsletterButton = document.getElementById("newsletter-button");
let newsletterEmail = document.getElementById("newsletter-email");


let newsletterMessage = document.createElement("p");
newsletterButton.parentElement.appendChild(newsletterMessage);


newsletterButton.addEventListener("click", () => {
    if (!newsletterEmail.checkValidity()) {
        newsletterMessage.textContent = "Please enter a valid email address.";
        newsletterMessage.style.color = "red";
    } else {
        newsletterMessage.textContent = "Thank you for joining our newsletter!";
        newsletterMessage.style.color = "#248e40";
        newsletterEmail.value = "";
    }
});


/*** Reset Scroll Position on Refresh ***/
history.scrollRestoration = "manual";


window.addEventListener("load", () => {
    history.replaceState({}, "", window.location.pathname + window.location.search);

    setTimeout(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, 100);
});


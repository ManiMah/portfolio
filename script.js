let menu = document.querySelector(".navbarMenu")
let navbar = document.querySelector(".navbar")

menu.onclick = () =>{
    menu.classList.toggle("navbarMenu");
    navbar.classList.toggle("active");
}

// remove navbar on scroll
window.onscroll = () =>{
    menu.classList.remove("navbarMenu");
    navbar.classList.remove("active");
}

//disable right clck menu and image dragging
document.addEventListener('contextmenu', (event) => event.preventDefault());
document.addEventListener('dragstart', event => event.preventDefault());

//Bulk typing text effect start
const bulkTyping= document.querySelector(".multiTextAbout");
const bulkTexts = [
    "Welcome, my name is Manish Mahapatra. Currently, I am in the final year pursuing my Bachelor of Technology in Computer Science and Engineering. My interests lie in the fields of software development, computer technology ,coding , cyber security , cloud computing etc. Throughout my academic journey, I have learned the skills required in these fields.\n",
    "Now, I am ready to utilize my skills to solve problems and contribute. In fact, one of my achievements is contributing to free and open source projects like Libre Office to solve bugs.\n",
    "I am excited about the opportunities that lie ahead in my life and look forward to continue my journey in the field of technology and software.\n",
    "Currently, I am available for hire. Please feel free to reach out to me to discuss how my skills and experiences can enhance your projects, team or organisation.\n", 
    "Let's work together and collaborate to solve some challenges."
    
];
let bIndex = 0;
let bTextIndex = 0;

function typeWriter() {
    if (bTextIndex < bulkTexts.length) {
        const bcurrentText = bulkTexts[bTextIndex];
        if (bIndex < bcurrentText.length) {
            bulkTyping.textContent += bcurrentText.charAt(bIndex);
            bIndex++;
            setTimeout(typeWriter, 75); // adjust typing speed
        } else {
            // Wait before typingnext line
            setTimeout(() => {
                bIndex = 0;
                bulkTyping.textContent += '\n'; // Add a new line for the next text
                bTextIndex++;
                typeWriter();
            }, 1000); // Adjust the delay before the next text
        }
    } else {
        // Reset & start next loop
        setTimeout(() => {
            bTextIndex = 0;
            bulkTyping.textContent = ''; // Clear the text
            typeWriter();
        }, 5000); // Adjust the delay before the next loop
    }
}
typeWriter();
//Bulk typing text effect end


// Typing effect with backspace delete 
const texts = [
    "a Developer",
    "an Open Source Contributor",
    "a Blogger",
    "an Explorer",
    "a Student",
    "a Learner",
    "a Tech Enthusiast" 
    
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 200; 
const backspaceSpeed = 90;
//increase values to slow down
const typingElement = document.querySelector('.multiTextHome');

function type() {
    const currentText = texts[textIndex];
    const currentChar = currentText.substring(0, charIndex + 1);

    if (isDeleting) {
        typingElement.textContent = currentChar;
        charIndex--;
    } else {
        typingElement.textContent = currentChar;
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, backspaceSpeed);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex++;
        if (textIndex === texts.length) {
            textIndex = 0;
        }
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(type, isDeleting ? backspaceSpeed : typingSpeed);
    }
}
type();
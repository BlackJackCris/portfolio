
  // nav border
const sections = document.querySelectorAll("section");
const navLink = document.querySelectorAll("#navbar a");

const options = {
  root: null,
  threshold: 0.6
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLink.forEach(link => {
        link.classList.remove("text-highlight");
        if (link.getAttribute("href").slice(1) === entry.target.id) {
          link.classList.add("text-highlight");
        }
      });
    }
  });
}, options);

sections.forEach(section => observer.observe(section));


// menu
const menuBtn = document.getElementById("menu-btn");
const Navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const navLi = document.querySelectorAll(".nav-li");
const Overlay = document.querySelector(".overlay");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  Navbar.classList.toggle("active");
  Overlay.classList.toggle("active");

  navLi.forEach(li => {
    li.classList.toggle("active");
  });
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    Navbar.classList.remove("active");
    Overlay.classList.remove("active");

    navLi.forEach(li => {
    li.classList.remove("active");
  });
  });

  Overlay.addEventListener("click", () => {
  menuBtn.classList.remove("active");
  Navbar.classList.remove("active");
  Overlay.classList.remove("active"); 

  navLi.forEach(li => {
    li.classList.remove("active");
  });
});
});


// text animation
const roles = ["A Frontend Developer", "A Web Designer", "A UI Developer", "A Junior Developer", "A Responsive Designer"];
const jobText = document.getElementById("job-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeJob() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    jobText.textContent = currentRole.slice(0, ++charIndex);

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeJob, 1200); // pause before deleting
      return;
    }
  } else {
    jobText.textContent = currentRole.slice(0, --charIndex);

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeJob, deleting ? 35 : 70); // speed: delete faster
}

typeJob();

// btn animation

const syncPointer = ({ x: pointerX, y: pointerY }) => {
  const x = pointerX.toFixed(2)
  const y = pointerY.toFixed(2)
  const xp = (pointerX / window.innerWidth).toFixed(2)
  const yp = (pointerY / window.innerHeight).toFixed(2)
  document.documentElement.style.setProperty('--x', x)
  document.documentElement.style.setProperty('--xp', xp)
  document.documentElement.style.setProperty('--y', y)
  document.documentElement.style.setProperty('--yp', yp)
}
document.body.addEventListener('pointermove', syncPointer)



// cursor trail effect 

const cursor = document.querySelector(".cursor");
let timeout;

// The target coordinates (where the mouse actually is)
let targetX = 0;
let targetY = 0;

// The current coordinates (where the cursor is being drawn)
let currentX = 0;
let currentY = 0;

// The easing factor
const easingFactor = 5;

// Update target coordinates on mousemove
document.addEventListener("mousemove", (e) => {
    // Use clientX and clientY for viewport-relative positioning
    targetX = e.pageX;
    targetY = e.pageY;
    
    cursor.style.display = "block";

    // Clear and set timeout to hide cursor when mouse stops
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        cursor.style.display = "none";
    }, 700);
});

// Hide cursor when the mouse leaves the window
document.addEventListener("mouseout", () => {
    timeout = setTimeout(() => {
        cursor.style.display = "none";
    }, 300);
});

// The core animation loop
function animateCursor() {
    // Easing calculation
    currentX += (targetX - currentX) / easingFactor;
    currentY += (targetY - currentY) / easingFactor;

    // Apply the eased position to the cursor's style
    cursor.style.left = `${currentX}px`;
    cursor.style.top = `${currentY}px`;

    // Request the next animation frame
    requestAnimationFrame(animateCursor);
}

// Start the animation loop
animateCursor();



// target-cursor 
const TargetCursor = document.querySelector(".target-cursor-wrapper");
var TargetTimeout;

// follow cursor on mousemove
document.addEventListener("mousemove", (e) => {
    // Use clientX and clientY for viewport-relative positioning
    let x = e.clientX;
    let y = e.clientY;

    TargetCursor.style.top = y + "px";
    TargetCursor.style.left = x + "px";
    TargetCursor.style.display = "block";
});

// cursor effects when mouseout
document.addEventListener("mouseout", () => {
    TargetCursor.style.display = "none";
});

// .image-me stop pointer events
const img = document.querySelector(".img-me");
let hideTimeout;

// When mouse moves inside .img-me
img.addEventListener("mousemove", () => {
  // Restore your custom cursor
  img.style.cursor = 'url("assets/heart-32.png") 16 16, auto';

  // Reset timer
  clearTimeout(hideTimeout);

  // Hide cursor after 1.5s of inactivity
  hideTimeout = setTimeout(() => {
    img.style.cursor = "none";
  }, 2000);
});

// When leaving .img-me, always restore cursor
img.addEventListener("mouseleave", () => {
  clearTimeout(hideTimeout);
  img.style.cursor = 'url("assets/heart-32.png") 16 16, auto';
});

// test 101

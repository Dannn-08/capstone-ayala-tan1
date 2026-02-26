// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Highlight active page in navigation
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "#4A90E2";
        link.style.fontWeight = "600";
    }
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});

const forms = document.querySelectorAll("form");

forms.forEach(form => {
    form.addEventListener("submit", function(e) {
        const inputs = form.querySelectorAll("input[required], select[required]");
        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
                input.style.border = "1px solid red";
            }
        });

        if (!valid) {
            e.preventDefault();
            alert("Please fill out all required fields.");
        }
    });
});

window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.backgroundColor = "#ffffff";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    } else {
        header.style.backgroundColor = "transparent";
        header.style.boxShadow = "none";
    }
});

const ctx = document.getElementById('genderChart');

if (ctx) {
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Male', 'Female'],
            datasets: [{
                data: [1300, 1200],
                backgroundColor: ['#4A90E2', '#A3C9F9']
            }]
        }
    });
}
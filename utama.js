if (performance.navigation.type === 1) {
            window.location.href = "index.html"
        }
        // card bergerak mengikuti kursor
        VanillaTilt.init(document.querySelector(".image-card"), {
            max: 25, speed: 400, scale: 1.05
        });

        // navigasi aktif saat di scroll
        const navLinks = document.querySelectorAll('.nav-links a');
        const sections = document.querySelectorAll('section');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });

        //pindah tab antara project dan skill
        function openTab(tabName, element) {
    document.getElementById('projects').classList.add('hidden');
    document.getElementById('skills').classList.add('hidden');
    document.querySelectorAll('.tab-btn')
        .forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName)
        .classList.remove('hidden');
    element.classList.add('active');
}

document.addEventListener("DOMContentLoaded", () => {
    const expBtn = document.getElementById("btn-view-experience");
    const expPopup = document.getElementById("experiencePopup");
    const closePopup = document.getElementById("closePopup");

    // popup dibuka
    expBtn.addEventListener("click", () => {
        expPopup.classList.add("show");
    });

    // close popup
    closePopup.addEventListener("click", () => {
        expPopup.classList.remove("show");
    });

    //klik
    expPopup.addEventListener("click", (e) => {
        if (e.target === expPopup) {
            expPopup.classList.remove("show");
        }
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            expPopup.classList.remove("show");
        }
    });
});

//efek 3d mengikuti mouse
const expCard = document.querySelector(".experience-card");
expCard.addEventListener("mousemove", (e) => {
    const rect = expCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / 25) * -1;
    const rotateY = (x - centerX) / 25;
    expCard.style.transform = `
        perspective(1200px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)
    `;
});

//card kembali posisi awal
expCard.addEventListener("mouseleave", () => {
    expCard.style.transform = `
        perspective(1200px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
    `;
});

/* efek typing */
const expText = document.querySelector(".exp-paragraph p");
const originalText = expText.innerHTML;
expText.innerHTML = "";
let i = 0;
function typingEffect() {
    if (i < originalText.length) {
        if(originalText.charAt(i) === "<"){
            let tag = "";
            while(originalText.charAt(i) !== ">"){
                tag += originalText.charAt(i);
                i++;
            }
            tag += ">";
            expText.innerHTML += tag;
        }
        else{
            expText.innerHTML += originalText.charAt(i);
        }
        i++;
        setTimeout(typingEffect, 8);
    }
}

/* start saat popup dibuka */
document.getElementById("btn-view-experience")
.addEventListener("click", () => {
    expText.innerHTML = "";
    i = 0;
    typingEffect();
});

/* menuju WA */
function sendToWhatsApp() {
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields first!');
        return;
    }

    const text = `Halo Novelia! %0A%0ANama: ${name}%0AEmail: ${email}%0A%0APesan:%0A${message}`;
    const phone = '6285601534963';

    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

 

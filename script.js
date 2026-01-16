// Wonders Data
const wonders = [
    {
        id: 1,
        name: "The Great Wall of China",
        location: "China",
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1600&auto=format&fit=crop",
        desc: "An ancient series of walls and fortifications located in northern China, built around 500 years ago.",
        history: "The Great Wall of China is an ancient series of walls and fortifications, totaling more than 13,000 miles in length, located in northern China. Originally conceived by Emperor Qin Shi Huang in the third century B.C. as a means of preventing incursions from barbarian nomads. The best-known and best-preserved section of the Great Wall was built in the 14th through 17th centuries A.D., during the Ming dynasty. Though the Great Wall never effectively prevented invaders from entering China, it came to function more as a psychological barrier between Chinese civilization and the world."
    },
    {
        id: 2,
        name: "Petra",
        location: "Jordan",
        image: "https://images.unsplash.com/photo-1579606038836-e7811d735165?q=80&w=1600&auto=format&fit=crop",
        desc: "A famous archaeological site in Jordan's southwestern desert, dating to around 300 B.C.",
        history: "Petra is a historic and archaeological city in southern Jordan. It is adjacent to the mountain of Jabal Al-Madbah, in a basin surrounded by mountains forming the eastern flank of the Arabah valley running from the Dead Sea to the Gulf of Aqaba. The area around Petra has been inhabited from as early as 7000 BC, and the Nabataeans might have settled in what would become the capital city of their kingdom, as early as the 4th century BC. It was named one of the New 7 Wonders of the World in 2007."
    },
    {
        id: 3,
        name: "The Colosseum",
        location: "Rome, Italy",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1600&auto=format&fit=crop",
        desc: "An oval amphitheatre in the centre of the city of Rome, Italy, just east of the Roman Forum.",
        history: "The Colosseum is an oval amphitheatre in the centre of the city of Rome, Italy, just east of the Roman Forum. It is the largest ancient amphitheatre ever built, and is still the largest standing amphitheatre in the world today, despite its age. Construction began under the emperor Vespasian in AD 72 and was completed in AD 80 under his successor and heir, Titus. It could hold an estimated 50,000 to 80,000 spectators at various points in its history."
    },
    {
        id: 4,
        name: "Chichen Itza",
        location: "Mexico",
        image: "https://images.unsplash.com/photo-1518638151313-73c8d4faad7d?q=80&w=1600&auto=format&fit=crop",
        desc: "A complex of Mayan ruins on Mexico's Yucatan Peninsula. A massive step pyramid dominates.",
        history: "Chichen Itza was a large pre-Columbian city built by the Maya people of the Terminal Classic period. The archaeological site is located in Tinúm Municipality, Yucatán State, Mexico. Chichen Itza was a major focal point in the Northern Maya Lowlands from the Late Classic (c. AD 600–900) through the Terminal Classic (c. AD 800–900) and into the early portion of the Postclassic period (c. AD 900–1200). The site exhibits a multitude of architectural styles."
    },
    {
        id: 5,
        name: "Machu Picchu",
        location: "Peru",
        image: "https://images.unsplash.com/photo-1526392060314-1d030467525b?q=80&w=1600&auto=format&fit=crop",
        desc: "Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley.",
        history: "Machu Picchu is a 15th-century Inca citadel, located in the Eastern Cordillera of southern Peru, on a 2,430-metre (7,970 ft) mountain ridge. It is located in the Cusco Region, Urubamba Province, Machupicchu District, above the Sacred Valley, which is 80 kilometres (50 mi) northwest of Cusco. Most archaeologists believe that Machu Picchu was constructed as an estate for the Inca emperor Pachacuti (1438–1472)."
    },
    {
        id: 6,
        name: "Taj Mahal",
        location: "India",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop",
        desc: "An ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, India.",
        history: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, Uttar Pradesh, India. It was commissioned in 1632 by the Mughal emperor Shah Jahan (reigned 1628–1658) to house the tomb of his favourite wife, Mumtaz Mahal; it also houses the tomb of Shah Jahan himself. The tomb is the centrepiece of a 17-hectare (42-acre) complex, which includes a mosque and a guest house."
    },
    {
        id: 7,
        name: "Christ the Redeemer",
        location: "Brazil",
        image: "https://images.unsplash.com/photo-1596700810168-5f2fa66f68c3?q=80&w=1600&auto=format&fit=crop",
        desc: "an Art Deco statue of Jesus Christ in Rio de Janeiro, Brazil.",
        history: "Christ the Redeemer is an Art Deco statue of Jesus Christ in Rio de Janeiro, Brazil, created by French sculptor Paul Landowski and built by Brazilian engineer Heitor da Silva Costa, in collaboration with French engineer Albert Caquot. Romanian sculptor Gheorghe Leonida fashioned the face. Constructed between 1922 and 1931, the statue is 30 metres (98 ft) high, excluding its 8-metre (26 ft) pedestal. The arms stretch 28 metres (92 ft) wide."
    }
];

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initHero();
    initWondersGrid();
    initGallery();
    initModal();
});

// Hero Slider
function initHero() {
    const slider = document.getElementById('hero-slider');
    let currentSlide = 0;
    
    // Create slides
    wonders.forEach((wonder, index) => {
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.style.backgroundImage = `url('${wonder.image}')`;
        slider.appendChild(slide);
    });

    // Auto rotate
    setInterval(() => {
        const slides = document.querySelectorAll('.slide');
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Wonders Grid
function initWondersGrid() {
    const grid = document.getElementById('wonders-grid');
    wonders.forEach(wonder => {
        const card = document.createElement('div');
        card.className = 'wonder-card';
        card.innerHTML = `
            <div class="wonder-img-wrap">
                <img src="${wonder.image}" alt="${wonder.name}" class="wonder-img">
            </div>
            <div class="wonder-info">
                <h3 class="wonder-name">${wonder.name}</h3>
                <span class="wonder-location"><i class="fa-solid fa-location-dot"></i> ${wonder.location}</span>
                <p class="wonder-desc">${wonder.desc}</p>
                <button class="btn btn-outline" onclick="openModal(${wonder.id})">Read History</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Gallery (Random usage of wonder images for now)
function initGallery() {
    const grid = document.getElementById('gallery-grid');
    // Repeating images for gallery effect
    const galleryImages = [...wonders, ...wonders].sort(() => 0.5 - Math.random()).slice(0, 8);
    
    galleryImages.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${item.image}" alt="Gallery Image">`;
        grid.appendChild(div);
    });
}

// Modal Logic
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-modal');
const downloadBtn = document.getElementById('download-btn');
let currentWonderId = null;

function openModal(id) {
    const wonder = wonders.find(w => w.id === id);
    if (!wonder) return;
    
    currentWonderId = wonder.id;
    modalBody.innerHTML = `
        <h2 style="font-family: var(--font-heading); color: var(--primary); font-size: 2.5rem; margin-bottom: 20px;">${wonder.name}</h2>
        <img src="${wonder.image}" class="detail-img" alt="${wonder.name}">
        <h4 style="color: #aaa; margin-bottom: 20px;">${wonder.location}</h4>
        <p style="font-size: 1.1rem; line-height: 1.8;">${wonder.history}</p>
    `;
    
    modal.style.display = 'flex';
}

closeBtn.onclick = () => {
    modal.style.display = 'none';
}

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Download Feature
downloadBtn.onclick = () => {
    if (!currentWonderId) return;
    const wonder = wonders.find(w => w.id === currentWonderId);
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(wonder.name, 20, 20);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Location: ${wonder.location}`, 20, 30);
    
    const splitText = doc.splitTextToSize(wonder.history, 170);
    doc.text(splitText, 20, 40);
    
    doc.text("\n\nDownloaded from Wonders World Website", 20, 100);
    
    doc.save(`${wonder.name}_History.pdf`);
};

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Submission (Simulated)
document.getElementById('feedback-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your feedback! We will get back to you soon.');
    e.target.reset();
});

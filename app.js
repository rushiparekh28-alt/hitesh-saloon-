/* ================================
   HITESH ULTIMATE SALON & SPA
   Application JavaScript
   ================================ */

'use strict';

// ============================
// STATE
// ============================
let currentPage = 'home';
let chatOpen = false;
let countersAnimated = false;

// ============================
// PRELOADER
// ============================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        initPage('home');
        initScrollReveal();
        startTestimonialCarousel();
        restoreSession();
    }, 2000);
});

// ============================
// NAVIGATION
// ============================
function navigate(page) {
    if (currentPage === page) return;

    // Hide current
    const current = document.getElementById(currentPage);
    if (current) {
        current.style.opacity = '0';
        current.style.transform = 'translateY(12px)';
        setTimeout(() => {
            current.classList.remove('active');
            current.style.opacity = '';
            current.style.transform = '';
        }, 350);
    }

    // Show new page
    setTimeout(() => {
        const next = document.getElementById(page);
        if (next) {
            next.classList.add('active');
            next.style.opacity = '0';
            next.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    next.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    next.style.opacity = '1';
                    next.style.transform = 'translateY(0)';
                    setTimeout(() => {
                        next.style.transition = '';
                        next.style.opacity = '';
                        next.style.transform = '';
                    }, 500);
                });
            });
            initPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Save to localStorage
            localStorage.setItem('lastPage', page);
        }
    }, 350);

    currentPage = page;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${page}`) link.classList.add('active');
    });

    // Re-trigger scroll reveals for new page
    setTimeout(() => triggerVisibleReveal(), 600);
}

function initPage(page) {
    if (page === 'about') initCounters();
    if (page === 'book') setMinDate();
    triggerVisibleReveal();
}

function restoreSession() {
    const savedPage = localStorage.getItem('lastPage');
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        document.getElementById('fullName').value = savedName;
    }
}

// ============================
// MOBILE MENU
// ============================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

function closeMobile() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
}

// ============================
// SCROLL HEADER SHRINK
// ============================
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    triggerVisibleReveal();
});

// ============================
// ZOHALON SCROLL REVEAL
// ============================
function initScrollReveal() {
    triggerVisibleReveal();
}

function triggerVisibleReveal() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;
    const elements = activePage.querySelectorAll('.reveal-up, .reveal-card');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            el.classList.add('visible');
        }
    });
}

// Also run on initial load for above-the-fold elements
document.querySelectorAll('.reveal-up, .reveal-card').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
});

// ============================
// ANIMATED COUNTERS (ABOUT)
// ============================
function initCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    setTimeout(() => {
        document.querySelectorAll('.counter-num').forEach(el => {
            const target = parseInt(el.getAttribute('data-target'), 10);
            const duration = 2000;
            const startTime = performance.now();
            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target);
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target;
            }
            requestAnimationFrame(update);
        });
    }, 800);
}

// ============================
// GENDER TABS (HAIR / SKIN)
// ============================
function switchTab(section, gender) {
    const gentsPanel = document.getElementById(`${section}Gents`);
    const ladiesPanel = document.getElementById(`${section}Ladies`);
    const gentsBtn = document.getElementById(`${section}GentsBtn`);
    const ladiesBtn = document.getElementById(`${section}LadiesBtn`);

    if (gender === 'gents') {
        gentsPanel.classList.remove('hidden');
        ladiesPanel.classList.add('hidden');
        gentsBtn.classList.add('active');
        ladiesBtn.classList.remove('active');
    } else {
        ladiesPanel.classList.remove('hidden');
        gentsPanel.classList.add('hidden');
        ladiesBtn.classList.add('active');
        gentsBtn.classList.remove('active');
    }
}

// ============================
// TESTIMONIAL CAROUSEL
// ============================
function startTestimonialCarousel() {
    const track = document.getElementById('testimonialTrack');
    if (!track) return;
    // Duplicate cards for infinite loop
    const cards = track.querySelectorAll('.testimonial-card');
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
}

// ============================
// BOOKING FORM
// ============================
function setMinDate() {
    const dateInput = document.getElementById('apptDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
    }
}

function submitBooking(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const gender = document.getElementById('gender').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('apptDate').value;
    const time = document.getElementById('apptTime').value;
    const notes = document.getElementById('notes').value.trim();

    // Save name
    if (fullName) localStorage.setItem('userName', fullName);

    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }) : date;
    const formattedTime = time ? convertTime12hr(time) : time;

    const message = `🌟 *New Appointment Request*
*Hitesh Ultimate Salon & Spa*

👤 *Name:* ${fullName}
📞 *Phone:* ${phone}
📧 *Email:* ${email || 'Not provided'}
⚧ *Gender:* ${gender}
✂️ *Service:* ${service}
📅 *Date:* ${formattedDate}
⏰ *Time:* ${formattedTime}
📝 *Notes:* ${notes || 'None'}

_Sent via Hitesh Ultimate Salon Website_ 🌐`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919375777799?text=${encodedMessage}`;

    // Show success
    document.getElementById('bookingForm').style.display = 'none';
    const success = document.getElementById('bookingSuccess');
    success.classList.remove('hidden');
    success.style.opacity = '0';
    setTimeout(() => { success.style.transition = 'opacity 0.5s ease'; success.style.opacity = '1'; }, 50);

    // Open WhatsApp
    setTimeout(() => { window.open(whatsappUrl, '_blank'); }, 800);
}

function convertTime12hr(time) {
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 || 12;
    return `${displayH}:${minutes} ${ampm}`;
}

function resetBooking() {
    document.getElementById('appointmentForm').reset();
    document.getElementById('bookingForm').style.display = '';
    document.getElementById('bookingSuccess').classList.add('hidden');
    const savedName = localStorage.getItem('userName');
    if (savedName) document.getElementById('fullName').value = savedName;
    setMinDate();
}

// ============================
// WHATSAPP QUICK BOOKING (Contact Page)
// ============================
function buildQuickMessage(name, area, time) {
    return `Greetings- Hitesh Ultimate Saloon.\nI'm ${name} from ${area}.\nI need to book a slot at ${time}.\nConsider this booking and reply YES for confirming.\nThanks.`;
}

function sendQuickWhatsApp(event) {
    event.preventDefault();
    const name = document.getElementById('wqName').value.trim();
    const area = document.getElementById('wqArea').value.trim();
    const time = document.getElementById('wqTime').value.trim();

    const message = buildQuickMessage(name, area, time);
    const whatsappUrl = `https://wa.me/919375777799?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Live preview — update as user types
function updateQuickPreview() {
    const name = (document.getElementById('wqName') || {}).value || '';
    const area = (document.getElementById('wqArea') || {}).value || '';
    const time = (document.getElementById('wqTime') || {}).value || '';
    const previewEl = document.getElementById('wqPreviewText');
    if (!previewEl) return;

    if (!name && !area && !time) {
        previewEl.textContent = 'Fill in the form above to preview your message...';
        return;
    }
    previewEl.textContent = buildQuickMessage(
        name || '<your name>',
        area || '<your area>',
        time || '<preferred time>'
    );
}

// Attach live preview listeners once DOM is ready
document.addEventListener('DOMContentLoaded', attachQuickPreviewListeners);
window.addEventListener('load', attachQuickPreviewListeners);

function attachQuickPreviewListeners() {
    ['wqName', 'wqArea', 'wqTime'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.dataset.previewBound) {
            el.addEventListener('input', updateQuickPreview);
            el.dataset.previewBound = '1';
        }
    });
}


// ============================
// AI CHAT ASSISTANT
// ============================
const SALON_CONTEXT = {
    name: 'Hitesh Ultimate Salon & Spa',
    location: 'Shop Number 1, Lalbaug Plaza Complex, Opposite Bank of Baroda, Main Road, Manjalpur, Vadodara – 390011, Gujarat',
    phone: '+91 93757 77799 / +91 84695 81273',
    instagram: '@hitesh.ultimate.salon',
    hours: 'Open All Days: 8:30 AM – 10:00 PM',
    hairGents: {
        'Hair Cut': '₹150',
        'Hair Wash': '₹50',
        'Beard': '₹100',
        'Head Massage': '₹120 / ₹200 / ₹500',
        'Hair Spa': '₹1,500',
        'Hair Spa with Treatment': '₹2,000',
        'Hair Color': '₹500',
        'Shaving Color': '₹200'
    },
    hairLadies: {
        'Hair Cut': '₹450',
        'Hair Wash': '₹150',
        'Head Massage': '₹200 / ₹500',
        'Hair Spa': '₹1,500',
        'Hair Spa with Treatment': '₹2,000',
        'Hair Color': 'Depends on colour & hair length'
    },
    skin: {
        'D-Tan': '₹300 / ₹500 / ₹600',
        'Clean-Up': '₹999 / ₹1,499',
        'Facial': '₹1,500 / ₹2,000 / ₹2,500 / ₹3,500 / ₹5,000'
    },
    beauty: {
        'Manicure & Pedicure': '₹2,000',
        'Makeup': '₹2,000'
    }
};

function toggleChat() {
    chatOpen = !chatOpen;
    const modal = document.getElementById('chatModal');
    if (chatOpen) modal.classList.add('open');
    else modal.classList.remove('open');
}

function sendChat() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    addChatMessage(text, 'user');
    input.value = '';

    // Show typing indicator
    const typing = addTypingIndicator();
    const delay = 700 + Math.random() * 600;

    setTimeout(() => {
        typing.remove();
        const response = getBotResponse(text);
        addChatMessage(response, 'bot');
    }, delay);
}

function addChatMessage(text, sender) {
    const messages = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = `<div class="msg-bubble">${text}</div>`;
    div.style.opacity = '0';
    div.style.transform = 'translateY(8px)';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    requestAnimationFrame(() => {
        div.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        div.style.opacity = '1';
        div.style.transform = 'translateY(0)';
    });
    return div;
}

function addTypingIndicator() {
    const messages = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = '<div class="msg-bubble"><div class="chat-typing"><span></span><span></span><span></span></div></div>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
}

function getBotResponse(input) {
    const q = input.toLowerCase();

    // Greetings
    if (/^(hi|hello|hey|namaste|helo|hai)/.test(q)) {
        return `🙏 Namaste! Welcome to <strong>Hitesh Ultimate Salon & Spa</strong>! I'm here to help you with services, prices, and bookings. What would you like to know?`;
    }

    // Timings
    if (/time|timing|open|hours|close|when/.test(q)) {
        return `🕐 We're open <strong>every day</strong> from <strong>8:30 AM to 10:00 PM</strong>.<br/>No holidays! Come visit us anytime. 😊`;
    }

    // Location / Address
    if (/where|location|address|map|direction|place|manjalpur/.test(q)) {
        return `📍 Find us at:<br/><strong>Shop No. 1, Lalbaug Plaza Complex,</strong><br/>Opposite Bank of Baroda, Main Road,<br/>Manjalpur, Vadodara – 390011, Gujarat.<br/><br/>Check our Contact page for the map! 🗺️`;
    }

    // Phone / Contact
    if (/phone|call|number|contact|reach/.test(q)) {
        return `📞 You can reach us at:<br/><strong>+91 93757 77799</strong><br/><strong>+91 84695 81273</strong><br/><br/>Or chat on WhatsApp using the green button! 💬`;
    }

    // Instagram
    if (/instagram|insta|social|follow/.test(q)) {
        return `📸 Follow us on Instagram!<br/><strong>@hitesh.ultimate.salon</strong><br/>We post our latest work, offers, and more! ✨`;
    }

    // Booking
    if (/book|appointment|reserve|slot|schedule/.test(q)) {
        return `📅 To book an appointment:<br/>1. Click <strong>"Book Now"</strong> in the menu<br/>2. Fill in your details and preferred service<br/>3. Submit to send us a WhatsApp message!<br/><br/>Or WhatsApp us directly at <strong>+91 93757 77799</strong> 📱`;
    }

    // Haircut prices
    if (/hair.*cut|cut.*hair|haircut/.test(q)) {
        return `✂️ <strong>Hair Cut Prices:</strong><br/>👨 Gents: <strong>₹150</strong><br/>👩 Ladies: <strong>₹450</strong><br/><br/>Our stylists give precision cuts tailored to your face shape! 💇`;
    }

    // Hair spa
    if (/hair.*spa|spa.*hair/.test(q)) {
        return `🌿 <strong>Hair Spa Prices:</strong><br/>Hair Spa: <strong>₹1,500</strong><br/>Hair Spa with Treatment: <strong>₹2,000</strong><br/><br/>Available for both Gents & Ladies. Deep conditioning for healthy, shiny hair! ✨`;
    }

    // Hair color
    if (/hair.*colou?r|colou?r.*hair/.test(q)) {
        return `🎨 <strong>Hair Color Prices:</strong><br/>👨 Gents Hair Color: <strong>₹500</strong><br/>👨 Shaving Color: <strong>₹200</strong><br/>👩 Ladies: <strong>Depends on color & hair length</strong><br/><br/>For ladies pricing, please visit or call us! 📞`;
    }

    // Beard
    if (/beard|shave|shaving/.test(q)) {
        return `💈 <strong>Beard & Shaving Services:</strong><br/>Beard Grooming: <strong>₹100</strong><br/>Shaving Color: <strong>₹200</strong><br/><br/>Expert beard shaping for a sharp, stylish look! 💪`;
    }

    // Head massage
    if (/massage|head.*massage|massage.*head/.test(q)) {
        return `😌 <strong>Head Massage Prices:</strong><br/>👨 Gents: <strong>₹120 / ₹200 / ₹500</strong><br/>👩 Ladies: <strong>₹200 / ₹500</strong><br/><br/>Relaxing scalp massage to relieve stress! 🌿`;
    }

    // Hair wash
    if (/hair.*wash|wash/.test(q)) {
        return `🚿 <strong>Hair Wash Prices:</strong><br/>👨 Gents: <strong>₹50</strong><br/>👩 Ladies: <strong>₹150</strong><br/><br/>Includes premium shampoo & conditioning! 🌟`;
    }

    // Facial
    if (/facial|face/.test(q)) {
        return `✨ <strong>Facial Prices:</strong><br/>₹1,500 / ₹2,000 / ₹2,500 / ₹3,500 / ₹5,000<br/><br/>Available for both Gents & Ladies. Luxurious treatments to rejuvenate your skin! 🌸`;
    }

    // D-Tan
    if (/d.?tan|detan|tan/.test(q)) {
        return `🌞 <strong>D-Tan Treatment Prices:</strong><br/>Basic: <strong>₹300</strong><br/>Standard: <strong>₹500</strong><br/>Premium: <strong>₹600</strong><br/><br/>Remove tan, dark spots & uneven tone! Available for Gents & Ladies.`;
    }

    // Clean up
    if (/clean.?up|cleanup|clean/.test(q)) {
        return `🧼 <strong>Clean-Up Prices:</strong><br/>Basic: <strong>₹999</strong><br/>Premium: <strong>₹1,499</strong><br/><br/>Deep pore cleansing & skin brightening! Available for Gents & Ladies. 💆`;
    }

    // Manicure / Pedicure
    if (/mani|pedi|nail|meni/.test(q)) {
        return `💅 <strong>Manicure & Pedicure:</strong><br/>Price: <strong>₹2,000</strong><br/><br/>Relaxing hand & foot care with nail shaping, cuticle care & polish. Available for Gents & Ladies! 🌸`;
    }

    // Makeup
    if (/makeup|make.?up|bridal|beauty/.test(q)) {
        return `💄 <strong>Makeup Services:</strong><br/>Price: <strong>₹2,000</strong><br/><br/>Expert makeup for parties, events, photoshoots & bridal occasions. Using premium cosmetics for a flawless finish! ✨`;
    }

    // All services / price list
    if (/service|price|list|all|menu/.test(q)) {
        return `📋 <strong>Our Services:</strong><br/><br/>
💇 <strong>Hair:</strong> Cut, Wash, Spa, Color, Massage, Beard<br/>
🧖 <strong>Skin:</strong> D-Tan, Clean-Up, Facial<br/>
💅 <strong>Beauty:</strong> Mani/Pedi, Makeup<br/><br/>
For detailed prices, check the menu above or ask about a specific service! 😊`;
    }

    // WhatsApp
    if (/whatsapp|wa|chat|message/.test(q)) {
        return `💬 Chat with us directly on WhatsApp!<br/><strong>+91 93757 77799</strong><br/><br/>Or use the green WhatsApp button (bottom-right corner) to start chatting instantly! 📱`;
    }

    // Thanks
    if (/thank|thanks|thx|thankyou/.test(q)) {
        return `😊 You're welcome! Is there anything else I can help you with? We look forward to seeing you at <strong>Hitesh Ultimate Salon & Spa</strong>! ✨`;
    }

    // Default
    return `🤔 I'm not sure about that, but our team can help!<br/><br/>📞 Call: <strong>+91 93757 77799</strong><br/>💬 WhatsApp us using the button below!<br/>🕐 Open All Days: <strong>8:30 AM – 10:00 PM</strong>`;
}

// ============================
// CLOSE CHAT ON OUTSIDE CLICK
// ============================
document.addEventListener('click', (e) => {
    const modal = document.getElementById('chatModal');
    const btn = document.getElementById('aiChatBtn');
    if (chatOpen && !modal.contains(e.target) && !btn.contains(e.target)) {
        chatOpen = false;
        modal.classList.remove('open');
    }
});

// ============================
// KEYBOARD SHORTCUTS
// ============================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (chatOpen) { chatOpen = false; document.getElementById('chatModal').classList.remove('open'); }
        closeMobile();
    }
});

// ============================
// INTERSECTION OBSERVER
// ============================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counters when counter section is visible
            if (entry.target.closest && entry.target.closest('.counters-section')) {
                initCounters();
            }
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Observe all reveal elements
function observeAll() {
    document.querySelectorAll('.reveal-up, .reveal-card').forEach(el => observer.observe(el));
}
observeAll();

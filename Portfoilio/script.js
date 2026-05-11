// PDF.js setup
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.12)';
    }
});

// Scroll Reveal Animation
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Add reveal class to elements
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll('section, .skill-category, .cert-card, .about-card, .hero-card');
    elementsToReveal.forEach(element => {
        element.classList.add('reveal');
    });
});

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #f56565, #e53e3e)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Skill bars animation on scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && !bar.style.width) {
            const width = bar.style.width || bar.getAttribute('style').match(/width:\s*(\d+%)/)?.[1];
            if (width) {
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            }
        }
    });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Add hover effect to certification cards
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotateX(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0)';
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add active navigation highlighting
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    .notification {
        font-family: 'Inter', sans-serif;
    }
    
    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = `
        body.loaded .reveal {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(loadedStyle);
});

// Add intersection observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all reveal elements
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(element => {
        observer.observe(element);
    });
});

// Certificate Viewer Modal
const modal = document.getElementById('certificateModal');
const modalTitle = document.getElementById('modalTitle');
const pdfImage = document.getElementById('pdfImage');
const closeModal = document.getElementById('closeModal');
const backBtn = document.getElementById('backBtn');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const zoomInBtn = document.getElementById('zoomIn');
const zoomOutBtn = document.getElementById('zoomOut');
const downloadBtn = document.getElementById('downloadCert');
const fitToWidthBtn = document.getElementById('fitToWidth');
const fitToPageBtn = document.getElementById('fitToPage');
const fullscreenToggleBtn = document.getElementById('fullscreenToggle');
const zoomSlider = document.getElementById('zoomSlider');
const zoomPercentage = document.getElementById('zoomPercentage');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');

let currentPDF = '';
let currentPage = 1;
let totalPages = 1;
let currentZoom = 1.0;
let pdfDoc = null;

// Function to render PDF page to JPG
async function renderPageToJPG(pdfDoc, pageNum) {
    const page = await pdfDoc.getPage(pageNum);
    const scale = 2;
    const viewport = page.getViewport({scale});
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    const renderContext = {
        canvasContext: context,
        viewport: viewport
    };
    await page.render(renderContext).promise;
    const jpgDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    return jpgDataUrl;
}

// Certificate card click handlers
document.querySelectorAll('.cert-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        const certName = card.getAttribute('data-cert');
        const pdfFile = card.getAttribute('data-pdf');
        openCertificateViewer(certName, pdfFile);
    });
});

// Open certificate viewer
async function openCertificateViewer(certName, pdfFile) {
    currentPDF = pdfFile;
    modalTitle.textContent = certName + ' - Certificate';
    
    // Show modal first
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Load PDF and convert to JPG with slight delay for proper rendering
    setTimeout(async () => {
        try {
            const pdfUrl = pdfFile;
            const loadingTask = pdfjsLib.getDocument(pdfUrl);
            pdfDoc = await loadingTask.promise;
            totalPages = pdfDoc.numPages;
            const jpgUrl = await renderPageToJPG(pdfDoc, 1);
            pdfImage.src = jpgUrl;
            updatePageInfo();
        } catch (error) {
            console.error('Error rendering PDF:', error);
            showNotification('Error loading certificate', 'error');
        }
    }, 100);
    
    // Reset zoom and page
    currentZoom = 1.0;
    currentPage = 1;
    updatePageInfo();
    
    showNotification(`Opening ${certName} certificate in full page`, 'info');
}

// Close modal
closeModal.addEventListener('click', closeModalHandler);

// Back button
backBtn.addEventListener('click', () => {
    closeModalHandler();
});

function closeModalHandler() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    pdfImage.src = '';
    pdfDoc = null;
}

// Close modal on background click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalHandler();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModalHandler();
    }
});

// PDF Navigation controls
prevPageBtn.addEventListener('click', async () => {
    if (currentPage > 1) {
        currentPage--;
        await updatePDFPage();
    }
});

nextPageBtn.addEventListener('click', async () => {
    if (currentPage < totalPages) {
        currentPage++;
        await updatePDFPage();
    }
});

// Zoom controls
zoomInBtn.addEventListener('click', () => {
    if (currentZoom < 2.0) {
        currentZoom = Math.min(2.0, currentZoom + 0.25);
        updatePDFZoom();
    }
});

zoomOutBtn.addEventListener('click', () => {
    if (currentZoom > 0.5) {
        currentZoom = Math.max(0.5, currentZoom - 0.25);
        updatePDFZoom();
    }
});

// Zoom slider control
zoomSlider.addEventListener('input', (e) => {
    currentZoom = e.target.value / 100;
    updatePDFZoom();
});

// Fit to width button
fitToWidthBtn.addEventListener('click', () => {
    currentZoom = 1.0; // Reset to 100% for width fitting
    updatePDFZoom();
    showNotification('Fit to width applied', 'info');
});

// Fit to page button
fitToPageBtn.addEventListener('click', () => {
    currentZoom = 0.75; // Slightly smaller for page fitting
    updatePDFZoom();
    showNotification('Fit to page applied', 'info');
});

// Fullscreen toggle button
fullscreenToggleBtn.addEventListener('click', () => {
    toggleFullscreen();
});

// Download certificate
downloadBtn.addEventListener('click', () => {
    downloadCertificate();
});

// Update PDF page
async function updatePDFPage() {
    const jpgUrl = await renderPageToJPG(pdfDoc, currentPage);
    pdfImage.src = jpgUrl;
    updatePageInfo();
}

// Update PDF zoom
function updatePDFZoom() {
    const zoomLevel = Math.round(currentZoom * 100);
    pdfImage.style.transform = `scale(${currentZoom})`;
    
    // Update slider and percentage display
    zoomSlider.value = zoomLevel;
    zoomPercentage.textContent = zoomLevel + '%';
    
    // Update button states
    updateZoomButtonStates();
}

// Update page information
function updatePageInfo() {
    currentPageSpan.textContent = currentPage;
    totalPagesSpan.textContent = totalPages;
    
    // Update button states
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages;
    
    // Update zoom button states
    updateZoomButtonStates();
}

// Update zoom button states
function updateZoomButtonStates() {
    zoomInBtn.disabled = currentZoom >= 2.0;
    zoomOutBtn.disabled = currentZoom <= 0.5;
}

// Toggle fullscreen mode
function toggleFullscreen() {
    const modalContent = document.querySelector('.modal-content');
    const isFullscreen = modalContent.classList.contains('fullscreen');
    
    if (!isFullscreen) {
        // Enter fullscreen
        modalContent.classList.add('fullscreen');
        fullscreenToggleBtn.innerHTML = '<i class="fas fa-compress-arrows-alt"></i>';
        fullscreenToggleBtn.title = 'Exit Fullscreen';
        
        // Use browser fullscreen API for true fullscreen
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
        
        showNotification('Full page fullscreen activated', 'info');
    } else {
        // Exit fullscreen
        modalContent.classList.remove('fullscreen');
        fullscreenToggleBtn.innerHTML = '<i class="fas fa-expand-arrows-alt"></i>';
        fullscreenToggleBtn.title = 'Toggle Fullscreen';
        
        // Exit browser fullscreen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        
        showNotification('Fullscreen mode deactivated', 'info');
    }
}

// Handle fullscreen change events
document.addEventListener('fullscreenchange', handleFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
document.addEventListener('msfullscreenchange', handleFullscreenChange);

function handleFullscreenChange() {
    const modalContent = document.querySelector('.modal-content');
    const isBrowserFullscreen = document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement;
    
    if (!isBrowserFullscreen && modalContent.classList.contains('fullscreen')) {
        // Browser exited fullscreen, update UI
        modalContent.classList.remove('fullscreen');
        fullscreenToggleBtn.innerHTML = '<i class="fas fa-expand-arrows-alt"></i>';
        fullscreenToggleBtn.title = 'Toggle Fullscreen';
    }
}

// Download certificate function
function downloadCertificate() {
    const link = document.createElement('a');
    link.href = pdfImage.src;
    link.download = currentPDF.replace('.pdf', '.jpg');
    link.click();
    showNotification('Certificate JPG download started', 'success');
}

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

pdfFrame.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

pdfFrame.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next page
            nextPageBtn.click();
        } else {
            // Swipe right - previous page
            prevPageBtn.click();
        }
    }
}

// Add keyboard navigation for PDF viewer
document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
        switch(e.key) {
            case 'ArrowLeft':
                prevPageBtn.click();
                break;
            case 'ArrowRight':
                nextPageBtn.click();
                break;
            case '+':
            case '=':
                zoomInBtn.click();
                break;
            case '-':
            case '_':
                zoomOutBtn.click();
                break;
            case 'w':
            case 'W':
                fitToWidthBtn.click();
                break;
            case 'p':
            case 'P':
                fitToPageBtn.click();
                break;
            case 'f':
            case 'F':
                fullscreenToggleBtn.click();
                break;
            case 'd':
            case 'D':
                downloadBtn.click();
                break;
            case 'Escape':
                closeModalHandler();
                break;
        }
    }
});

// Add smooth hover transitions for all interactive elements
document.querySelectorAll('button, .btn, .nav-link, .social-link').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// Console welcome message
console.log('%c🚀 Welcome to Fraz Nadeem\'s Portfolio!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with passion and modern web technologies', 'color: #764ba2; font-size: 14px;');

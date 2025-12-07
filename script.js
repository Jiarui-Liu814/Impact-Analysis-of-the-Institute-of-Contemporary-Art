document.addEventListener('DOMContentLoaded', () => {
 const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const targets = document.querySelectorAll('.split-panel, .feature-row, .spec-sheet, .memo-container, .analysis-block, .rec-card, .mission-container, .interview-block, .file-box');
    
    animateTargets.forEach(target => {
        target.style.opacity = '0';
        target.style.transform = 'translateY(30px)';
        target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(target);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    console.log("%c ICA IMPACT REPORT ", "background: #FF3300; color: white; padding: 5px; font-weight: bold;");
    console.log("Analysis by Jiarui Liu. Unofficial Design.");
});


const surveyForm = document.getElementById('teen-survey');
if(surveyForm) {
    surveyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = surveyForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "DATA RECEIVED. PIZZA UNLOCKED.";
        btn.style.backgroundColor = "#FF3300"; 
        btn.style.color = "white";
        btn.style.borderColor = "#FF3300";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "white";
            btn.style.color = "black";
            btn.style.borderColor = "black";
            surveyForm.reset();
        }, 3000);
    });
}

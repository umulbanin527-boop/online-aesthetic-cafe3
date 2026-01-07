function changeWelcomeMessage() {
    const messageElement = document.getElementById('welcome-message');
    const button = document.getElementById('js-trigger-button');

    if (messageElement && button) {
        if (messageElement.textContent.includes('Welcome to Banin')) {
            messageElement.innerHTML = "🎉 <strong>Special Offer!</strong> Enjoy 20% off your next order by using code <strong class='promo-code'>BANIN20</strong>";
            button.textContent = "✨ Reset Message";
            button.classList.add('button-highlight-bg');
        } else {
            messageElement.textContent = "Welcome to Banin's, where every cup is a masterpiece and every bite is a perfect escape.";
            button.textContent = "✨ Reveal Special Offer";
            button.classList.remove('button-highlight-bg');
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

const balanceCheckForm = document.querySelector('.balance-check-form');
if (balanceCheckForm) {
    balanceCheckForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const cardNumber = document.getElementById('card-number').value;
        const pin = document.getElementById('pin').value;
        
        // This would normally make an API call to check balance
        alert(`Checking balance for card: ${cardNumber}\nThis is a demo. In production, this would connect to your backend.`);
    });
}

const forms = document.querySelectorAll('.cafe-form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        // Add custom validation or processing here if needed
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#ff6b6b';
            } else {
                field.style.borderColor = 'rgba(60, 47, 47, 0.2)';
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });
});

const amountTags = document.querySelectorAll('.amount-tag');
amountTags.forEach(tag => {
    tag.addEventListener('click', function() {
        // Remove active class from all tags
        amountTags.forEach(t => t.classList.remove('amount-tag-active'));
        // Add active class to clicked tag
        this.classList.add('amount-tag-active');
        
        // Update amount in form if it exists
        const amountSelect = document.getElementById('amount');
        if (amountSelect) {
            const value = this.textContent.replace('$', '');
            amountSelect.value = value;
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.3s ease-in';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 50);
        });
    });
});

console.log('%c☕ Welcome to Banin\'s Cafe! %c', 
    'font-size: 20px; font-weight: bold; color: #E5B880;',
    'font-size: 14px; color: #3C2F2F;'
);
console.log('Crafted with ❤️ for an aesthetic experience.');

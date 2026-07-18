document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Theme Initialization
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // 2. Animate Progress Bar on Load
    const progressBar = document.querySelector('.progress-bar-fill');
    if (progressBar) {
        // Temporarily set to 0, then animate to target
        const targetWidth = progressBar.style.width;
        progressBar.style.width = '0%';
        setTimeout(() => {
            progressBar.style.width = targetWidth;
        }, 300);
    }

    // 3. Connect Buttons Interaction
    const connectBtns = document.querySelectorAll('.btn-connect');
    connectBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.innerText === 'Connect') {
                this.innerHTML = '<i class="fa-solid fa-check"></i> Sent';
                this.style.background = '#10b981'; // Green success color
            } else {
                this.innerHTML = 'Connect';
                this.style.background = ''; // Revert to CSS default
            }
        });
    });

    // 4. Handle Pending Requests (Accept/Decline)
    const requestItems = document.querySelectorAll('.request-item');
    requestItems.forEach(item => {
        const acceptBtn = item.querySelector('.btn-accept');
        const declineBtn = item.querySelector('.btn-decline');

        if (acceptBtn && declineBtn) {
            acceptBtn.addEventListener('click', () => {
                item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                item.style.opacity = '0';
                item.style.transform = 'translateX(20px)';
                setTimeout(() => item.remove(), 300);
            });

            declineBtn.addEventListener('click', () => {
                item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                setTimeout(() => item.remove(), 300);
            });
        }
    });

    // 5. Join Session Buttons Interaction
    const joinBtns = document.querySelectorAll('.btn-join');
    joinBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.innerText !== 'Joined') {
                this.innerHTML = 'Joined <i class="fa-solid fa-circle-check"></i>';
                this.style.background = 'var(--primary-color)';
                this.style.color = 'white';
            }
        });
    });

});
        // Accordion functionality
        document.querySelectorAll('.accordion-item').forEach(item => {
            item.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                document.querySelectorAll('.accordion-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.accordion-header span:last-child').textContent = '+';
                });
                
                if (!isActive) {
                    item.classList.add('active');
                    item.querySelector('.accordion-header span:last-child').textContent = '−';
                }
            });
        });

        // Fragrance selector
        document.querySelectorAll('.fragrance-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.fragrance-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Newsletter form
        document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing!');
        });   
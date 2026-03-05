 window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.getElementById('parallax-bg');
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
            
            // Header shrink effect
            const header = document.getElementById('header');
            if (scrolled > 100) {
                header.style.padding = '0.5rem 0';
                header.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                header.style.padding = '0';
                header.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        });

        // Reveal Animation on Scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Animate progress bars
                    if (entry.target.querySelector('.progress-fill')) {
                        entry.target.querySelectorAll('.progress-fill').forEach(bar => {
                            bar.style.width = bar.getAttribute('data-width');
                        });
                    }
                    
                    // Animate numbers
                    if (entry.target.querySelector('.stat-number')) {
                        entry.target.querySelectorAll('.stat-number').forEach(num => {
                            animateValue(num, 0, parseInt(num.getAttribute('data-target')), 2000);
                        });
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Number Animation Function
        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                obj.innerHTML = Math.floor(progress * (end - start) + start);
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    obj.innerHTML = end + (obj.getAttribute('data-target') === '98' ? '%' : obj.getAttribute('data-target') === '50' ? 'K+' : obj.getAttribute('data-target') === '24' ? '/7' : '+');
                }
            };
            window.requestAnimationFrame(step);
        }

        // Form Submission
        function handleSubmit(e) {
            e.preventDefault();
            alert('Thank you for your message! Our team will contact you within 24 hours.');
            e.target.reset();
        }

        // Mobile Menu Toggle
        function toggleMenu() {
            const nav = document.querySelector('nav');
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            if (nav.style.display === 'flex') {
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = 'var(--primary-black)';
                nav.style.flexDirection = 'column';
                nav.style.padding = '2rem';
                nav.style.borderTop = '1px solid rgba(255,255,255,0.1)';
            }
        }

        // Smooth scroll for anchor links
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

        // Add hover effect to topic cards
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
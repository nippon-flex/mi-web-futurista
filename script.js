// Loader
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 1500);
        });

        // Canvas de Partículas
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particles = [];

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.color = Math.random() > 0.5 ? '0, 212, 255' : '178, 75, 243';
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const numberOfParticles = (canvas.width * canvas.height) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let particle of particles) {
                particle.update();
                particle.draw();
            }
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        // Navegación
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        const navbar = document.getElementById('navbar');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Carruseles
        function scrollCarousel(carouselId, direction) {
            const carousel = document.getElementById(carouselId);
            const scrollAmount = 400;
            carousel.scrollBy({
                left: direction * scrollAmount,
                behavior: 'smooth'
            });
        }

        // FAQ Accordion
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                faqItem.classList.toggle('active');
            });
        });

        // Formulario de Agendar Cita
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const message = document.getElementById('message').value;

            const whatsappMessage = `¡Hola Gloriana! 👋\n\nQuiero agendar una cita:\n\n` +
                `👤 Nombre: ${name}\n` +
                `📱 Teléfono: ${phone}\n` +
                `✨ Servicio: ${service}\n` +
                `📅 Fecha: ${date}\n` +
                `⏰ Hora: ${time}\n` +
                `💬 Comentarios: ${message || 'Ninguno'}`;

            const whatsappURL = `https://wa.me/593992813230?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappURL, '_blank');
        });

        // Asistente IA
        const aiButton = document.getElementById('aiButton');
        const aiChat = document.getElementById('aiChat');
        const aiClose = document.getElementById('aiClose');
        const aiSend = document.getElementById('aiSend');
        const aiInput = document.getElementById('aiInput');
        const aiMessages = document.getElementById('aiMessages');

        aiButton.addEventListener('click', () => {
            aiChat.classList.add('active');
        });

        aiClose.addEventListener('click', () => {
            aiChat.classList.remove('active');
        });

        const responses = {
            'servicios': 'Ofrezco: Balayage (rubio, morena iluminada, cenizo, platinado), Coloración, Keratina TRUSS, Manicura, Tratamientos TRUSS y Cortes Modernos. ¿Sobre cuál te gustaría saber más?',
            'balayage': 'El balayage es una técnica de iluminación que crea un efecto natural y degradado. Ofrezco: Rubio, Morena Iluminada, Cenizo y Platinado. Toma 3-4 horas y dura varios meses.',
            'precio': 'Los precios varían según el servicio y largo de cabello. Por favor contáctame por WhatsApp al +593 99 281 3230 para una cotización personalizada.',
            'horario': 'Atiendo de Lunes a Sábado de 9:00 a 19:00. Domingos solo con cita previa. ¿Te gustaría agendar?',
            'ubicacion': 'Estoy ubicada en Alonso de Angulo y Pedro de Alfaro, Quito (Código Plus: QF3H56J). Muy cerca del centro de la ciudad.',
            'agendar': '¡Perfecto! Te puedo agendar por WhatsApp. Click aquí: https://wa.me/593992813230 o usa el formulario en la página.',
            'keratina': 'La Keratina TRUSS es un tratamiento premium que alisa, reconstruye y da brillo al cabello. Dura 3-5 meses. Tengo opciones para todos los largos.',
            'tratamientos': 'Los tratamientos TRUSS incluyen: Hidratante, Miracle Hair Spa, Infusion para Rubias, Detox, Sellado Brillo y Matiz Post-Balayage. ¿Cuál te interesa?',
            'productos': 'Uso exclusivamente productos originales TRUSS, marca premium reconocida internacionalmente por su calidad y resultados profesionales.',
            'default': 'Interesante pregunta! Para información más detallada, te recomiendo contactarme por WhatsApp: +593 99 281 3230. Estaré encantada de ayudarte personalmente. 😊'
        };

        function addMessage(text, isBot = false) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `ai-message ${isBot ? 'bot' : 'user'}`;
            messageDiv.textContent = text;
            aiMessages.appendChild(messageDiv);
            aiMessages.scrollTop = aiMessages.scrollHeight;
        }

        function getAIResponse(userMessage) {
            const lowerMessage = userMessage.toLowerCase();

            for (let key in responses) {
                if (lowerMessage.includes(key)) {
                    return responses[key];
                }
            }

            return responses['default'];
        }

        function sendMessage() {
            const message = aiInput.value.trim();
            if (message === '') return;

            addMessage(message, false);
            aiInput.value = '';

            setTimeout(() => {
                const response = getAIResponse(message);
                addMessage(response, true);
            }, 500);
        }

        aiSend.addEventListener('click', sendMessage);
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Animaciones al scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            section.style.transition = 'all 0.6s ease';
            observer.observe(section);
        });

        // Smooth scroll para navegación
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

        // Auto-scroll en carruseles
        let autoScrollIntervals = {};

        function startAutoScroll(carouselId, interval = 5000) {
            autoScrollIntervals[carouselId] = setInterval(() => {
                const carousel = document.getElementById(carouselId);
                const maxScroll = carousel.scrollWidth - carousel.clientWidth;

                if (carousel.scrollLeft >= maxScroll - 10) {
                    carousel.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollCarousel(carouselId, 1);
                }
            }, interval);
        }

        function stopAutoScroll(carouselId) {
            if (autoScrollIntervals[carouselId]) {
                clearInterval(autoScrollIntervals[carouselId]);
            }
        }

        startAutoScroll('servicesCarousel', 6000);
        startAutoScroll('galleryCarousel', 4000);

        ['servicesCarousel', 'galleryCarousel'].forEach(id => {
            const carousel = document.getElementById(id);
            carousel.addEventListener('mouseenter', () => stopAutoScroll(id));
            carousel.addEventListener('mouseleave', () => startAutoScroll(id));
        });

        // Validación de fecha mínima en formulario
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // Console log de bienvenida
        console.log('%c¡Bienvenida a Gloriana Millán Peluquería! ✨', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
        console.log('%cWeb diseñada con tecnología futurista para resaltar tu belleza', 'color: #b24bf3; font-size: 14px;');
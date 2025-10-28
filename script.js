// Initialize particles.js
document.addEventListener('DOMContentLoaded', function() {
    // Particles.js configuration
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#e94560"
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#e94560",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.4
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }

    // Initialize the application
    initApp();
});

// Application initialization
function initApp() {
    // Navigation functionality
    initNavigation();
    
    // Hero section animations
    initHeroAnimations();
    
    // Impact section interactions
    initImpactInteractions();
    
    // Game functionality
    initGame();
    
    // Modal functionality
    initModal();
    
    // Scroll animations
    initScrollAnimations();
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Hero section animations
function initHeroAnimations() {
    // Animate statistics counters
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    statNumber.textContent = Math.floor(current);
                }, 16);
                
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
    
    // Learn more button functionality
    document.getElementById('learn-more-btn').addEventListener('click', function() {
        document.getElementById('threats').scrollIntoView({ behavior: 'smooth' });
    });
}

// Impact section interactions
function initImpactInteractions() {
    const impactPoints = document.querySelectorAll('.impact-point');
    const impactItems = document.querySelectorAll('.impact-item');
    
    impactPoints.forEach(point => {
        point.addEventListener('click', function() {
            const impactType = this.getAttribute('data-impact');
            
            // Remove active class from all impact items
            impactItems.forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to corresponding impact item
            document.querySelector(`.impact-item[data-impact="${impactType}"]`).classList.add('active');
            
            // Add pulse animation to the clicked point
            this.querySelector('.point-pulse').style.animation = 'none';
            setTimeout(() => {
                this.querySelector('.point-pulse').style.animation = 'pulse 2s infinite';
            }, 10);
        });
    });
}

// Game functionality
function initGame() {
    const gameIntro = document.getElementById('game-intro');
    const gameInterface = document.getElementById('game-interface');
    const gameComplete = document.getElementById('game-complete');
    const startGameBtn = document.getElementById('start-game-btn');
    const restartGameBtn = document.getElementById('restart-game-btn');
    const nextBtn = document.getElementById('next-btn');
    
    // Game scenarios
    const scenarios = [
        {
            title: "Telepon Palsu dari Bank",
            description: "Anda menerima telepon dari seseorang yang mengaku sebagai petugas bank. Dia mengatakan ada aktivitas mencurigakan di rekening Anda dan meminta Anda memberikan kode OTP yang baru saja dikirim ke HP Anda untuk 'mengamankan akun'.",
            actions: [
                {
                    text: "Berikan kode OTP untuk mengamankan akun",
                    icon: "fas fa-key",
                    correct: false,
                    feedback: "Salah! Jangan pernah memberikan kode OTP kepada siapapun melalui telepon. Bank tidak akan meminta kode OTP melalui telepon."
                },
                {
                    text: "Tutup telepon dan hubungi call center bank",
                    icon: "fas fa-phone-slash",
                    correct: true,
                    feedback: "Benar! Selalu verifikasi melalui saluran resmi bank yang Anda ketahui, bukan melalui nomor yang diberikan oleh penelpon."
                },
                {
                    text: "Minta identitas lengkap petugas bank",
                    icon: "fas fa-id-card",
                    correct: false,
                    feedback: "Salah! Meskipun meminta identitas adalah langkah awal, penyerang bisa memberikan informasi palsu. Yang terbaik adalah mengakhiri panggilan dan menghubungi bank langsung."
                },
                {
                    text: "Beri informasi terbatas untuk verifikasi",
                    icon: "fas fa-info-circle",
                    correct: false,
                    feedback: "Salah! Jangan berikan informasi apapun, bahkan yang tampaknya tidak sensitif. Penyerang dapat menggunakan informasi tersebut untuk menargetkan Anda lebih lanjut."
                }
            ]
        },
        {
            title: "Penawaran Investasi Bodong",
            description: "Anda dihubungi melalui WhatsApp oleh seseorang yang menawarkan investasi dengan return 5% per bulan. Dia mengirim brosur profesional dan testimoni dari 'investor sukses'. Untuk bergabung, Anda diminta mentransfer uang ke rekening pribadi.",
            actions: [
                {
                    text: "Transfer uang karena returnnya menjanjikan",
                    icon: "fas fa-money-bill-wave",
                    correct: false,
                    feedback: "Salah! Investasi dengan return tinggi dalam waktu singkat hampir selalu penipuan. OJK melarang investasi bodong dengan iming-iming return tidak wajar."
                },
                {
                    text: "Cek legalitas di website OJK",
                    icon: "fas fa-search",
                    correct: true,
                    feedback: "Benar! Selalu verifikasi legalitas investasi melalui situs resmi OJK sebelum menginvestasikan uang."
                },
                {
                    text: "Minta waktu untuk pertimbangan",
                    icon: "fas fa-clock",
                    correct: false,
                    feedback: "Salah! Meskipun meminta waktu adalah baik, yang terbaik adalah menghentikan komunikasi dan melaporkan penawaran mencurigakan kepada OJK."
                },
                {
                    text: "Investasi jumlah kecil sebagai percobaan",
                    icon: "fas fa-vial",
                    correct: false,
                    feedback: "Salah! Jangan pernah menginvestasikan uang, bahkan dalam jumlah kecil, kepada pihak yang tidak terverifikasi. Ini adalah taktik umum penipuan."
                }
            ]
        },
        {
            title: "Email Phishing Pengiriman Paket",
            description: "Anda menerima email yang mengaku dari jasa kurir terkemuka. Email tersebut mengatakan paket Anda tertahan di gudang karena masalah alamat dan meminta Anda mengklik link untuk memperbarui informasi pengiriman.",
            actions: [
                {
                    text: "Klik link dan perbarui informasi",
                    icon: "fas fa-mouse-pointer",
                    correct: false,
                    feedback: "Salah! Jangan pernah mengklik link dalam email yang meminta informasi pribadi. Selalu kunjungi website resmi secara langsung."
                },
                {
                    text: "Cek status paket di website resmi",
                    icon: "fas fa-globe",
                    correct: true,
                    feedback: "Benar! Selalu gunakan website resmi perusahaan untuk memverifikasi informasi, bukan melalui link dalam email."
                },
                {
                    text: "Hubungi kurir melalui telepon",
                    icon: "fas fa-phone",
                    correct: true,
                    feedback: "Benar! Verifikasi melalui saluran resmi adalah cara terbaik untuk memastikan keaslian komunikasi."
                },
                {
                    text: "Abaikan email tersebut",
                    icon: "fas fa-times",
                    correct: false,
                    feedback: "Salah! Meskipun tidak mengklik link, Anda harus melaporkan email phishing kepada perusahaan kurir untuk melindungi pengguna lain."
                }
            ]
        },
        {
            title: "Penipuan Mengatasnamakan Keluarga",
            description: "Anda menerima telepon darurat dari seseorang yang mengaku sebagai keponakan Anda. Dia mengatakan sedang dalam masalah dan membutuhkan uang segera untuk biaya rumah sakit. Suaranya terdengar panik dan meminta Anda mentransfer uang ke rekening yang tidak dikenal.",
            actions: [
                {
                    text: "Transfer uang segera karena keadaan darurat",
                    icon: "fas fa-paper-plane",
                    correct: false,
                    feedback: "Salah! Jangan pernah mentransfer uang tanpa memverifikasi identitas dan situasi sebenarnya melalui kontak yang sudah diketahui."
                },
                {
                    text: "Hubungi keluarga melalui nomor yang dikenal",
                    icon: "fas fa-address-book",
                    correct: true,
                    feedback: "Benar! Selalu verifikasi keadaan darurat melalui kontak yang sudah Anda kenal dan percayai."
                },
                {
                    text: "Minta bukti foto atau video",
                    icon: "fas fa-camera",
                    correct: false,
                    feedback: "Salah! Penyerang dapat memalsukan bukti visual. Yang terbaik adalah menghubungi langsung melalui saluran terpercaya."
                },
                {
                    text: "Tanyakan detail pribadi untuk verifikasi",
                    icon: "fas fa-question",
                    correct: false,
                    feedback: "Salah! Penyerang mungkin telah mengumpulkan informasi pribadi dari media sosial. Verifikasi melalui saluran independen adalah yang terbaik."
                }
            ]
        },
        {
            title: "Aplikasi Mobile Palsu",
            description: "Anda menemukan aplikasi di toko aplikasi yang menjanjikan fitur premium gratis untuk layanan streaming favorit Anda. Aplikasi tersebut meminta izin akses yang luas ke ponsel Anda, termasuk kontak, file media, dan lokasi.",
            actions: [
                {
                    text: "Instal aplikasi dan berikan izin",
                    icon: "fas fa-download",
                    correct: false,
                    feedback: "Salah! Aplikasi yang meminta izin berlebihan untuk fungsi sederhana seringkali adalah malware yang menyamar."
                },
                {
                    text: "Cari ulasan dan rating aplikasi",
                    icon: "fas fa-star",
                    correct: true,
                    feedback: "Benar! Selalu periksa ulasan, rating, dan pengembang aplikasi sebelum menginstal."
                },
                {
                    text: "Instal tapi batasi izin",
                    icon: "fas fa-user-shield",
                    correct: false,
                    feedback: "Salah! Meskipun membatasi izin adalah baik, aplikasi mencurigakan tetap dapat membahayakan perangkat Anda."
                },
                {
                    text: "Gunakan aplikasi resmi saja",
                    icon: "fas fa-mobile-alt",
                    correct: true,
                    feedback: "Benar! Selalu gunakan aplikasi resmi dari toko aplikasi terpercaya untuk menghindari malware."
                }
            ]
        }
    ];

    let currentScenario = 0;
    let score = 0;
    let selectedAnswer = null;
    let answered = false;
    
    // Start game button
    startGameBtn.addEventListener('click', function() {
        gameIntro.style.display = 'none';
        gameInterface.style.display = 'block';
        startGame();
    });
    
    // Restart game button
    restartGameBtn.addEventListener('click', function() {
        gameComplete.style.display = 'none';
        gameInterface.style.display = 'block';
        startGame();
    });
    
    // Next button
    nextBtn.addEventListener('click', function() {
        if (currentScenario < scenarios.length - 1) {
            currentScenario++;
            loadScenario(currentScenario);
            updateGameDisplay();
            resetGameState();
        } else {
            endGame();
        }
    });
    
    // Start the game
    function startGame() {
        currentScenario = 0;
        score = 0;
        
        updateGameDisplay();
        loadScenario(currentScenario);
        resetGameState();
    }
    
    // Update game display
    function updateGameDisplay() {
        document.getElementById('level-display').textContent = currentScenario + 1;
        document.getElementById('score-display').textContent = score;
        document.getElementById('questions-left').textContent = scenarios.length - currentScenario;
        document.getElementById('progress-text').textContent = `${currentScenario + 1}/${scenarios.length}`;
        document.getElementById('progress-fill').style.width = `${((currentScenario) / scenarios.length) * 100}%`;
    }
    
    // Load a scenario
    function loadScenario(index) {
        const scenario = scenarios[index];
        const scenarioElement = document.getElementById('game-scenario');
        const actionsElement = document.getElementById('game-actions');
        const feedbackElement = document.getElementById('game-feedback');
        const navigationElement = document.getElementById('game-navigation');
        
        // Clear previous content
        scenarioElement.innerHTML = '';
        actionsElement.innerHTML = '';
        feedbackElement.style.display = 'none';
        navigationElement.style.display = 'none';
        
        // Create scenario content
        const scenarioContent = document.createElement('div');
        scenarioContent.className = 'scenario-content';
        scenarioContent.innerHTML = `
            <h3>${scenario.title}</h3>
            <p>${scenario.description}</p>
        `;
        scenarioElement.appendChild(scenarioContent);
        
        // Shuffle actions randomly
        const shuffledActions = [...scenario.actions].sort(() => Math.random() - 0.5);
        
        // Create action buttons
        shuffledActions.forEach((action, i) => {
            const actionBtn = document.createElement('button');
            actionBtn.className = 'action-btn';
            actionBtn.innerHTML = `
                <i class="${action.icon}"></i>
                <span>${action.text}</span>
            `;
            actionBtn.addEventListener('click', function() {
                if (!answered) {
                    handleAction(action.correct, action.feedback, actionBtn);
                }
            });
            actionsElement.appendChild(actionBtn);
        });
    }
    
    // Handle user action
    function handleAction(isCorrect, feedback, button) {
        answered = true;
        selectedAnswer = button;
        
        const feedbackElement = document.getElementById('game-feedback');
        const navigationElement = document.getElementById('game-navigation');
        
        // Update score and button styling
        if (isCorrect) {
            score += 20;
            button.classList.add('correct');
            feedbackElement.className = 'game-feedback feedback-correct';
        } else {
            button.classList.add('incorrect');
            feedbackElement.className = 'game-feedback feedback-incorrect';
            
            // Highlight correct answer
            const actionButtons = document.querySelectorAll('.action-btn');
            actionButtons.forEach(btn => {
                const actionText = btn.querySelector('span').textContent;
                const correctAction = scenarios[currentScenario].actions.find(a => a.correct);
                if (actionText === correctAction.text) {
                    btn.classList.add('correct');
                }
            });
        }
        
        // Show feedback and navigation
        feedbackElement.innerHTML = feedback;
        feedbackElement.style.display = 'block';
        navigationElement.style.display = 'flex';
        
        // Update display
        updateGameDisplay();
    }
    
    // Reset game state for next question
    function resetGameState() {
        answered = false;
        selectedAnswer = null;
    }
    
    // End the game
    function endGame() {
        gameInterface.style.display = 'none';
        gameComplete.style.display = 'block';
        
        document.getElementById('final-score').textContent = score;
        document.getElementById('correct-answers').textContent = Math.floor(score / 20);
        document.getElementById('total-questions').textContent = scenarios.length;
        
        const completionMessage = document.getElementById('completion-message');
        
        if (score >= 80) {
            completionMessage.innerHTML = `
                <h4>Ahli Keamanan Digital!</h4>
                <p>Anda memiliki pengetahuan yang sangat baik tentang social engineering dan tahu cara melindungi diri dengan efektif. Pertahankan kewaspadaan Anda!</p>
            `;
        } else if (score >= 60) {
            completionMessage.innerHTML = `
                <h4>Pengguna Waspada</h4>
                <p>Anda memiliki pemahaman yang baik tentang social engineering, tetapi masih ada area yang dapat ditingkatkan. Terus belajar dan berhati-hati!</p>
            `;
        } else {
            completionMessage.innerHTML = `
                <h4>Perlu Peningkatan Kewaspadaan</h4>
                <p>Anda rentan terhadap serangan social engineering. Pelajari lebih lanjut tentang teknik penipuan dan cara melindungi diri Anda.</p>
            `;
        }
    }
}

// Modal functionality
function initModal() {
    const videoModal = document.getElementById('video-modal');
    const watchVideoBtn = document.getElementById('watch-video-btn');
    const closeModal = document.querySelector('.close-modal');
    
    // Open modal
    watchVideoBtn.addEventListener('click', function() {
        videoModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        videoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === videoModal) {
            videoModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.threat-card, .impact-item, .protection-card, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add slight delay to ensure all elements are loaded
    setTimeout(() => {
        document.querySelector('.hero-content').classList.add('loaded');
    }, 500);
});

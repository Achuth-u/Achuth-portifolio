document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close nav menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 2. Typing Effect in Hero
    const typedTextSpan = document.querySelector('.typed-text');
    const roles = ["Video Editor", "Motion Designer", "B.Tech CSE Graduate", "AI Creator", "Web Developer"];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newRoleDelay = 2000;
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newRoleDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, newRoleDelay - 1000);
    }

    // 3. Portfolio Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            // Add active class to clicked button
            e.target.classList.add('active');

            const filter = e.target.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Show or hide cards based on filter
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    // Optional: Add entrance animation class
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                }
            });
        });
    });

    // 4. Project Details Map & Modal Logic
    const projectsData = {
        'arjun_reel': {
            title: 'Arjun Reel',
            category: 'Reels & Shorts',
            desc: 'Dynamic actor showcase reel. I edited this using tight beat-sync, custom speed ramping, and dramatic color grading. The focus was to highlight the actor\'s motion, energy, and screen presence with transitions and custom sound effects.',
            tools: ['Premiere Pro', 'After Effects', 'Audition'],
            duration: '0:30 mins',
            bgImage: 'assets/video-edit.png'
        },
        'lays_motion': {
            title: 'Lays Motion Graphics',
            category: 'Motion Graphics',
            desc: 'A conceptual motion graphics advertisement design for Lays. Developed custom shapes, clean logo transformations, and fluid liquid-style animations in After Effects to present the product layers in an engaging 15-second format.',
            tools: ['After Effects', 'Illustrator', 'Premiere Pro'],
            duration: '0:15 mins',
            bgImage: 'assets/motion-graphics.png'
        },
        'ai_alien': {
            title: 'Gen-4 Alien Attack',
            category: 'AI Video',
            desc: 'A sci-fi cinematic sequence made using Runway Gen-4 Turbo. Leveraged complex camera motion prompt variables (zoom/pan) to create a clean alien ship descent into a quiet village, finished with audio post-production.',
            tools: ['Runway Gen-4 Turbo', 'Premiere Pro', 'Photoshop'],
            duration: '0:10 mins',
            bgImage: 'assets/ai-video.png'
        },
        'china_cinematic': {
            title: 'Cinematic China Vlog',
            category: 'Long Videos',
            desc: 'A high-end cinematic travel vlog summarizing architectural vlogging in China. I worked on sound pacing, combining environmental foley sounds with traditional instruments, and matched color spaces across multiple cameras.',
            tools: ['Premiere Pro', 'DaVinci Resolve', 'Audition'],
            duration: '2:15 mins',
            bgImage: 'assets/video-edit.png'
        },
        'shazam_promo': {
            title: 'Shazam Referral Promo',
            category: 'Motion Graphics',
            desc: 'Promotional kinetic typography video advertising Shazam\'s app referral program. Implemented fast text syncs, mock phone screen mockups, and vibrant shapes matching the brand identity.',
            tools: ['After Effects', 'Illustrator'],
            duration: '0:45 mins',
            bgImage: 'assets/motion-graphics.png'
        },
        'serial_actress': {
            title: 'Serial Actress Reel',
            category: 'Reels & Shorts',
            desc: 'Social media reel showcasing television actor clips. Enhanced the aesthetic value using color correction, speed curves, transitions, and text layouts to boost engagement on reels.',
            tools: ['Premiere Pro', 'After Effects'],
            duration: '0:25 mins',
            bgImage: 'assets/graphic-design.png'
        },
        'gk_explainer': {
            title: 'GK Explainer Video',
            category: 'Long Videos',
            desc: 'A structured, educational-style long video sequence designed for maximum retention. Integrated lower-thirds, graphical text layers, background music balancing, and a clean storytelling layout.',
            tools: ['Premiere Pro', 'After Effects', 'Audition'],
            duration: '3:40 mins',
            bgImage: 'assets/web-dev.png'
        },
        'bhavanaa_short': {
            title: 'Bhavanaa Vlog',
            category: 'Reels & Shorts',
            desc: 'Social short edit featuring animated subtitles, pop emojis, sound effect triggers, and fast cuts designed to maintain viewer retention throughout the clip.',
            tools: ['CapCut', 'Premiere Pro'],
            duration: '0:40 mins',
            bgImage: 'assets/graphic-design.png'
        },
        'reely_new': {
            title: 'Reely New',
            category: 'Reels & Shorts',
            desc: 'A stylistic fashion reel featuring high contrast editing, audio filters, color shifts, and precise cut timing matching the atmospheric backing track.',
            tools: ['Premiere Pro', 'Audition'],
            duration: '0:20 mins',
            bgImage: 'assets/video-edit.png'
        }
    };

    const modal = document.getElementById('video-modal');
    const modalClose = document.getElementById('modal-close');
    const modalVideoContainer = document.getElementById('modal-video-container');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalTools = document.getElementById('modal-tools');
    const modalDuration = document.getElementById('modal-duration');

    portfolioCards.forEach(card => {
        card.addEventListener('click', () => {
            const videoKey = card.getAttribute('data-video');
            const data = projectsData[videoKey];

            if (data) {
                // Populate Modal Data
                modalCategory.textContent = data.category;
                modalTitle.textContent = data.title;
                modalDesc.textContent = data.desc;
                modalDuration.textContent = data.duration;

                // Clear and build tools tags
                modalTools.innerHTML = '';
                data.tools.forEach(tool => {
                    const tag = document.createElement('span');
                    tag.className = 'modal-tool';
                    tag.textContent = tool;
                    modalTools.appendChild(tag);
                });

                // Set up visual placeholder with absolute overlay inside container
                modalVideoContainer.innerHTML = `
                    <div class="modal-placeholder" style="background-image: url('${data.bgImage}')">
                        <div class="placeholder-text">
                            <h4>${data.title}</h4>
                            <p>Video project files hosted on Google Drive.</p>
                            <a href="https://drive.google.com/drive/folders/18d9pWCRCKQDMZ7LjMre94OmcduIHqj97?usp=sharing" target="_blank" class="btn btn-primary">
                                ▶ Watch Full Video
                            </a>
                        </div>
                    </div>
                `;

                // Open Modal
                modal.classList.add('active');
            }
        });
    });

    // Close Modal Events
    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            // Empty video container to stop any playing audio/embed
            modalVideoContainer.innerHTML = '';
        });

        // Close on clicking outside content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                modalVideoContainer.innerHTML = '';
            }
        });
    }

    // 5. Contact Form Handler (Mock Submission)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Visual success feedback
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                submitBtn.textContent = '✓ Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #27c93f 0%, #2ecc71 100%)';
                submitBtn.style.boxShadow = '0 4px 20px rgba(39, 201, 63, 0.3)';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.boxShadow = '';
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '';
                }, 3000);
            }, 1500);
        });
    }

    // 6. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust threshold to change link active status slightly earlier
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
});

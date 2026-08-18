/* ═══════════════════════════════════════════════════════════════════════════════
   PRAJAPATHI RANARAM — PORTFOLIO SCRIPT
   Interactive Behaviors, Modals, Category Filters, Video Player, and Parallax
   ═══════════════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── MOBILE MENU TOGGLE ───────────────────────────────────────────────────
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ─── ACTIVE NAV LINK ON SCROLL ────────────────────────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function checkActiveSection() {
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', checkActiveSection, { passive: true });

    // ─── SKILLS FILTER ────────────────────────────────────────────────────────
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.getAttribute('data-category');
            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ─── PROJECT DATA ─────────────────────────────────────────────────────────
    const GITHUB_PROFILE = 'https://github.com/ranaramprajapat-alt';
    const GITHUB_USER    = 'ranaramprajapat-alt';

    const projectData = {
        'multiplayer-games': {
            title: 'Multiplayer Game Zone',
            badge: 'TypeScript Platform',
            desc: 'A real-time multiplayer minigames platform featuring Drawing Guess, Ludo, and Snake & Ladders, built with React 19, TypeScript, Socket.io, and Express.',
            bullets: [
                'Client app built using React 19, TypeScript, and Tailwind CSS v4.',
                'Real-time multiplayer synchronization and active room lobbies via Socket.io.',
                'Room matchmaking and state management handlers designed on an Express server.'
            ],
            tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Socket.io', 'Express', 'Node.js'],
            badgeColors: { bg: 'rgba(230, 0, 57, 0.08)', text: '#e60039', border: 'rgba(230, 0, 57, 0.25)' },
            githubUrl: `${GITHUB_PROFILE}/multiplayer-games`,
            previewUrl: 'https://9z8pxw-3000.csb.app/',
            liveLabel: 'Open on CodeSandbox'
        },
        'ai-3d-concept-visualizer': {
            title: 'AI 3D Concept Visualizer',
            badge: '3D Visualization',
            desc: 'An interactive, web-based tool powered by Gemini API and Three.js, designed to model and explore artificial intelligence concepts and neural structures in a WebGL-powered 3D space.',
            bullets: [
                'Leverages TypeScript for rigid object-oriented node configurations.',
                'Visualizes complex neural networks and layered data connection graphs.',
                'Supports orbit camera movement controls, zooms, and interactive node selections.',
                'Integrates Google Gemini API for intelligent concept generation.'
            ],
            tags: ['TypeScript', 'WebGL', 'Three.js', 'Gemini API', 'AI Visuals', 'Graphics Programming'],
            badgeColors: { bg: 'rgba(230, 0, 57, 0.08)', text: '#e60039', border: 'rgba(230, 0, 57, 0.25)' },
            githubUrl: `${GITHUB_PROFILE}/ai-3d-concept-visualizer`,
            previewUrl: 'https://c87wcf-3000.csb.app/',
            liveLabel: 'Open on CodeSandbox'
        },
        'Notebook': {
            title: 'NotebookLM Clone',
            badge: 'AI Learning Tool',
            desc: 'AI-powered NotebookLM clone created using vibe coding that lets users interact with their notes intelligently. Upload or write notes, ask questions, generate summaries, and extract key insights using AI.',
            bullets: [
                'Parses structural notes to extract core summaries and formulas.',
                'Implements conversational Q&A on notes context using LLM integration.',
                'Created using vibe coding for rapid AI-assisted development.'
            ],
            tags: ['JavaScript', 'LLM Integration', 'Vibe Coding', 'Study Tools', 'HTML/CSS'],
            badgeColors: { bg: 'rgba(230, 0, 57, 0.08)', text: '#e60039', border: 'rgba(230, 0, 57, 0.25)' },
            githubUrl: `${GITHUB_PROFILE}/Notebook`,
            previewUrl: 'https://443ddh.csb.app/',
            liveLabel: 'Open on CodeSandbox'
        },
        'Royal-King-s-Advanger-Game': {
            title: "Royal King's Game",
            badge: '3D Game',
            desc: 'A 3D fantasy exploration game concept featuring royal kingdom landscapes, character vectors, and collision logic — deployed live on Vercel.',
            bullets: [
                'Implements character controls, boundary collisions, and vector physics.',
                'Programmed scene event loops and trigger states in vanilla JavaScript.',
                'Designed responsive game HUD layers using custom HTML and CSS.'
            ],
            tags: ['JavaScript', 'Game Loop', 'Collision Logic', 'Math Vectors', 'UI Design'],
            badgeColors: { bg: 'rgba(230, 0, 57, 0.08)', text: '#e60039', border: 'rgba(230, 0, 57, 0.25)' },
            githubUrl: `${GITHUB_PROFILE}/Royal-King-s-Advanger-Game`,
            previewUrl: 'https://royal-king-s-advanger-game.vercel.app/',
            liveLabel: 'Open on Vercel'
        },
        'ATS': {
            title: 'ATS Resume Screener',
            badge: 'HR Tech / AI',
            desc: 'Applicant Tracking System logic designed to screen, filter, and score candidate resumes against job description keywords.',
            bullets: [
                'Matches resumes against specific JDs to calculate suitability ratios.',
                'Identifies missing technical credentials and highlights optimization areas.',
                'Designed lightweight text-matching algorithms in JavaScript.'
            ],
            tags: ['JavaScript', 'Text Parsing', 'Regex Matching', 'Algorithms', 'Document Screening'],
            badgeColors: { bg: 'rgba(230, 0, 57, 0.08)', text: '#e60039', border: 'rgba(230, 0, 57, 0.25)' },
            githubUrl: `${GITHUB_PROFILE}/ATS`,
            previewUrl: null,
            liveLabel: null
        }
    };

    // ─── PROJECT MODAL ELEMENTS ───────────────────────────────────────────────
    const modal               = document.getElementById('projectModal');
    const modalOverlay        = document.getElementById('modalOverlay');
    const modalClose          = document.getElementById('modalClose');
    const modalTitle          = document.getElementById('modalTitle');
    const modalBadge          = document.getElementById('modalBadge');
    const modalDesc           = document.getElementById('modalDesc');
    const modalList           = document.getElementById('modalList');
    const modalTags           = document.getElementById('modalTags');
    const modalGithubLink     = document.getElementById('modalGithubLink');
    const modalPreviewBtn     = document.getElementById('modalPreviewBtn');
    const modalContentDetails = document.getElementById('modalContentDetails');
    const modalContentPreview = document.getElementById('modalContentPreview');
    const tabDetails          = document.getElementById('tabDetails');
    const tabPreview          = document.getElementById('tabPreview');
    const previewIframe       = document.getElementById('previewIframe');
    const previewLoading      = document.getElementById('previewLoading');
    const previewError        = document.getElementById('previewError');
    const previewUrlText      = document.getElementById('previewUrlText');
    const previewOpenExternal = document.getElementById('previewOpenExternal');
    const previewErrorGithub  = document.getElementById('previewErrorGithub');

    let currentPreviewUrl = '';
    let currentGithubUrl  = '';

    // Tab switching
    function switchTab(tab) {
        if (!tabDetails || !tabPreview) return;
        if (tab === 'details') {
            tabDetails.classList.add('active');
            tabPreview.classList.remove('active');
            if (modalContentDetails) modalContentDetails.classList.remove('hidden');
            if (modalContentPreview) modalContentPreview.classList.add('hidden');
        } else {
            tabPreview.classList.add('active');
            tabDetails.classList.remove('active');
            if (modalContentPreview) modalContentPreview.classList.remove('hidden');
            if (modalContentDetails) modalContentDetails.classList.add('hidden');
            loadPreview(currentPreviewUrl, currentGithubUrl);
        }
    }

    if (tabDetails) tabDetails.addEventListener('click', () => switchTab('details'));
    if (tabPreview) tabPreview.addEventListener('click', () => switchTab('preview'));

    // Preview loader
    function loadPreview(previewUrl, githubUrl) {
        if (!previewIframe || !previewError || !previewLoading) return;
        if (!previewUrl) { showPreviewError(); return; }
        previewIframe.src = '';
        previewError.style.display = 'none';
        previewLoading.style.display = 'flex';
        if (previewUrlText) previewUrlText.textContent = previewUrl;
        if (previewOpenExternal) previewOpenExternal.href = previewUrl;
        if (previewErrorGithub) previewErrorGithub.href = githubUrl;

        const timeout = setTimeout(() => {
            if (previewLoading.style.display !== 'none') showPreviewError();
        }, 9000);

        previewIframe.onload = () => {
            clearTimeout(timeout);
            previewLoading.style.display = 'none';
        };
        previewIframe.onerror = () => { clearTimeout(timeout); showPreviewError(); };
        previewIframe.src = previewUrl;
    }

    function showPreviewError() {
        if (previewLoading) previewLoading.style.display = 'none';
        if (previewIframe) previewIframe.src = '';
        if (previewError) previewError.style.display = 'flex';
    }

    // Open modal
    function openModal(projectId) {
        const data = projectData[projectId];
        if (!data || !modal) return;

        switchTab('details');
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalBadge) modalBadge.textContent = data.badge;
        if (modalDesc) modalDesc.textContent  = data.desc;

        currentPreviewUrl = data.previewUrl || '';
        currentGithubUrl  = data.githubUrl || `https://github.com/${GITHUB_USER}`;

        if (modalGithubLink) modalGithubLink.href = currentGithubUrl;
        if (modalPreviewBtn) modalPreviewBtn.onclick = () => switchTab('preview');

        if (data.badgeColors && modalBadge) {
            modalBadge.style.background   = data.badgeColors.bg;
            modalBadge.style.color        = data.badgeColors.text;
            modalBadge.style.borderColor  = data.badgeColors.border;
        }

        // Bullets
        if (modalList) {
            modalList.innerHTML = '';
            data.bullets.forEach(bullet => {
                const li = document.createElement('li');
                li.textContent = bullet;
                modalList.appendChild(li);
            });
        }

        // Tags
        if (modalTags) {
            modalTags.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'modal-tag';
                span.textContent = tag;
                modalTags.appendChild(span);
            });
        }

        // Handle no preview
        if (!data.previewUrl) {
            if (tabPreview) {
                tabPreview.style.opacity = '0.4';
                tabPreview.style.pointerEvents = 'none';
            }
            if (modalPreviewBtn) modalPreviewBtn.style.display = 'none';
        } else {
            if (tabPreview) {
                tabPreview.style.opacity = '';
                tabPreview.style.pointerEvents = '';
            }
            if (modalPreviewBtn) modalPreviewBtn.style.display = '';
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
        if (previewIframe) previewIframe.src = '';
    }

    document.querySelectorAll('.project-link-btn').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const id = trigger.getAttribute('data-project');
            openModal(id);
        });
    });

    if (modalClose)   modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // ─── PLAY REEL VIDEO MODAL ────────────────────────────────────────────────
    const videoModal        = document.getElementById('videoModal');
    const videoModalOverlay = document.getElementById('videoModalOverlay');
    const videoModalClose   = document.getElementById('videoModalClose');
    const reelVideo         = document.getElementById('reelVideo');
    const btnPlayReel       = document.getElementById('btnPlayReel');

    function openVideoModal() {
        if (!videoModal) return;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (reelVideo) {
            reelVideo.currentTime = 0;
            reelVideo.play().catch(() => {});
        }
    }

    function closeVideoModal() {
        if (!videoModal) return;
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
        if (reelVideo) {
            reelVideo.pause();
            reelVideo.currentTime = 0;
        }
    }

    if (btnPlayReel)       btnPlayReel.addEventListener('click', openVideoModal);
    if (videoModalClose)   videoModalClose.addEventListener('click', closeVideoModal);
    if (videoModalOverlay) videoModalOverlay.addEventListener('click', closeVideoModal);

    // ─── FULL-SCREEN HERO VIDEO (BOTTOM-LEFT CONTROLS & AUTO SOUND ON) ────────
    const heroInlineVideo  = document.getElementById('heroInlineVideo');
    const heroVideoPlayBtn = document.getElementById('heroVideoPlayBtn');
    const heroVideoMuteBtn = document.getElementById('heroVideoMuteBtn');

    if (heroInlineVideo) {
        // Automatic sound ON configuration
        heroInlineVideo.muted = false;

        const tryPlayWithSound = () => {
            heroInlineVideo.muted = false;
            heroInlineVideo.play().then(() => {
                updatePlayState(true);
                updateSoundState(false);
            }).catch(() => {
                // If browser blocks unmuted autoplay, play muted first then unmute on first user interaction
                heroInlineVideo.muted = true;
                heroInlineVideo.play().then(() => {
                    updatePlayState(true);
                    updateSoundState(true);
                }).catch(() => {});

                const enableSoundOnInteraction = () => {
                    heroInlineVideo.muted = false;
                    updateSoundState(false);
                    ['click', 'touchstart', 'keydown', 'scroll'].forEach(evt => {
                        document.removeEventListener(evt, enableSoundOnInteraction);
                    });
                };
                ['click', 'touchstart', 'keydown', 'scroll'].forEach(evt => {
                    document.addEventListener(evt, enableSoundOnInteraction, { once: true, passive: true });
                });
            });
        };

        function updatePlayState(isPlaying) {
            if (!heroVideoPlayBtn) return;
            const playIcon  = heroVideoPlayBtn.querySelector('.icon-play');
            const pauseIcon = heroVideoPlayBtn.querySelector('.icon-pause');
            const label     = document.getElementById('playBtnLabel');
            if (isPlaying) {
                if (playIcon)  playIcon.classList.add('hidden');
                if (pauseIcon) pauseIcon.classList.remove('hidden');
                if (label) label.textContent = 'Pause';
            } else {
                if (playIcon)  playIcon.classList.remove('hidden');
                if (pauseIcon) pauseIcon.classList.add('hidden');
                if (label) label.textContent = 'Play';
            }
        }

        function updateSoundState(isMuted) {
            if (!heroVideoMuteBtn) return;
            const iconMuted   = heroVideoMuteBtn.querySelector('.icon-muted');
            const iconUnmuted = heroVideoMuteBtn.querySelector('.icon-unmuted');
            const label       = document.getElementById('soundBtnLabel');
            if (isMuted) {
                if (iconMuted)   iconMuted.classList.remove('hidden');
                if (iconUnmuted) iconUnmuted.classList.add('hidden');
                if (label) label.textContent = 'Muted';
            } else {
                if (iconMuted)   iconMuted.classList.add('hidden');
                if (iconUnmuted) iconUnmuted.classList.remove('hidden');
                if (label) label.textContent = 'Sound ON';
            }
        }

        if (heroVideoPlayBtn) {
            heroVideoPlayBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (heroInlineVideo.paused || heroInlineVideo.ended) {
                    if (heroInlineVideo.ended) {
                        heroInlineVideo.currentTime = 0;
                    }
                    heroInlineVideo.play().then(() => updatePlayState(true)).catch(() => {});
                } else {
                    heroInlineVideo.pause();
                    updatePlayState(false);
                }
            });
        }

        if (heroVideoMuteBtn) {
            heroVideoMuteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                heroInlineVideo.muted = !heroInlineVideo.muted;
                updateSoundState(heroInlineVideo.muted);
            });
        }

        heroInlineVideo.addEventListener('play',  () => updatePlayState(true));
        heroInlineVideo.addEventListener('pause', () => updatePlayState(false));
        heroInlineVideo.addEventListener('ended', () => {
            updatePlayState(false);
        });
        heroInlineVideo.addEventListener('volumechange', () => updateSoundState(heroInlineVideo.muted));

        // Start playback with audio
        tryPlayWithSound();
    }

    // Keyboard navigation (Escape key)
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (modal && modal.classList.contains('active')) closeModal();
            if (videoModal && videoModal.classList.contains('active')) closeVideoModal();
        }
    });

    // ─── CONTACT FORM ─────────────────────────────────────────────────────────
    const contactForm  = document.getElementById('contactForm');
    const formSuccess  = document.getElementById('formSuccess');
    const btnSubmit    = document.getElementById('btnSubmitForm');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            // Basic validation
            const name    = document.getElementById('formName');
            const email   = document.getElementById('formEmail');
            const subject = document.getElementById('formSubject');
            const msg     = document.getElementById('formMsg');

            if (!name || !email || !subject || !msg) return;
            if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !msg.value.trim()) {
                return;
            }

            // Sending state
            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.innerHTML = `Sending...
                    <svg class="spin-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2.5" style="animation: spin 0.8s linear infinite; margin-left: 6px;">
                        <circle cx="12" cy="12" r="10" stroke-dasharray="40" stroke-dashoffset="0" opacity="0.25"></circle>
                        <path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1"></path>
                    </svg>`;
                btnSubmit.style.opacity = '0.8';
            }

            setTimeout(() => {
                formSuccess.style.display = 'block';
                contactForm.reset();
                if (btnSubmit) {
                    btnSubmit.disabled = false;
                    btnSubmit.innerHTML = `Send Message
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>`;
                    btnSubmit.style.opacity = '';
                }
                setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
            }, 1200);
        });
    }

    // ─── LEETCODE LIVE STATUS COMPONENT ──────────────────────────────────────
    function initLeetCodeStats() {
        const LEETCODE_USER = 'ranaram1';
        const API_PROFILE = `https://alfa-leetcode-api.onrender.com/userProfile/${LEETCODE_USER}`;
        const API_SOLVED  = `https://alfa-leetcode-api.onrender.com/${LEETCODE_USER}/solved`;

        // Cache fallback data in case of offline / proxy delays
        let statsData = {
            totalSolved: 25,
            easySolved: 7,
            totalEasy: 840,
            mediumSolved: 14,
            totalMedium: 1750,
            hardSolved: 4,
            totalHard: 750,
            totalQuestions: 3340,
            ranking: 4198390,
            recentSubmissions: [
                { title: 'Sudoku Solver', titleSlug: 'sudoku-solver', lang: 'java', statusDisplay: 'Accepted' },
                { title: 'N-Queens II', titleSlug: 'n-queens-ii', lang: 'java', statusDisplay: 'Accepted' },
                { title: 'Intersection of Two Arrays', titleSlug: 'intersection-of-two-arrays', lang: 'java', statusDisplay: 'Accepted' },
                { title: '4Sum', titleSlug: '4sum', lang: 'java', statusDisplay: 'Accepted' },
                { title: '3Sum Closest', titleSlug: '3sum-closest', lang: 'java', statusDisplay: 'Accepted' }
            ]
        };

        const totalSolvedEl = document.getElementById('totalSolvedCount');
        const easySolvedEl = document.getElementById('easySolvedCount');
        const easyTotalEl = document.getElementById('easyTotalCount');
        const easyFillEl = document.getElementById('easyProgressFill');
        const easyPctEl = document.getElementById('easyPercent');

        const mediumSolvedEl = document.getElementById('mediumSolvedCount');
        const mediumTotalEl = document.getElementById('mediumTotalCount');
        const mediumFillEl = document.getElementById('mediumProgressFill');
        const mediumPctEl = document.getElementById('mediumPercent');

        const hardSolvedEl = document.getElementById('hardSolvedCount');
        const hardTotalEl = document.getElementById('hardTotalCount');
        const hardFillEl = document.getElementById('hardProgressFill');
        const hardPctEl = document.getElementById('hardPercent');
        const hardHighlightEl = document.getElementById('hardHighlightCount');

        const circleEasy = document.getElementById('circleEasy');
        const circleMedium = document.getElementById('circleMedium');
        const circleHard = document.getElementById('circleHard');

        const globalRankEl = document.getElementById('leetcodeGlobalRank');
        const syncTextEl = document.getElementById('leetcodeSyncText');
        const refreshBtn = document.getElementById('btnRefreshLeetcode');
        const recentListEl = document.getElementById('recentSubmissionsList');

        // Animated counter helper
        function animateValue(el, start, end, duration) {
            if (!el) return;
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const currentVal = Math.floor(progress * (end - start) + start);
                el.textContent = currentVal.toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    el.textContent = end.toLocaleString();
                }
            };
            window.requestAnimationFrame(step);
        }

        // Render data to DOM
        function renderStats(data, animate = true) {
            const total = data.totalSolved || (data.easySolved + data.mediumSolved + data.hardSolved) || 25;
            const easy = data.easySolved || 7;
            const medium = data.mediumSolved || 14;
            const hard = data.hardSolved || 4;

            if (animate) {
                animateValue(totalSolvedEl, 0, total, 1000);
                animateValue(easySolvedEl, 0, easy, 1000);
                animateValue(mediumSolvedEl, 0, medium, 1000);
                animateValue(hardSolvedEl, 0, hard, 1000);
            } else {
                if (totalSolvedEl) totalSolvedEl.textContent = total;
                if (easySolvedEl) easySolvedEl.textContent = easy;
                if (mediumSolvedEl) mediumSolvedEl.textContent = medium;
                if (hardSolvedEl) hardSolvedEl.textContent = hard;
            }

            if (easyTotalEl && data.totalEasy) easyTotalEl.textContent = `/ ${data.totalEasy}+`;
            if (mediumTotalEl && data.totalMedium) mediumTotalEl.textContent = `/ ${data.totalMedium}+`;
            if (hardTotalEl && data.totalHard) hardTotalEl.textContent = `/ ${data.totalHard}+`;

            // Percentages
            const easyPct = Math.round((easy / total) * 100) || 28;
            const mediumPct = Math.round((medium / total) * 100) || 56;
            const hardPct = Math.round((hard / total) * 100) || 16;

            if (easyFillEl) easyFillEl.style.width = `${easyPct}%`;
            if (mediumFillEl) mediumFillEl.style.width = `${mediumPct}%`;
            if (hardFillEl) hardFillEl.style.width = `${hardPct}%`;

            if (easyPctEl) easyPctEl.textContent = `${easyPct}% of solved`;
            if (mediumPctEl) mediumPctEl.textContent = `${mediumPct}% of solved`;
            if (hardPctEl) hardPctEl.textContent = `${hardPct}% of solved`;
            if (hardHighlightEl) hardHighlightEl.textContent = `${hard} Solved`;

            // Circle SVG Arc Calculations
            // Circumference: 2 * π * 50 ≈ 314.159
            const C = 314.159;
            const easyLength = (easy / total) * C;
            const mediumLength = (medium / total) * C;
            const hardLength = (hard / total) * C;

            if (circleEasy) {
                circleEasy.style.strokeDasharray = `${easyLength} ${C - easyLength}`;
                circleEasy.style.strokeDashoffset = '0';
            }
            if (circleMedium) {
                circleMedium.style.strokeDasharray = `${mediumLength} ${C - mediumLength}`;
                circleMedium.style.strokeDashoffset = `-${easyLength}`;
            }
            if (circleHard) {
                circleHard.style.strokeDasharray = `${hardLength} ${C - hardLength}`;
                circleHard.style.strokeDashoffset = `-${easyLength + mediumLength}`;
            }

            // Global Rank
            if (globalRankEl) {
                if (data.ranking && data.ranking > 0) {
                    globalRankEl.textContent = `#${Number(data.ranking).toLocaleString()}`;
                } else {
                    globalRankEl.textContent = 'Top Contender';
                }
            }

            // Submissions rendering if available
            if (recentListEl && data.recentSubmissions && data.recentSubmissions.length > 0) {
                const uniqueSubs = [];
                const seen = new Set();
                data.recentSubmissions.forEach(sub => {
                    const title = sub.title || sub.titleSlug;
                    if (title && !seen.has(title) && sub.statusDisplay === 'Accepted') {
                        seen.add(title);
                        uniqueSubs.push(sub);
                    }
                });

                if (uniqueSubs.length > 0) {
                    recentListEl.innerHTML = uniqueSubs.slice(0, 5).map(sub => {
                        const title = sub.title || sub.titleSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                        const slug = sub.titleSlug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                        const lang = (sub.lang || 'Java').toUpperCase();
                        
                        // Heuristic tag matching
                        let badgeClass = 'badge-medium';
                        let badgeLabel = 'Medium';
                        const lowerTitle = title.toLowerCase();
                        if (lowerTitle.includes('sudoku') || lowerTitle.includes('n-queens') || lowerTitle.includes('hard')) {
                            badgeClass = 'badge-hard';
                            badgeLabel = 'Hard';
                        } else if (lowerTitle.includes('two sum') || lowerTitle.includes('duplicate') || lowerTitle.includes('intersection') || lowerTitle.includes('valid')) {
                            badgeClass = 'badge-easy';
                            badgeLabel = 'Easy';
                        }

                        return `
                            <div class="submission-item">
                                <div class="sub-status-icon accepted">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <div class="sub-info">
                                    <a href="https://leetcode.com/problems/${slug}/" target="_blank" rel="noopener noreferrer" class="sub-title">${title}</a>
                                    <span class="sub-meta">${lang} &bull; Accepted Submission</span>
                                </div>
                                <span class="sub-badge ${badgeClass}">${badgeLabel}</span>
                                <span class="sub-status-text">Accepted</span>
                            </div>
                        `;
                    }).join('');
                }
            }

            if (syncTextEl) {
                const now = new Date();
                syncTextEl.textContent = `Live Synced (${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;
            }
        }

        // Fetch live stats from alfa-leetcode-api
        async function fetchLeetCodeData() {
            if (refreshBtn) refreshBtn.classList.add('spinning');
            if (syncTextEl) syncTextEl.textContent = 'Syncing live data...';

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 7000);

            try {
                const res = await fetch(API_PROFILE, { signal: controller.signal });
                clearTimeout(timeoutId);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();

                if (data && (data.totalSolved || data.easySolved !== undefined)) {
                    statsData.totalSolved = data.totalSolved || (data.easySolved + data.mediumSolved + data.hardSolved);
                    statsData.easySolved = data.easySolved ?? statsData.easySolved;
                    statsData.mediumSolved = data.mediumSolved ?? statsData.mediumSolved;
                    statsData.hardSolved = data.hardSolved ?? statsData.hardSolved;
                    statsData.totalEasy = data.totalEasy || statsData.totalEasy;
                    statsData.totalMedium = data.totalMedium || statsData.totalMedium;
                    statsData.totalHard = data.totalHard || statsData.totalHard;
                    statsData.ranking = data.ranking || statsData.ranking;
                    if (data.recentSubmissions) {
                        statsData.recentSubmissions = data.recentSubmissions;
                    }
                    renderStats(statsData, true);
                    return;
                }
            } catch (err) {
                console.warn('Primary LeetCode API error, attempting fallback:', err);
            }

            // Fallback attempt to solved endpoint
            try {
                const fallbackRes = await fetch(API_SOLVED);
                if (fallbackRes.ok) {
                    const fallbackData = await fallbackRes.json();
                    if (fallbackData && fallbackData.solvedProblem !== undefined) {
                        statsData.totalSolved = fallbackData.solvedProblem;
                        statsData.easySolved = fallbackData.easySolved ?? statsData.easySolved;
                        statsData.mediumSolved = fallbackData.mediumSolved ?? statsData.mediumSolved;
                        statsData.hardSolved = fallbackData.hardSolved ?? statsData.hardSolved;
                    }
                }
            } catch (fallbackErr) {
                console.warn('Fallback LeetCode API notice:', fallbackErr);
            } finally {
                renderStats(statsData, false);
                if (refreshBtn) refreshBtn.classList.remove('spinning');
            }
        }

        // Initialize display and fetch in background
        renderStats(statsData, false);
        fetchLeetCodeData();

        if (refreshBtn) {
            refreshBtn.addEventListener('click', (e) => {
                e.preventDefault();
                fetchLeetCodeData();
            });
        }
    }

    initLeetCodeStats();

    // ─── BI-DIRECTIONAL SIDE SCROLL-REVEAL (SCROLLING DOWN & UP, EXCLUDING VIDEO) ──
    function setupSideScrollReveal() {
        // 1. Left side elements (slide from left side)
        const leftSelectors = [
            '.hero-content',
            '.about-info',
            '.contact-info',
            '.contact-method',
            '.timeline-item:nth-child(odd) .timeline-content',
            '.quick-facts .fact-card:nth-child(odd)',
            '.skills-grid .skill-card:nth-child(2n+1)',
            '.projects-grid .project-card:nth-child(2n+1)',
            '.floating-element.float-1',
            '.floating-element.float-2'
        ];

        // 2. Right side elements (slide from right side, including Hero Photo card)
        const rightSelectors = [
            '.hero-visual',
            '.hero-visual-card',
            '.about-resume',
            '.resume-box',
            '.contact-form',
            '.timeline-item:nth-child(even) .timeline-content',
            '.quick-facts .fact-card:nth-child(even)',
            '.skills-grid .skill-card:nth-child(2n)',
            '.projects-grid .project-card:nth-child(2n)',
            '.floating-element.float-3'
        ];

        // 3. Center headers & full width status cards
        const centerSelectors = [
            '.section-header',
            '.skills-filter',
            '.leetcode-status-card',
            '.footer-content'
        ];

        // Assign reveal classes with staggered delay
        document.querySelectorAll(leftSelectors.join(', ')).forEach((el, idx) => {
            if (!el.closest('#video-hero')) {
                el.classList.add('reveal-left');
                el.style.transitionDelay = `${(idx % 3) * 0.08}s`;
            }
        });

        document.querySelectorAll(rightSelectors.join(', ')).forEach((el, idx) => {
            if (!el.closest('#video-hero')) {
                el.classList.add('reveal-right');
                el.style.transitionDelay = `${(idx % 3) * 0.08}s`;
            }
        });

        document.querySelectorAll(centerSelectors.join(', ')).forEach(el => {
            if (!el.closest('#video-hero')) {
                el.classList.add('reveal-center');
            }
        });

        // Bi-directional IntersectionObserver (triggers both when scrolling down and scrolling up)
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                } else {
                    // Reset when element leaves viewport so it animates in again when scrolling back
                    entry.target.classList.remove('revealed');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

        document.querySelectorAll('.reveal-left, .reveal-right, .reveal-center').forEach(el => {
            revealObserver.observe(el);
        });
    }

    setupSideScrollReveal();

    // ─── HERO CARD PARALLAX ON MOUSE MOVE ────────────────────────────────────
    const heroCard = document.getElementById('heroCard');
    if (heroCard) {
        document.addEventListener('mousemove', e => {
            const rect   = heroCard.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top  + rect.height / 2;
            const dx = (e.clientX - centerX) / (window.innerWidth  / 2);
            const dy = (e.clientY - centerY) / (window.innerHeight / 2);
            heroCard.style.transform = `perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 4}deg) translateY(-5px)`;
        });
        document.addEventListener('mouseleave', () => {
            heroCard.style.transform = '';
        });
    }

});

document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Header Background on Scroll
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('.main-nav a, .hero-section .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: offsetTop - header.offsetHeight, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal Animation on Scroll using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For staggered reveal items within a section
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Initial check for elements already in view on page load
    const initialCheckObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Same threshold for initial check
    });

    revealElements.forEach(element => {
        initialCheckObserver.observe(element);
    });

    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        // Close menu when a link is clicked (for smooth scrolling)
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (menuToggle.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            });
        });
    }

    // Collapsible Sections for Forms (Register, Contact)
    const handleFormCollapse = () => {
        document.querySelectorAll('.section-toggle-header').forEach(header => {
            const toggleButton = header.querySelector('.toggle-button');
            const collapsibleContent = header.nextElementSibling ? header.nextElementSibling.nextElementSibling : null;

            if (toggleButton && collapsibleContent) {
                if (window.innerWidth <= 768) {
                    // On mobile, ensure forms are collapsed by default
                    if (collapsibleContent.classList.contains('active')) {
                        collapsibleContent.classList.remove('active');
                        toggleButton.classList.remove('active'); // Reset arrow direction
                    }
                    toggleButton.setAttribute('aria-expanded', 'false');
                    toggleButton.style.display = 'block'; // Show toggle button on mobile
                } else {
                    // On desktop, forms are always open
                    collapsibleContent.classList.add('active');
                    toggleButton.setAttribute('aria-expanded', 'true');
                    toggleButton.classList.remove('active'); // Reset arrow direction
                    toggleButton.style.display = 'none'; // Hide toggle button on desktop
                }
            }
        });
    };

    // Attach click listeners to form toggles
    document.querySelectorAll('.section-toggle-header').forEach(header => {
        const toggleButton = header.querySelector('.toggle-button');
        const collapsibleContent = header.nextElementSibling ? header.nextElementSibling.nextElementSibling : null;

        if (toggleButton && collapsibleContent) {
            toggleButton.addEventListener('click', () => {
                const isActive = collapsibleContent.classList.toggle('active');
                toggleButton.classList.toggle('active', isActive);
                toggleButton.setAttribute('aria-expanded', isActive);
            });
        }
    });

    // Initial call to set correct state on page load
    handleFormCollapse();

    // Listen for window resize to adjust form states
    window.addEventListener('resize', handleFormCollapse);

    // Modal Logic for "Join Us Now" button and new content modals
    const openRegisterModalBtn = document.getElementById('openRegisterModalBtn');
    const registerModal = document.getElementById('registerModal');
    const body = document.body;

    // Reusable function to open a modal
    function openModal(modalElement) {
        if (modalElement) {
            modalElement.classList.add('active');
            body.classList.add('modal-open'); // Add class to body to prevent scrolling
            // Re-observe elements inside the opened modal for reveal animations
            modalElement.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }
    }

    // Reusable function to close a modal
    function closeModal(modalElement) {
        if (modalElement) {
            modalElement.classList.remove('active');
            body.classList.remove('modal-open'); // Remove class from body
            // Un-observe elements in the closed modal to save resources, if desired
            // modalElement.querySelectorAll('.reveal').forEach(el => observer.unobserve(el));
        }
    }

    // Handle Register Modal
    if (openRegisterModalBtn && registerModal) {
        const closeRegisterBtn = registerModal.querySelector('.close-button');
        openRegisterModalBtn.addEventListener('click', () => openModal(registerModal));
        if (closeRegisterBtn) {
            closeRegisterBtn.addEventListener('click', () => closeModal(registerModal));
        }
        registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) {
                closeModal(registerModal);
            }
        });
    }

    // Handle Community Feature Modals (Discussion Forums, Polls, Challenges)
    const communityFeatureBoxes = document.querySelectorAll('.community-features .feature-box');
    const allContentModals = document.querySelectorAll('.modal.content-modal');

    communityFeatureBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModalId = box.dataset.modalTarget;
            const targetModal = document.getElementById(targetModalId);
            if (targetModal) {
                openModal(targetModal);
            }
        });
    });

    allContentModals.forEach(modal => {
        const closeBtn = modal.querySelector('.close-button');
        const backToHomeBtns = modal.querySelectorAll('.back-to-home-btn'); // Select all back buttons

        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeModal(modal));
        }
        backToHomeBtns.forEach(btn => {
            btn.addEventListener('click', () => closeModal(modal));
        });
        // Close modal if user clicks outside of modal content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Dynamic scroll-padding-top for fixed header to prevent content being hidden on focus
    const updateScrollPadding = () => {
        document.documentElement.style.scrollPaddingTop = `${header.offsetHeight + 20}px`;
    };
    updateScrollPadding();
    window.addEventListener('resize', updateScrollPadding);
    new MutationObserver(updateScrollPadding).observe(header, { attributes: true, childList: true, subtree: true });

    // Additions for Polls interaction (existing logic, no change needed)
    const handlePolls = () => {
        document.querySelectorAll('.poll-item').forEach(pollItem => {
            const voteBtn = pollItem.querySelector('.vote-btn');
            const pollOptions = pollItem.querySelector('.poll-options');
            const pollResults = pollItem.querySelector('.poll-results');

            if (voteBtn && pollOptions && pollResults) {
                voteBtn.addEventListener('click', () => {
                    const selectedOption = pollOptions.querySelector('input[type="radio"]:checked');
                    if (selectedOption) {
                        console.log(`Voted for: ${selectedOption.value} in Poll ${pollItem.dataset.pollId}`);
                        
                        // Simulate vote submission (client-side only for now)
                        // This section can be extended to update percentages dynamically if desired
                        
                        // Disable options and button
                        pollOptions.querySelectorAll('input').forEach(input => input.disabled = true);
                        voteBtn.disabled = true;
                        voteBtn.textContent = 'تم التصويت!';
                        voteBtn.style.backgroundColor = 'var(--accent-color)'; 
                        voteBtn.style.cursor = 'default';

                        // Show results
                        pollResults.style.display = 'block';

                    } else {
                        alert('الرجاء اختيار خيار قبل التصويت.');
                    }
                });
            }
        });
    };
    handlePolls();

    // --- New Functionality Implementations --- //

    // 1. Like Functionality
    function handleLikeButtons() {
        document.querySelectorAll('.like-button').forEach(button => {
            // Check if already processed to avoid double listeners on modal re-open
            if (button.dataset.listenerAdded === 'true') return;

            button.addEventListener('click', () => {
                if (button.dataset.liked === 'false') {
                    let likes = parseInt(button.dataset.likes);
                    likes++;
                    button.dataset.likes = likes;
                    // Update text based on data-type
                    let suffix = '';
                    if (button.dataset.type === 'topic' || button.dataset.type === 'comment' || button.dataset.type === 'video') {
                        suffix = ' إعجاب';
                    }
                    button.innerHTML = `<span class="icon">👍</span> ${likes}${suffix}`;
                    button.dataset.liked = 'true'; // Mark as liked
                    button.classList.add('liked'); // Add a class for visual feedback

                    // Optional: persist liked state in localStorage for returning users
                    // let likedItems = JSON.parse(localStorage.getItem('likedItems') || '{}');
                    // likedItems[button.dataset.id] = true; // Need unique ID for each likeable item
                    // localStorage.setItem('likedItems', JSON.stringify(likedItems));
                }
            });
            button.dataset.listenerAdded = 'true'; // Mark listener as added
        });
    }
    // Call initially and whenever new content with like buttons is loaded (e.g., modal opens)
    handleLikeButtons();

    // 2. Discussion Thread Modal
    const discussionThreadModal = document.getElementById('discussionThreadModal');
    const discussionTopicTitle = document.getElementById('discussionTopicTitle');
    const discussionTopicDescription = document.getElementById('discussionTopicDescription');
    const discussionComments = document.getElementById('discussionComments');
    const newCommentText = document.getElementById('newCommentText');
    const submitCommentBtn = document.getElementById('submitCommentBtn');

    // Mock discussion topics data
    const mockDiscussionTopics = {
        'topic-champions-league': {
            title: 'تحليل عميق لأداء الفرق الكبرى في دوري الأبطال.',
            description: 'هذا النقاش مخصص لتحليل أداء الفرق الكبرى في دوري أبطال أوروبا، استراتيجياتها، واللاعبين الذين برزوا بشكل خاص. شاركنا رأيك حول مباريات الموسم الحالي والتوقعات للمستقبل!',
            comments: [
                { user: 'المستخدم 1', text: 'أتفق تمامًا مع التحليل، أداء ريال مدريد هذا الموسم استثنائي دفاعياً وهجومياً.', likes: 5 },
                { user: 'المستخدم 2', text: 'برشلونة يحتاج إلى تعزيز خط الوسط ليتمكن من المنافسة بجدية أكبر.', likes: 2 }
            ]
        },
        'topic-transfer-window': {
            title: 'توقعات الميركاتو الصيفي وتأثيره على الأندية.',
            description: 'ما هي الصفقات الكبرى التي تتوقعونها في الميركاتو الصيفي القادم؟ وكيف يمكن لهذه الصفقات أن تغير خارطة المنافسة في الدوريات الأوروبية الكبرى؟', 
            comments: [
                { user: 'المستخدم 3', text: 'أتوقع صفقة انتقال مبابي إلى ريال مدريد ستكون الأكبر وتغير موازين القوى.', likes: 10 },
                { user: 'المستخدم 4', text: 'أعتقد أن ليفربول سيركز على تعزيز الدفاع هذه المرة.', likes: 3 }
            ]
        },
        'topic-best-player-decade': {
            title: 'نقاش حول أفضل لاعب في العقد الأخير.',
            description: 'من هو اللاعب الذي برز كالأفضل في العقد الأخير؟ هل هو ميسي أم رونالدو أم نجم صاعد؟ شارك حججك وأدلّتك!', 
            comments: [
                { user: 'المستخدم 5', text: 'لا يمكن إنكار هيمنة ميسي، أرقامه تتحدث عن نفسها.', likes: 15 },
                { user: 'المستخدم 6', text: 'رونالدو لديه تأثير أكبر على الفرق التي يلعب لها، فهو قائد بالفطرة.', likes: 8 }
            ]
        },
        'news-olympics': {
            title: 'الكشف عن المدينة المضيفة لأولمبياد 2032: مفاجأة عالمية',
            description: 'ما رأيك في اختيار المدينة الجديدة لاستضافة الألعاب الأولمبية؟ هل تعتقد أنها قادرة على تنظيم حدث بهذا الحجم؟', 
            comments: [
                { user: 'المستخدم 7', text: 'تفاجأت بالاختيار، لكن قد يكون فرصة رائعة لتطوير البنية التحتية.', likes: 7 },
                { user: 'المستخدم 8', text: 'أتمنى أن يكونوا مستعدين للتحدي، الأعباء كبيرة جداً.', likes: 4 }
            ]
        },
        'news-vrtech': {
            title: 'ابتكار تقنية VR ثورية تغير تجربة مشاهدة المباريات في 2025',
            description: 'هل أنت متحمس لتجربة مشاهدة المباريات بتقنية الواقع الافتراضي الجديدة؟ ما هي توقعاتك لهذه التقنية؟', 
            comments: [
                { user: 'المستخدم 9', text: 'هذه التقنية ستغير كل شيء! أتطلع لتجربتها في أقرب وقت.', likes: 12 },
                { user: 'المستخدم 10', text: 'أتمنى ألا تكون باهظة الثمن، وأن توفر تجربة حقيقية.', likes: 6 }
            ]
        },
        'news-ahmedzahran': {
            title: 'نجم كرة السلة الصاعد \'أحمد زهران\' يقود فريقه لتحقيق بطولة NBA 2025',
            description: 'كيف تقيم أداء أحمد زهران هذا الموسم؟ وهل تتوقع أن يصبح من أساطير الـ NBA؟', 
            comments: [
                { user: 'المستخدم 11', text: 'أحمد زهران لاعب من طراز عالمي، فخر للعرب!', likes: 20 },
                { user: 'المستخدم 12', text: 'لديه مستقبل باهر، لكن عليه الاستمرار في التطور.', likes: 9 }
            ]
        }
    };

    document.querySelectorAll('.discuss-button, .comment-button').forEach(button => {
        button.addEventListener('click', (e) => {
            const targetModalId = button.dataset.modalTarget;
            const targetModal = document.getElementById(targetModalId);
            const topicId = button.dataset.topicId;
            const topicData = mockDiscussionTopics[topicId];

            if (targetModal && topicData) {
                discussionTopicTitle.textContent = topicData.title;
                discussionTopicDescription.textContent = topicData.description;
                displayComments(topicData.comments);
                openModal(targetModal);
                handleLikeButtons(); // Re-initialize like buttons in new modal content
            } else if (targetModal) {
                // Fallback if topicData not found, open empty thread or show error
                discussionTopicTitle.textContent = 'نقاش عام';
                discussionTopicDescription.textContent = 'لا توجد تفاصيل محددة لهذا النقاش حالياً.';
                discussionComments.innerHTML = '<p>لا توجد تعليقات حتى الآن. كن أول من يشارك!</p>';
                openModal(targetModal);
            }
        });
    });

    function displayComments(comments) {
        discussionComments.innerHTML = '';
        if (comments.length === 0) {
            discussionComments.innerHTML = '<p>لا توجد تعليقات حتى الآن. كن أول من يشارك!</p>';
            return;
        }
        comments.forEach(comment => {
            const commentDiv = document.createElement('div');
            commentDiv.classList.add('comment-entry');
            commentDiv.innerHTML = `
                <strong>${comment.user}:</strong> ${comment.text}
                <div class="comment-meta">
                    <span class="like-button" data-likes="${comment.likes}" data-liked="false" data-type="comment"><span class="icon">👍</span> ${comment.likes}</span>
                </div>
            `;
            discussionComments.appendChild(commentDiv);
        });
    }

    if (submitCommentBtn) {
        submitCommentBtn.addEventListener('click', () => {
            const commentText = newCommentText.value.trim();
            if (commentText) {
                // Simulate adding comment (client-side only)
                const newCommentDiv = document.createElement('div');
                newCommentDiv.classList.add('comment-entry');
                // For a real app, 'User X' would be the logged-in user's name
                newCommentDiv.innerHTML = `
                    <strong>أنت:</strong> ${commentText}
                    <div class="comment-meta">
                        <span class="like-button" data-likes="0" data-liked="false" data-type="comment"><span class="icon">👍</span> 0</span>
                    </div>
                `;
                discussionComments.prepend(newCommentDiv); // Add to top
                newCommentText.value = ''; // Clear textarea
                alert('تم إضافة تعليقك بنجاح!');
                handleLikeButtons(); // Re-initialize like buttons for new comment
            } else {
                alert('الرجاء كتابة تعليق قبل الإرسال.');
            }
        });
    }

    // 3. Prediction Challenge Modal
    const predictionChallengeModal = document.getElementById('predictionChallengeModal');
    document.querySelectorAll('.join-prediction-btn').forEach(button => {
        button.addEventListener('click', () => {
            openModal(predictionChallengeModal);
            // In a real app, populate upcoming matches dynamically here
        });
    });

    document.querySelectorAll('.submit-prediction-btn').forEach(button => {
        button.addEventListener('click', () => {
            const matchCard = button.closest('.match-prediction-card');
            const selectedPrediction = matchCard.querySelector('input[type="radio"]:checked');
            if (selectedPrediction) {
                alert(`تم توقع نتيجتك لـ "${matchCard.querySelector('h4').textContent}" بأنها "${selectedPrediction.value}". بالتوفيق!`);
                // Disable further interaction for this specific match
                matchCard.querySelectorAll('input').forEach(input => input.disabled = true);
                button.disabled = true;
                button.textContent = 'تم التوقع';
                button.style.backgroundColor = 'var(--accent-color)';
                button.style.cursor = 'default';
            } else {
                alert('الرجاء اختيار توقع قبل الإرسال.');
            }
        });
    });


    // 4. Sports History Quiz Challenge Modal
    const quizChallengeModal = document.getElementById('quizChallengeModal');
    const quizQuestionsContainer = document.getElementById('quizQuestionsContainer');
    const quizNavigation = document.getElementById('quizNavigation');
    const prevQuestionBtn = document.getElementById('prevQuestionBtn');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    const submitQuizBtn = document.getElementById('submitQuizBtn');
    const quizResults = document.getElementById('quizResults');
    const finalScoreDisplay = document.getElementById('finalScore');
    const quizAnswersReview = document.getElementById('quizAnswersReview');

    let currentQuizQuestions = [];
    let currentQuestionIndex = 0;
    let userAnswers = {};

    const historicalQuizQuestions = [
        {
            id: 1, question: 'من هو اللاعب الوحيد الذي فاز بكأس العالم ثلاث مرات؟',
            options: ['بيليه', 'مارادونا', 'ميسي', 'زيدان'], correctAnswer: 'بيليه'
        },
        {
            id: 2, question: 'في أي مدينة أقيمت الألعاب الأولمبية الصيفية عام 2000؟',
            options: ['أثينا', 'سيدني', 'بكين', 'لندن'], correctAnswer: 'سيدني'
        },
        {
            id: 3, question: 'ما هو النادي الذي فاز بأكبر عدد من ألقاب دوري أبطال أوروبا؟',
            options: ['بايرن ميونخ', 'برشلونة', 'ريال مدريد', 'ليفربول'], correctAnswer: 'ريال مدريد'
        },
        {
            id: 4, question: 'ما اسم رياضة القتال التي تعني \'الطريق اللطيف\'؟',
            options: ['تايكوندو', 'كاراتيه', 'جودو', 'كونغ فو'], correctAnswer: 'جودو'
        },
        {
            id: 5, question: 'من هو الهداف التاريخي لكأس العالم لكرة القدم؟',
            options: ['ميروسلاف كلوزه', 'بيليه', 'رونالدو نازاريو', 'جيرد مولر'], correctAnswer: 'ميروسلاف كلوزه'
        },
        {
            id: 6, question: 'في أي دولة نشأت رياضة كرة السلة؟',
            options: ['الولايات المتحدة', 'كندا', 'المملكة المتحدة', 'ألمانيا'], correctAnswer: 'الولايات المتحدة'
        },
        {
            id: 7, question: 'كم عدد الحلقات في شعار الألعاب الأولمبية؟',
            options: ['4', '5', '6', '7'], correctAnswer: '5'
        },
        {
            id: 8, question: 'من هو أول رياضي يركض الميل في أقل من 4 دقائق؟',
            options: ['روجر بانستر', 'يوسين بولت', 'إيليا كيبيتو', 'هيشام الكروج'], correctAnswer: 'روجر بانستر'
        },
        {
            id: 9, question: 'ما هي الدولة التي فازت بأول كأس عالم لكرة القدم؟',
            options: ['البرازيل', 'ألمانيا', 'الأوروغواي', 'إيطاليا'], correctAnswer: 'الأوروغواي'
        },
        {
            id: 10, question: 'ما اسم البطولة الكبرى للتنس التي تقام في فرنسا؟',
            options: ['ويمبلدون', 'بطولة أستراليا المفتوحة', 'بطولة فرنسا المفتوحة', 'بطولة أمريكا المفتوحة'], correctAnswer: 'بطولة فرنسا المفتوحة'
        }
    ];

    function getDailyQuizQuestions() {
        const today = new Date().toDateString();
        let storedData = localStorage.getItem('dailyQuiz');
        let dailyQuiz = { date: '', questions: [] };

        if (storedData) {
            dailyQuiz = JSON.parse(storedData);
        }

        if (dailyQuiz.date !== today || dailyQuiz.questions.length === 0) {
            const shuffled = [...historicalQuizQuestions].sort(() => 0.5 - Math.random());
            dailyQuiz.questions = shuffled.slice(0, 5);
            dailyQuiz.date = today;
            localStorage.setItem('dailyQuiz', JSON.stringify(dailyQuiz));
        }
        return dailyQuiz.questions;
    }

    function displayQuestion() {
        quizQuestionsContainer.innerHTML = '';
        quizResults.style.display = 'none';
        quizNavigation.style.display = 'flex';

        if (currentQuestionIndex < currentQuizQuestions.length) {
            const questionData = currentQuizQuestions[currentQuestionIndex];
            const questionCard = document.createElement('div');
            questionCard.classList.add('card', 'quiz-question-card');
            questionCard.innerHTML = `
                <p>السؤال ${currentQuestionIndex + 1} من ${currentQuizQuestions.length}: ${questionData.question}</p>
                <div class="quiz-options">
                    ${questionData.options.map((option, idx) => `
                        <label>
                            <input type="radio" name="question${questionData.id}" value="${option}"
                            ${userAnswers[questionData.id] === option ? 'checked' : ''}>
                            ${option}
                        </label>
                    `).join('')}
                </div>
            `;
            quizQuestionsContainer.appendChild(questionCard);

            // Update navigation button states
            prevQuestionBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
            nextQuestionBtn.textContent = currentQuestionIndex === currentQuizQuestions.length - 1 ? 'إنهاء التحدي' : 'التالي';
            submitQuizBtn.style.display = 'none'; // Only show via nextQuestionBtn click

            // Add event listener for radio button changes to save answer
            questionCard.querySelectorAll('input[type="radio"]').forEach(radio => {
                radio.addEventListener('change', (e) => {
                    userAnswers[questionData.id] = e.target.value;
                });
            });
        } else {
            showQuizResults();
        }
    }

    function showQuizResults() {
        quizNavigation.style.display = 'none';
        quizQuestionsContainer.style.display = 'none';
        quizResults.style.display = 'block';

        let score = 0;
        quizAnswersReview.innerHTML = '';

        currentQuizQuestions.forEach(q => {
            const userAnswer = userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            if (isCorrect) {
                score++;
            }
            const reviewP = document.createElement('p');
            reviewP.classList.add(isCorrect ? 'correct' : 'incorrect');
            reviewP.innerHTML = `<strong>س:</strong> ${q.question}<br> <strong>إجابتك:</strong> ${userAnswer || 'لم تجب'}<br> <strong>الإجابة الصحيحة:</strong> ${q.correctAnswer}`;
            quizAnswersReview.appendChild(reviewP);
        });

        finalScoreDisplay.textContent = `لقد حصلت على ${score} من ${currentQuizQuestions.length} إجابات صحيحة.`;
    }

    if (document.querySelector('.start-quiz-btn')) {
        document.querySelector('.start-quiz-btn').addEventListener('click', () => {
            currentQuizQuestions = getDailyQuizQuestions();
            currentQuestionIndex = 0;
            userAnswers = {}; // Reset answers for new attempt
            openModal(quizChallengeModal);
            displayQuestion();
            quizQuestionsContainer.style.display = 'block'; // Ensure container is visible
        });
    }

    if (prevQuestionBtn) {
        prevQuestionBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                displayQuestion();
            }
        });
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', () => {
            if (currentQuestionIndex < currentQuizQuestions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            } else {
                showQuizResults(); // Last question, show results
            }
        });
    }

    // 5. Broadcast Skill Video Modal
    const broadcastSkillModal = document.getElementById('broadcastSkillModal');
    const videoSubmissionForm = broadcastSkillModal.querySelector('.video-submission-form');
    const sharedVideosList = broadcastSkillModal.querySelector('.shared-videos-list');

    // Mock data for shared videos (could be fetched from backend in real app)
    let mockSharedVideos = [
        { title: 'مهارات كرة القدم الخرافية', user: 'رياض أحمد', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
        { title: 'أروع لقطات السلة', user: 'يوسف محمد', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
    ];

    function displaySharedVideos() {
        sharedVideosList.innerHTML = '';
        if (mockSharedVideos.length === 0) {
            sharedVideosList.innerHTML = '<p style="text-align: center;">لا توجد فيديوهات مشاركة حتى الآن. كن أول من يشارك!</p>';
            return;
        }
        mockSharedVideos.forEach(video => {
            const videoItem = document.createElement('div');
            videoItem.classList.add('card', 'shared-video-item');
            videoItem.innerHTML = `
                <h4>${video.title}</h4>
                <p>بواسطة: ${video.user}</p>
                <div class="video-placeholder">
                    <iframe src="${video.link}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="card-footer-interactions">
                    <span class="like-button" data-likes="${Math.floor(Math.random() * 200) + 50}" data-liked="false" data-type="video"><span class="icon">👍</span> ${Math.floor(Math.random() * 200) + 50}</span>
                    <span class="comment-button" data-modal-target="discussionThreadModal" data-topic-id="video-${video.user.replace(/ /g, '')}"><span class="icon">💬</span> ${Math.floor(Math.random() * 50) + 10}</span>
                </div>
            `;
            sharedVideosList.appendChild(videoItem);
        });
        handleLikeButtons(); // Re-initialize like buttons for new videos
    }

    if (document.querySelector('.start-broadcast-btn')) {
        document.querySelector('.start-broadcast-btn').addEventListener('click', () => {
            openModal(broadcastSkillModal);
            displaySharedVideos(); // Load existing videos when modal opens
        });
    }

    if (videoSubmissionForm) {
        videoSubmissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const videoTitle = document.getElementById('videoTitle').value.trim();
            let videoLink = document.getElementById('videoLink').value.trim();

            if (videoTitle && videoLink) {
                // Ensure YouTube/Vimeo links are embeddable
                if (videoLink.includes('youtube.com/watch?v=')) {
                    videoLink = videoLink.replace('watch?v=', 'embed/');
                } else if (videoLink.includes('vimeo.com/')) {
                    videoLink = videoLink.replace('vimeo.com/', 'player.vimeo.com/video/');
                }
                // Add other platforms if needed

                // Simulate adding video (client-side only, replace 'أنت' with actual user)
                mockSharedVideos.unshift({ title: videoTitle, user: 'أنت', link: videoLink });
                displaySharedVideos(); // Re-render the list
                videoSubmissionForm.reset(); // Clear form
                alert('تم إرسال الفيديو الخاص بك بنجاح! سيظهر قريباً.');
            } else {
                alert('الرجاء إدخال عنوان ورابط الفيديو.');
            }
        });
    }

    // Admin only feature: Add future matches (simulated for front-end)
    const addFutureMatchesBtn = document.querySelector('.add-future-matches-btn');
    // You might toggle this button's display based on a simulated admin login state
    // Example: if (localStorage.getItem('isAdmin') === 'true') { addFutureMatchesBtn.style.display = 'block'; }

    if (addFutureMatchesBtn) {
        addFutureMatchesBtn.addEventListener('click', () => {
            alert('هذه الميزة مخصصة للمشرفين فقط لإضافة مباريات مستقبلية.');
            // In a real application, this would open an admin panel or a dedicated form
        });
    }
});

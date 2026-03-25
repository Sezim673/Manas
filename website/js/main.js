// ============================================
// ЭПОС МАНАС - JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Бардык функцияларды инициализациялоо
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initCounterAnimation();
});

// ============================================
// НАВИГАЦИЯ
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// МОБИЛДҮҮ МЕНЮ
// ============================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Шилтемени басканда менюну жабуу
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
}

// ============================================
// СКРОЛЛ АНИМАЦИЯЛАРЫ
// ============================================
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
    
    // Карточкаларды жана секцияларды байкоо
    const animatedElements = document.querySelectorAll('.about-card, .hero-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Анимация үчүн класс кошуу
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>
`);

// ============================================
// САН ОЙНОТМО АНИМАЦИЯСЫ
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            clearInterval(timer);
            current = target;
        }
        element.textContent = formatNumber(Math.floor(current));
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }
    return num;
}

// ============================================
// ЖЫЛМА СКРОЛЛ
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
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

// ============================================
// ВИКТОРИНА (quiz.html бети үчүн)
// ============================================
const quizData = [
    {
        question: "Эпостун башкы баатырынын аты ким?",
        options: ["Семетей", "Манас", "Сейтек", "Алмамбет"],
        correct: 1
    },
    {
        question: "&quot;Манас&quot; эпосунун толук вариантында канчалык сап бар?",
        options: ["Жакын 100 000", "Жакын 250 000", "500 000 ашык", "Жакын 50 000"],
        correct: 2
    },
    {
        question: "Манастьын дана кеңешчиси ким?",
        options: ["Чубак", "Сыргак", "Бакай", "Алмамбет"],
        correct: 2
    },
    {
        question: "Алмамбет кайсы өлкөдөн келген?",
        options: ["Персиядан", "Кытайдан", "Индиядан", "Монголиядан"],
        correct: 1
    },
    {
        question: "Манас жөнүндө трилогиянын экинчи бөлүгү кандай аталат?",
        options: ["Сейтек", "Семетей", "Курманбек", "Эр Төштүк"],
        correct: 1
    },
    {
        question: "&quot;Манас&quot; эпосу ЮНЕСКОнун тизмесине кайсы жылы киргизилген?",
        options: ["2001", "2005", "2013", "2018"],
        correct: 2
    },
    {
        question: "&quot;Манас&quot; эпосунун айтуучулары кандай аталат?",
        options: ["Акындар", "Манасчылар", "Бакшылар", "Комузчулар"],
        correct: 1
    },
    {
        question: "Баатырлардын кимиси Кошойдун уулу?",
        options: ["Сыргак", "Алмамбет", "Чубак", "Бакай"],
        correct: 2
    },
    {
        question: "Манастьын атынын аты ким?",
        options: ["Аккула", "Торучаар", "Кашка-Тор", "Телкөк"],
        correct: 0
    },
    {
        question: "&quot;Манас&quot; трилогиясында нече негизги бөлүк бар?",
        options: ["Эки", "Үч", "Төрт", "Беш"],
        correct: 1
    }
];

// Викторинаны инициализациялоо
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function initQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    renderQuestion();
}

function renderQuestion() {
    const questionContainer = document.getElementById('questionContainer');
    const progressBar = document.getElementById('progressBar');
    
    if (!questionContainer) return;
    
    // Прогресс-барды жаңыртуу
    progressBar.innerHTML = quizData.map((_, index) => `
        <div class="progress-dot ${index < currentQuestion ? 'completed' : ''} ${index === currentQuestion ? 'active' : ''}"></div>
    `).join('');
    
    // Суроону көрсөтүү
    const data = quizData[currentQuestion];
    questionContainer.innerHTML = `
        <div class="quiz-question">
            <h3>Суроо ${currentQuestion + 1} / ${quizData.length}</h3>
            <p>${data.question}</p>
        </div>
        <div class="quiz-options">
            ${data.options.map((option, index) => `
                <div class="quiz-option" onclick="selectOption(${index})" data-index="${index}">
                    ${option}
                </div>
            `).join('')}
        </div>
    `;
    
    selectedAnswer = null;
    updateButtons();
}

function selectOption(index) {
    selectedAnswer = index;
    
    // Визуалдык абалды жаңыртуу
    document.querySelectorAll('.quiz-option').forEach((option, i) => {
        option.classList.remove('selected');
        if (i === index) {
            option.classList.add('selected');
        }
    });
}

function nextQuestion() {
    if (selectedAnswer === null) return;
    
    // Жоопту текшерүү
    const data = quizData[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach((option, index) => {
        if (index === data.correct) {
            option.classList.add('correct');
        } else if (index === selectedAnswer && index !== data.correct) {
            option.classList.add('incorrect');
        }
    });
    
    if (selectedAnswer === data.correct) {
        score++;
    }
    
    // Кийинки суроого өтүү
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            renderQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

function showResult() {
    const questionContainer = document.getElementById('questionContainer');
    const quizButtons = document.getElementById('quizButtons');
    
    const percentage = Math.round((score / quizData.length) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = 'Мыкты! Сиз &quot;Манас&quot; эпосунун чыныгы билээчисисиз! 🏆';
    } else if (percentage >= 70) {
        message = 'Мыкты натыйжа! Эпосту жакшы билесиз! 🌟';
    } else if (percentage >= 50) {
        message = 'Жакшы натыйжа! Өсүүгө мүмкүнчүлүк бар! 📚';
    } else {
        message = 'Баатырлар жөнүндө маалыматты кайра окуп, кайра аракет кылууну сунуштайбыз! 💪';
    }
    
    questionContainer.innerHTML = `
        <div class="quiz-result" style="display: block;">
            <h3>Викторинанын натыйжалары</h3>
            <div class="result-score">${score}/${quizData.length}</div>
            <p class="result-message">${message}</p>
            <button class="btn btn-primary" onclick="restartQuiz()">Дагы бир жолу өтүү</button>
        </div>
    `;
    
    quizButtons.style.display = 'none';
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    
    const quizButtons = document.getElementById('quizButtons');
    quizButtons.style.display = 'flex';
    
    renderQuestion();
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
    }
    
    if (nextBtn) {
        nextBtn.textContent = currentQuestion === quizData.length - 1 ? 'Аяктоо' : 'Кийинки';
    }
}

// Бет жүктөлгөндө викторинаны инициализациялоо
if (document.getElementById('quizContainer')) {
    initQuiz();
}
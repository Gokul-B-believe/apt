// Quiz Data and Configuration
const quizData = {
    mathematical: {
        title: "Mathematical Aptitude Quiz",
        duration: 15, // minutes
        questions: [
            {
                question: "What is 15% of 240?",
                options: ["36", "32", "40", "28"],
                correct: 0
            },
            {
                question: "If a train travels 300 km in 4 hours, what is its average speed?",
                options: ["75 km/h", "80 km/h", "70 km/h", "85 km/h"],
                correct: 0
            },
            {
                question: "What is the next number in the sequence: 2, 6, 12, 20, ?",
                options: ["28", "30", "32", "24"],
                correct: 1
            },
            {
                question: "If 3x + 7 = 22, what is the value of x?",
                options: ["5", "4", "6", "3"],
                correct: 0
            },
            {
                question: "What is the area of a circle with radius 7 cm? (π = 22/7)",
                options: ["154 cm²", "44 cm²", "88 cm²", "22 cm²"],
                correct: 0
            },
            {
                question: "If 2/3 of a number is 18, what is the number?",
                options: ["27", "24", "30", "21"],
                correct: 0
            },
            {
                question: "What is the value of 5² + 3³?",
                options: ["52", "34", "28", "45"],
                correct: 0
            },
            {
                question: "If a rectangle has length 12 cm and width 8 cm, what is its perimeter?",
                options: ["40 cm", "96 cm", "20 cm", "32 cm"],
                correct: 0
            },
            {
                question: "What is the square root of 144?",
                options: ["12", "14", "16", "10"],
                correct: 0
            },
            {
                question: "If 4 workers can complete a job in 6 days, how many days will 6 workers take?",
                options: ["4 days", "3 days", "5 days", "2 days"],
                correct: 0
            }
        ]
    },
    logical: {
        title: "Logical Reasoning Quiz",
        duration: 20,
        questions: [
            {
                question: "If all roses are flowers and some flowers are red, which statement is definitely true?",
                options: ["All roses are red", "Some roses are red", "No roses are red", "Cannot be determined"],
                correct: 3
            },
            {
                question: "What comes next in the pattern: A, C, E, G, ?",
                options: ["H", "I", "J", "K"],
                correct: 1
            },
            {
                question: "If Monday is the 1st, what day of the week is the 15th?",
                options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
                correct: 0
            },
            {
                question: "Which number should replace the question mark: 2, 4, 8, 16, ?",
                options: ["24", "32", "20", "28"],
                correct: 1
            },
            {
                question: "If RED is coded as 185, how is BLUE coded?",
                options: ["212", "213", "214", "215"],
                correct: 0
            },
            {
                question: "In a group of 30 people, 18 like coffee and 12 like tea. How many like both?",
                options: ["0", "6", "12", "Cannot be determined"],
                correct: 3
            },
            {
                question: "What is the missing number: 1, 4, 9, 16, ?",
                options: ["20", "25", "24", "21"],
                correct: 1
            },
            {
                question: "If A is taller than B, and B is taller than C, who is the shortest?",
                options: ["A", "B", "C", "Cannot be determined"],
                correct: 2
            },
            {
                question: "What comes next: 2, 5, 10, 17, ?",
                options: ["24", "26", "28", "30"],
                correct: 1
            },
            {
                question: "If today is Wednesday, what day will it be 100 days from now?",
                options: ["Thursday", "Friday", "Saturday", "Sunday"],
                correct: 0
            }
        ]
    },
    verbal: {
        title: "Verbal Aptitude Quiz",
        duration: 18,
        questions: [
            {
                question: "What is the synonym of 'Ubiquitous'?",
                options: ["Rare", "Everywhere", "Hidden", "Ancient"],
                correct: 1
            },
            {
                question: "What is the antonym of 'Benevolent'?",
                options: ["Kind", "Generous", "Malicious", "Helpful"],
                correct: 2
            },
            {
                question: "Which word does not belong: Apple, Orange, Banana, Carrot",
                options: ["Apple", "Orange", "Banana", "Carrot"],
                correct: 3
            },
            {
                question: "What is the meaning of 'Ephemeral'?",
                options: ["Lasting forever", "Very short-lived", "Extremely large", "Completely silent"],
                correct: 1
            },
            {
                question: "Complete the analogy: Book is to Library as Car is to ?",
                options: ["Road", "Garage", "Driver", "Engine"],
                correct: 1
            },
            {
                question: "What is the plural of 'Crisis'?",
                options: ["Crises", "Crisises", "Crisis", "Crisi"],
                correct: 0
            },
            {
                question: "Which sentence is grammatically correct?",
                options: ["She don't like apples", "She doesn't like apples", "She not like apples", "She no like apples"],
                correct: 1
            },
            {
                question: "What is the meaning of 'Serendipity'?",
                options: ["Bad luck", "Good fortune by accident", "Hard work", "Intelligence"],
                correct: 1
            },
            {
                question: "Which word is misspelled?",
                options: ["Accommodate", "Occasion", "Embarrass", "All are correct"],
                correct: 3
            },
            {
                question: "What is the meaning of 'Pragmatic'?",
                options: ["Theoretical", "Practical", "Artistic", "Religious"],
                correct: 1
            }
        ]
    },
    spatial: {
        title: "Spatial Reasoning Quiz",
        duration: 12,
        questions: [
            {
                question: "If you fold a square paper diagonally twice, how many triangles do you get?",
                options: ["2", "4", "6", "8"],
                correct: 1
            },
            {
                question: "Which shape has the most sides?",
                options: ["Triangle", "Square", "Pentagon", "Hexagon"],
                correct: 3
            },
            {
                question: "If you rotate a rectangle 90 degrees clockwise, what happens?",
                options: ["It becomes a square", "It becomes a diamond", "It stays the same", "It becomes a line"],
                correct: 1
            },
            {
                question: "How many faces does a cube have?",
                options: ["4", "6", "8", "12"],
                correct: 1
            },
            {
                question: "What is the next shape in the pattern: Circle, Square, Triangle, Circle, ?",
                options: ["Square", "Triangle", "Circle", "Diamond"],
                correct: 0
            },
            {
                question: "If you cut a cube in half, what shape do you get?",
                options: ["Two cubes", "Two rectangles", "Two squares", "Two triangles"],
                correct: 1
            },
            {
                question: "Which 3D shape has no edges or vertices?",
                options: ["Cube", "Cylinder", "Sphere", "Pyramid"],
                correct: 2
            },
            {
                question: "If you fold a paper in half and cut a triangle, how many triangles do you get?",
                options: ["1", "2", "3", "4"],
                correct: 1
            },
            {
                question: "What is the mirror image of the letter 'E'?",
                options: ["E", "Ǝ", "3", "M"],
                correct: 0
            },
            {
                question: "If you have 4 squares, how many rectangles can you make?",
                options: ["1", "2", "4", "6"],
                correct: 3
            }
        ]
    }
};

// Global Variables
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let startTime = null;
let timerInterval = null;
let quizModal = null;
let resultsModal = null;
let contentLoader = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    contentLoader = document.getElementById('contentLoader');
    quizModal = document.getElementById('quizModal');
    resultsModal = document.getElementById('resultsModal');

    // Show loader initially
    showLoader();

    // Simulate loading time and hide loader
    setTimeout(() => {
        hideLoader();
    }, 3000); // 3 seconds loading time

    // Add smooth scrolling to navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add scroll effect to navbar
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Loader Functions
function showLoader() {
    if (contentLoader) {
        contentLoader.style.display = 'flex';
        contentLoader.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideLoader() {
    if (contentLoader) {
        contentLoader.classList.add('hidden');
        setTimeout(() => {
            contentLoader.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 800); // Wait for transition to complete
    }
}

// Show loader for quiz operations
function showQuizLoader() {
    showLoader();
    // Update loader text for quiz
    const loadingText = document.querySelector('.loading-text');
    if (loadingText) {
        loadingText.textContent = 'Preparing Quiz...';
    }
}

// Show loader for results
function showResultsLoader() {
    showLoader();
    // Update loader text for results
    const loadingText = document.querySelector('.loading-text');
    if (loadingText) {
        loadingText.textContent = 'Calculating Results...';
    }
}

// Scroll to quiz section
function scrollToQuiz() {
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

// Start quiz function
function startQuiz(category) {
    // Show loader before starting quiz
    showQuizLoader();

    setTimeout(() => {
        currentQuiz = quizData[category];
        currentQuestionIndex = 0;
        userAnswers = [];
        startTime = new Date();

        // Update modal content
        document.getElementById('quizTitle').textContent = currentQuiz.title;
        document.getElementById('timer').textContent = formatTime(currentQuiz.duration * 60);

        // Hide loader and show modal
        hideLoader();
        quizModal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Start timer
        startTimer();

        // Load first question
        loadQuestion();

        // Add entrance animation
        setTimeout(() => {
            quizModal.querySelector('.modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
        }, 10);
    }, 1500); // 1.5 seconds loading time for quiz
}

// Start timer
function startTimer() {
    let timeLeft = currentQuiz.duration * 60; // Convert to seconds

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = formatTime(timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishQuiz();
        }
    }, 1000);
}

// Format time display
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Load question
function loadQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];

    // Update question text
    document.getElementById('questionText').textContent = question.question;

    // Update progress
    const progress = ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;

    // Generate options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectOption(index);

        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }

        optionsContainer.appendChild(optionElement);
    });

    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === currentQuiz.questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
        nextBtn.onclick = finishQuiz;
    } else {
        nextBtn.textContent = 'Next';
        nextBtn.onclick = nextQuestion;
    }
}

// Select option
function selectOption(optionIndex) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });

    // Add selection to clicked option
    document.querySelectorAll('.option')[optionIndex].classList.add('selected');

    // Store answer
    userAnswers[currentQuestionIndex] = optionIndex;
}

// Next question
function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

// Previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Finish quiz
function finishQuiz() {
    clearInterval(timerInterval);

    // Show loader for results calculation
    showResultsLoader();

    setTimeout(() => {
        // Calculate results
        const results = calculateResults();

        // Show results modal
        showResults(results);

        // Close quiz modal
        closeQuiz();

        // Hide loader
        hideLoader();
    }, 2000); // 2 seconds for results calculation
}

// Calculate results
function calculateResults() {
    let correctAnswers = 0;
    const totalQuestions = currentQuiz.questions.length;

    userAnswers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].correct) {
            correctAnswers++;
        }
    });

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const timeTaken = new Date() - startTime;

    return {
        score: score,
        correctAnswers: correctAnswers,
        totalQuestions: totalQuestions,
        timeTaken: timeTaken,
        percentage: score
    };
}

// Show results
function showResults(results) {
    // Update result values
    document.getElementById('score').textContent = `${results.score}%`;
    document.getElementById('correctAnswers').textContent = `${results.correctAnswers}/${results.totalQuestions}`;
    document.getElementById('timeTaken').textContent = formatTime(Math.floor(results.timeTaken / 1000));

    // Update performance feedback
    const feedbackElement = document.getElementById('performanceFeedback');
    let feedback = '';

    if (results.score >= 90) {
        feedback = '<h3>Outstanding Performance!</h3><p>You have demonstrated exceptional aptitude skills. Keep up the excellent work!</p>';
    } else if (results.score >= 80) {
        feedback = '<h3>Excellent Work!</h3><p>You have demonstrated strong aptitude skills. Keep practicing to maintain your edge!</p>';
    } else if (results.score >= 70) {
        feedback = '<h3>Good Job!</h3><p>You have shown solid aptitude skills. Continue practicing to improve further!</p>';
    } else if (results.score >= 60) {
        feedback = '<h3>Not Bad!</h3><p>You have basic aptitude skills. More practice will help you improve significantly!</p>';
    } else {
        feedback = '<h3>Keep Practicing!</h3><p>Don\'t worry, aptitude skills can be improved with practice. Try again!</p>';
    }

    feedbackElement.innerHTML = feedback;

    // Show results modal
    resultsModal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Add entrance animation
    setTimeout(() => {
        resultsModal.querySelector('.modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
}

// Close quiz modal
function closeQuiz() {
    quizModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearInterval(timerInterval);
}

// Close results modal
function closeResults() {
    resultsModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Retake quiz
function retakeQuiz() {
    closeResults();
    showQuizLoader();

    setTimeout(() => {
        startQuiz(Object.keys(quizData).find(key => quizData[key] === currentQuiz));
    }, 1000);
}

// Close modals when clicking outside
window.addEventListener('click', function (event) {
    if (event.target === quizModal) {
        closeQuiz();
    }
    if (event.target === resultsModal) {
        closeResults();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function (event) {
    if (quizModal.style.display === 'block') {
        switch (event.key) {
            case 'ArrowLeft':
                if (currentQuestionIndex > 0) {
                    previousQuestion();
                }
                break;
            case 'ArrowRight':
                if (currentQuestionIndex < currentQuiz.questions.length - 1) {
                    nextQuestion();
                } else {
                    finishQuiz();
                }
                break;
            case 'Escape':
                closeQuiz();
                break;
        }
    }

    if (resultsModal.style.display === 'block') {
        if (event.key === 'Escape') {
            closeResults();
        }
    }
});

// Add loading animation for quiz cards
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');

    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }

    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Add typing animation to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Initialize animations when page loads
window.addEventListener('load', function () {
    // Add staggered animation to category cards
    const cards = document.querySelectorAll('.category-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Add pulse animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.style.transform = 'scale(1.05)';
            setTimeout(() => {
                ctaButton.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }
});

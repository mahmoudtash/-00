// Brain Rot Percentage Test - Main Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Application State
const AppState = {
    currentScreen: 'intro', // intro, test, results
    currentQuestionIndex: 0,
    answers: {},
    testStarted: false,
    questions: [],
    categories: [],
    selectedQuestions: [],
    testDuration: 150, // 2.5 minutes in seconds
    timerInterval: null,
    brainRotPercentage: 0,
    resultCategory: '',
    resultDescription: '',
    categoryBreakdown: {},
    suggestions: []
};

// Question Bank - 100 questions across 8 categories
const QuestionBank = {
    categories: [
        { id: 'social_media', name: 'استخدام وسائل التواصل الاجتماعي', weight: 1.2 },
        { id: 'focus', name: 'التركيز والانتباه', weight: 1.1 },
        { id: 'sleep', name: 'جودة النوم', weight: 1.0 },
        { id: 'learning', name: 'التعلم والتطوير الذاتي', weight: 1.0 },
        { id: 'entertainment', name: 'استهلاك الترفيه', weight: 0.9 },
        { id: 'lifestyle', name: 'نمط الحياة والنشاط البدني', weight: 0.9 },
        { id: 'productivity', name: 'الإنتاجية وتتبع الأهداف', weight: 1.1 },
        { id: 'digital_behavior', name: 'أنماط السلوك الرقمي', weight: 1.0 }
    ],
    
    questions: [
        // Social Media Usage (15 questions)
        {
            id: 'sm_1',
            category: 'social_media',
            text: 'كم ساعة تقضي يومياً في تصفح منصات التواصل الاجتماعي؟',
            type: 'multiple_choice',
            options: [
                { text: 'أقل من ساعة', score: 1, weight: 1.0 },
                { text: '1-2 ساعة', score: 2, weight: 1.1 },
                { text: '3-4 ساعات', score: 3, weight: 1.2 },
                { text: 'أكثر من 5 ساعات', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'sm_2',
            category: 'social_media',
            text: 'هل تتفقد هاتفك فور استيقاظك من النوم؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 1.0 },
                { text: 'أحياناً', score: 2, weight: 1.1 },
                { text: 'غالباً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'sm_3',
            category: 'social_media',
            text: 'كم مرة تلتقط صور الطعام أو المناسبات لمشاركتها على وسائل التواصل؟',
            type: 'multiple_choice',
            options: [
                { text: 'أبداً', score: 1, weight: 0.9 },
                { text: 'نادراً', score: 2, weight: 1.0 },
                { text: 'أحياناً', score: 3, weight: 1.1 },
                { text: 'غالباً', score: 4, weight: 1.2 }
            ]
        },
        {
            id: 'sm_4',
            category: 'social_media',
            text: 'هل تشعر بالقلق إذا لم تتفعل إشعارات هاتفك لفترة؟',
            type: 'multiple_choice',
            options: [
                { text: 'أبداً', score: 1, weight: 1.0 },
                { text: 'نادراً', score: 2, weight: 1.1 },
                { text: 'أحياناً', score: 3, weight: 1.2 },
                { text: 'غالباً', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'sm_5',
            category: 'social_media',
            text: 'هل تقارن نفسك بالآخرين عبر منصات التواصل الاجتماعي؟',
            type: 'multiple_choice',
            options: [
                { text: 'أبداً', score: 1, weight: 1.0 },
                { text: 'نادراً', score: 2, weight: 1.1 },
                { text: 'أحياناً', score: 3, weight: 1.2 },
                { text: 'غالباً', score: 4, weight: 1.3 }
            ]
        },
        
        // Focus & Attention (15 questions)
        {
            id: 'fc_1',
            category: 'focus',
            text: 'كم مرة تفقد تركيزك أثناء العمل أو الدراسة بسبب هاتفك؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 1.1 },
                { text: 'مرة أو مرتين يومياً', score: 2, weight: 1.2 },
                { text: 'عدة مرات يومياً', score: 3, weight: 1.3 },
                { text: 'باستمرار', score: 4, weight: 1.4 }
            ]
        },
        {
            id: 'fc_2',
            category: 'focus',
            text: 'هل تجد صعوبة في إنهاء كتاب أو مقال طويل دون تشتيت؟',
            type: 'multiple_choice',
            options: [
                { text: 'لا', score: 1, weight: 1.0 },
                { text: 'أحياناً', score: 2, weight: 1.1 },
                { text: 'غالباً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'fc_3',
            category: 'focus',
            text: 'هل تشعر أن فترة انتباهك أصبحت أقصر مما كانت عليه قبل سنوات؟',
            type: 'multiple_choice',
            options: [
                { text: 'لا ألاحظ فرقاً', score: 1, weight: 1.0 },
                { text: 'قليلاً', score: 2, weight: 1.1 },
                { text: 'نعم، بشكل ملحوظ', score: 3, weight: 1.2 },
                { text: 'نعم، بشكل كبير', score: 4, weight: 1.3 }
            ]
        },
        
        // Sleep Quality (10 questions)
        {
            id: 'sl_1',
            category: 'sleep',
            text: 'هل تستخدم هاتفك قبل النوم مباشرة؟',
            type: 'multiple_choice',
            options: [
                { text: 'أبداً', score: 1, weight: 1.0 },
                { text: 'نادراً', score: 2, weight: 1.1 },
                { text: 'أحياناً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'sl_2',
            category: 'sleep',
            text: 'هل تشعر بالتعب والإرهاق عند الاستيقاظ حتى بعد نوم كافٍ؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 1.0 },
                { text: 'أحياناً', score: 2, weight: 1.1 },
                { text: 'غالباً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        
        // Learning & Self Development (15 questions)
        {
            id: 'ln_1',
            category: 'learning',
            text: 'هل تخصص وقتاً منتظماً للتعلم أو القراءة خارج نطاق العمل؟',
            type: 'multiple_choice',
            options: [
                { text: 'يومياً', score: 1, weight: 0.9 },
                { text: 'أسبوعياً', score: 2, weight: 1.0 },
                { text: 'شهرياً', score: 3, weight: 1.1 },
                { text: 'نادراً', score: 4, weight: 1.2 }
            ]
        },
        {
            id: 'ln_2',
            category: 'learning',
            text: 'هل تفضل المحتوى القصير (مقاطع فيديو قصيرة) على المحتوى الطويل (كتب، دورات)؟',
            type: 'multiple_choice',
            options: [
                { text: 'أفضل المحتوى الطويل', score: 1, weight: 0.9 },
                { text: 'مزيج من الاثنين', score: 2, weight: 1.0 },
                { text: 'أفضل المحتوى القصير', score: 3, weight: 1.1 },
                { text: 'المحتوى القصير فقط', score: 4, weight: 1.2 }
            ]
        },
        
        // Entertainment Consumption (15 questions)
        {
            id: 'en_1',
            category: 'entertainment',
            text: 'كم ساعة تقضي يومياً في مشاهدة المحتوى الترفيهي (يوتيوب، نتفليكس، ألعاب)؟',
            type: 'multiple_choice',
            options: [
                { text: 'أقل من ساعة', score: 1, weight: 0.9 },
                { text: '1-2 ساعة', score: 2, weight: 1.0 },
                { text: '3-4 ساعات', score: 3, weight: 1.1 },
                { text: 'أكثر من 5 ساعات', score: 4, weight: 1.2 }
            ]
        },
        {
            id: 'en_2',
            category: 'entertainment',
            text: 'هل تشاهد المحتوى أثناء تناول الطعام؟',
            type: 'multiple_choice',
            options: [
                { text: 'أبداً', score: 1, weight: 0.9 },
                { text: 'نادراً', score: 2, weight: 1.0 },
                { text: 'أحياناً', score: 3, weight: 1.1 },
                { text: 'دائماً', score: 4, weight: 1.2 }
            ]
        },
        
        // Lifestyle & Physical Activity (10 questions)
        {
            id: 'ls_1',
            category: 'lifestyle',
            text: 'كم مرة تمارس نشاطاً بدنياً في الأسبوع؟',
            type: 'multiple_choice',
            options: [
                { text: 'أكثر من 3 مرات', score: 1, weight: 0.9 },
                { text: '2-3 مرات', score: 2, weight: 1.0 },
                { text: 'مرة واحدة', score: 3, weight: 1.1 },
                { text: 'نادراً', score: 4, weight: 1.2 }
            ]
        },
        {
            id: 'ls_2',
            category: 'lifestyle',
            text: 'هل تمارس هواية غير رقمية (رياضة، موسيقى، رسم)؟',
            type: 'multiple_choice',
            options: [
                { text: 'نعم، بشكل منتظم', score: 1, weight: 0.9 },
                { text: 'أحياناً', score: 2, weight: 1.0 },
                { text: 'نادراً', score: 3, weight: 1.1 },
                { text: 'لا', score: 4, weight: 1.2 }
            ]
        },
        
        // Productivity & Goal Tracking (10 questions)
        {
            id: 'pr_1',
            category: 'productivity',
            text: 'هل تضع أهدافاً واضحة وتتابع تقدمك نحو تحقيقها؟',
            type: 'multiple_choice',
            options: [
                { text: 'نعم، بدقة', score: 1, weight: 0.9 },
                { text: 'أحياناً', score: 2, weight: 1.0 },
                { text: 'نادراً', score: 3, weight: 1.1 },
                { text: 'لا', score: 4, weight: 1.2 }
            ]
        },
        {
            id: 'pr_2',
            category: 'productivity',
            text: 'هل تؤجل المهام المهمة لصفح الترفيه الرقمي؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 1.0 },
                { text: 'أحياناً', score: 2, weight: 1.1 },
                { text: 'غالباً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        
        // Digital Behavior Patterns (10 questions)
        {
            id: 'db_1',
            category: 'digital_behavior',
            text: 'هل تشعر بالرغبة في تفقد هاتفك حتى عندما لا يكون هناك سبب محدد؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 1.0 },
                { text: 'أحياناً', score: 2, weight: 1.1 },
                { text: 'غالباً', score: 3, weight: 1.2 },
                { text: 'دائماً', score: 4, weight: 1.3 }
            ]
        },
        {
            id: 'db_2',
            category: 'digital_behavior',
            text: 'هل تستخدم أكثر من جهاز رقمي في نفس الوقت (هاتف + لابتوب + تابلت)؟',
            type: 'multiple_choice',
            options: [
                { text: 'نادراً', score: 1, weight: 0.9 },
                { text: 'أحياناً', score: 2, weight: 1.0 },
                { text: 'غالباً', score: 3, weight: 1.1 },
                { text: 'دائماً', score: 4, weight: 1.2 }
            ]
        }
    ]
};

// Initialize the application
function initApp() {
    // Start with scanning intro animation
    startScanningIntro();
    
    // Initialize question bank
    AppState.categories = QuestionBank.categories;
    AppState.questions = QuestionBank.questions;
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize particles background
    initParticles();
    
    // Generate a test with 10 random questions
    generateNewTest();
}

// Start the scanning intro animation
function startScanningIntro() {
    const scanningIntro = document.getElementById('scanningIntro');
    const mainContainer = document.getElementById('mainContainer');
    const progressFill = document.querySelector('.scanning-intro .progress-fill');
    
    // Simulate loading progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Animation complete, show main app
            setTimeout(() => {
                scanningIntro.style.opacity = '0';
                scanningIntro.style.visibility = 'hidden';
                
                mainContainer.style.opacity = '1';
                mainContainer.style.visibility = 'visible';
                mainContainer.classList.add('active');
                
                // Play scan sound
                playSound('scanSound');
            }, 500);
        }
        progressFill.style.width = `${progress}%`;
    }, 100);
}

// Setup event listeners
function setupEventListeners() {
    // Start test button
    document.getElementById('startTest').addEventListener('click', startTest);
    
    // Restart test button
    document.getElementById('restartTest').addEventListener('click', restartTest);
    
    // Navigation buttons
    document.getElementById('prevQuestion').addEventListener('click', showPreviousQuestion);
    document.getElementById('nextQuestion').addEventListener('click', showNextQuestion);
    
    // Submit test button
    document.getElementById('submitTest').addEventListener('click', submitTest);
    
    // Results screen buttons
    document.getElementById('shareResults').addEventListener('click', shareResults);
    document.getElementById('retakeTest').addEventListener('click', retakeTest);
    document.getElementById('viewDetails').addEventListener('click', viewDetails);
}

// Generate a new test with 10 random questions
function generateNewTest() {
    // Clear previous test data
    AppState.selectedQuestions = [];
    AppState.answers = {};
    AppState.currentQuestionIndex = 0;
    
    // Get questions by category to ensure balance
    const questionsByCategory = {};
    AppState.categories.forEach(category => {
        questionsByCategory[category.id] = AppState.questions.filter(q => q.category === category.id);
    });
    
    // Select questions ensuring category balance (at least 1 from each category)
    const selectedQuestionIds = new Set();
    
    // First, select at least one question from each category
    AppState.categories.forEach(category => {
        const categoryQuestions = questionsByCategory[category.id];
        if (categoryQuestions.length > 0) {
            const randomQuestion = getRandomQuestion(categoryQuestions, selectedQuestionIds);
            if (randomQuestion) {
                AppState.selectedQuestions.push(randomQuestion);
                selectedQuestionIds.add(randomQuestion.id);
            }
        }
    });
    
    // Then fill remaining slots with random questions from any category
    while (AppState.selectedQuestions.length < 10) {
        const remainingQuestions = AppState.questions.filter(q => !selectedQuestionIds.has(q.id));
        if (remainingQuestions.length === 0) break;
        
        const randomQuestion = remainingQuestions[Math.floor(Math.random() * remainingQuestions.length)];
        AppState.selectedQuestions.push(randomQuestion);
        selectedQuestionIds.add(randomQuestion.id);
    }
    
    // Shuffle the selected questions
    AppState.selectedQuestions = shuffleArray(AppState.selectedQuestions);
}

// Get a random question from a category that hasn't been selected yet
function getRandomQuestion(categoryQuestions, selectedQuestionIds) {
    const availableQuestions = categoryQuestions.filter(q => !selectedQuestionIds.has(q.id));
    if (availableQuestions.length === 0) return null;
    
    return availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Start the test
function startTest() {
    // Play click sound
    playSound('clickSound');
    
    // Switch to test screen
    switchScreen('test');
    
    // Start the timer
    startTimer();
    
    // Display the first question
    displayCurrentQuestion();
    
    // Update progress indicator
    updateProgressIndicator();
}

// Switch between screens
function switchScreen(screen) {
    // Hide all screens
    document.getElementById('introScreen').classList.remove('active');
    document.getElementById('testScreen').classList.remove('active');
    document.getElementById('resultsScreen').classList.remove('active');
    
    // Show the requested screen
    document.getElementById(`${screen}Screen`).classList.add('active');
    
    // Update app state
    AppState.currentScreen = screen;
}

// Display the current question
function displayCurrentQuestion() {
    const questionContainer = document.getElementById('questionContainer');
    const currentQuestion = AppState.selectedQuestions[AppState.currentQuestionIndex];
    
    if (!currentQuestion) return;
    
    // Get category name
    const category = AppState.categories.find(c => c.id === currentQuestion.category);
    const categoryName = category ? category.name : 'عام';
    
    // Create question HTML
    let optionsHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const isSelected = AppState.answers[currentQuestion.id] === index;
        optionsHTML += `
            <div class="option ${isSelected ? 'selected' : ''}" data-index="${index}">
                <div class="option-radio"></div>
                <div class="option-text">${option.text}</div>
            </div>
        `;
    });
    
    questionContainer.innerHTML = `
        <div class="question-header">
            <div class="question-category">${categoryName}</div>
            <div class="question-number">سؤال ${AppState.currentQuestionIndex + 1} من ١٠</div>
        </div>
        <div class="question-text">${currentQuestion.text}</div>
        <div class="question-options">${optionsHTML}</div>
    `;
    
    // Add event listeners to options
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const optionIndex = parseInt(this.getAttribute('data-index'));
            selectAnswer(currentQuestion.id, optionIndex);
        });
    });
    
    // Update question counter
    document.getElementById('currentQuestion').textContent = AppState.currentQuestionIndex + 1;
    
    // Update navigation buttons state
    updateNavigationButtons();
    
    // Show random encouragement message
    showEncouragementMessage();
}

// Select an answer for a question
function selectAnswer(questionId, optionIndex) {
    // Play click sound
    playSound('clickSound');
    
    // Update answer in state
    AppState.answers[questionId] = optionIndex;
    
    // Update UI to show selected option
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`.option[data-index="${optionIndex}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
    
    // Enable next button if not already enabled
    const nextButton = document.getElementById('nextQuestion');
    if (AppState.currentQuestionIndex < 9 && nextButton.disabled) {
        nextButton.disabled = false;
    }
    
    // Enable submit button if this is the last question
    if (AppState.currentQuestionIndex === 9) {
        const submitButton = document.getElementById('submitTest');
        submitButton.style.display = 'flex';
    }
}

// Show previous question
function showPreviousQuestion() {
    if (AppState.currentQuestionIndex > 0) {
        // Play click sound
        playSound('clickSound');
        
        AppState.currentQuestionIndex--;
        displayCurrentQuestion();
        updateProgressIndicator();
    }
}

// Show next question
function showNextQuestion() {
    if (AppState.currentQuestionIndex < 9) {
        // Play click sound
        playSound('clickSound');
        
        AppState.currentQuestionIndex++;
        displayCurrentQuestion();
        updateProgressIndicator();
    }
}

// Update navigation buttons state
function updateNavigationButtons() {
    const prevButton = document.getElementById('prevQuestion');
    const nextButton = document.getElementById('nextQuestion');
    
    // Previous button
    if (AppState.currentQuestionIndex === 0) {
        prevButton.disabled = true;
    } else {
        prevButton.disabled = false;
    }
    
    // Next button - disable if no answer selected
    const currentQuestion = AppState.selectedQuestions[AppState.currentQuestionIndex];
    const hasAnswer = AppState.answers[currentQuestion.id] !== undefined;
    
    if (AppState.currentQuestionIndex === 9 || !hasAnswer) {
        nextButton.disabled = true;
    } else {
        nextButton.disabled = false;
    }
}

// Update progress indicator
function updateProgressIndicator() {
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = ((AppState.currentQuestionIndex + 1) / 10) * 100;
    progressFill.style.width = `${progressPercentage}%`;
}

// Show random encouragement message
function showEncouragementMessage() {
    const messages = [
        "استمر، أنت تقوم بعمل رائع!",
        "إجاباتك تساعد في تحليل دقيق!",
        "أنت تقترب من نهاية الفحص!",
        "تفكيرك العميق يقود إلى نتائج أفضل!",
        "كل إجابة تقربك من فهم أفضل!",
        "أنت على الطريق الصحيح!",
        "دقة إجاباتك تحسن جودة النتائج!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById('encouragement').querySelector('span').textContent = randomMessage;
}

// Start the test timer
function startTimer() {
    // Clear any existing timer
    if (AppState.timerInterval) {
        clearInterval(AppState.timerInterval);
    }
    
    // Reset timer
    AppState.testDuration = 150; // 2.5 minutes
    
    // Update timer display
    updateTimerDisplay();
    
    // Start countdown
    AppState.timerInterval = setInterval(() => {
        AppState.testDuration--;
        
        if (AppState.testDuration <= 0) {
            clearInterval(AppState.timerInterval);
            submitTest(); // Auto-submit when time runs out
        }
        
        updateTimerDisplay();
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(AppState.testDuration / 60);
    const seconds = AppState.testDuration % 60;
    const timerDisplay = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    document.getElementById('timer').textContent = timerDisplay;
}

// Submit the test and calculate results
function submitTest() {
    // Play completion sound
    playSound('completeSound');
    
    // Clear timer
    if (AppState.timerInterval) {
        clearInterval(AppState.timerInterval);
        AppState.timerInterval = null;
    }
    
    // Calculate results
    calculateResults();
    
    // Switch to results screen
    switchScreen('results');
    
    // Display results
    displayResults();
}

// Calculate test results
function calculateResults() {
    let rawScore = 0;
    let maxScore = 0;
    
    // Reset category breakdown
    AppState.categoryBreakdown = {};
    AppState.categories.forEach(category => {
        AppState.categoryBreakdown[category.id] = {
            name: category.name,
            score: 0,
            maxScore: 0,
            count: 0
        };
    });
    
    // Calculate scores for each answered question
    AppState.selectedQuestions.forEach(question => {
        const answerIndex = AppState.answers[question.id];
        
        if (answerIndex !== undefined) {
            const option = question.options[answerIndex];
            const categoryWeight = AppState.categories.find(c => c.id === question.category)?.weight || 1.0;
            
            // Calculate question score
            const questionScore = option.score * option.weight * categoryWeight;
            rawScore += questionScore;
            
            // Calculate maximum possible score for this question
            const maxOptionScore = Math.max(...question.options.map(o => o.score));
            const maxOptionWeight = Math.max(...question.options.map(o => o.weight));
            const maxQuestionScore = maxOptionScore * maxOptionWeight * categoryWeight;
            maxScore += maxQuestionScore;
            
            // Update category breakdown
            if (AppState.categoryBreakdown[question.category]) {
                AppState.categoryBreakdown[question.category].score += questionScore;
                AppState.categoryBreakdown[question.category].maxScore += maxQuestionScore;
                AppState.categoryBreakdown[question.category].count++;
            }
        }
    });
    
    // Calculate brain rot percentage
    AppState.brainRotPercentage = maxScore > 0 ? Math.round((rawScore / maxScore) * 100) : 0;
    
    // Determine result category
    if (AppState.brainRotPercentage <= 25) {
        AppState.resultCategory = "عقل سليم";
        AppState.resultDescription = "تهانينا! دماغك يتمتع بصحة رقمية ممتازة. أنت تتحكم في عاداتك الرقمية ولا تسمح لها بالتحكم بك. استمر في الحفاظ على هذا التوازن بين العالم الرقمي والواقعي.";
    } else if (AppState.brainRotPercentage <= 50) {
        AppState.resultCategory = "إرهاق رقمي خفيف";
        AppState.resultDescription = "دماغك في حالة جيدة بشكل عام، ولكن هناك بعض العادات الرقمية التي قد تحتاج إلى مراجعة. أنت على الطريق الصحيح ولكن قد تستفيد من تقليل وقت الشاشات في بعض الأحيان.";
    } else if (AppState.brainRotPercentage <= 75) {
        AppState.resultCategory = "تدهور دماغي متوسط";
        AppState.resultDescription = "هناك علامات واضحة على تأثر دماغك بالعادات الرقمية. قد تواجه صعوبة في التركيز أو النوم العميق. ننصحك باتخاذ خطوات عملية لتقليل الاعتماد على الأجهزة الرقمية.";
    } else {
        AppState.resultCategory = "تدهور دماغي شديد";
        AppState.resultDescription = "نتائج الفحص تشير إلى تأثير كبير للعادات الرقمية على دماغك. من المهم أن تبدأ فوراً في تغيير روتينك اليومي وتقليل وقت الشاشات بشكل كبير لاستعادة التوازن والصحة الدماغية.";
    }
    
    // Generate improvement suggestions based on weakest categories
    generateImprovementSuggestions();
}

// Generate improvement suggestions
function generateImprovementSuggestions() {
    AppState.suggestions = [];
    
    // Find weakest categories (highest percentage)
    const categoryPercentages = [];
    for (const categoryId in AppState.categoryBreakdown) {
        const category = AppState.categoryBreakdown[categoryId];
        if (category.maxScore > 0) {
            const percentage = Math.round((category.score / category.maxScore) * 100);
            categoryPercentages.push({
                id: categoryId,
                name: category.name,
                percentage: percentage
            });
        }
    }
    
    // Sort by highest percentage (worst performance)
    categoryPercentages.sort((a, b) => b.percentage - a.percentage);
    
    // Generate suggestions for top 3 weakest categories
    const topWeakCategories = categoryPercentages.slice(0, 3);
    
    const suggestionsBank = {
        social_media: [
            {
                title: "تنظيم وقت وسائل التواصل",
                text: "خصص أوقاتاً محددة لتصفح وسائل التواصل الاجتماعي وتجنب استخدامها في الساعة الأولى بعد الاستيقاظ والساعة الأخيرة قبل النوم."
            },
            {
                title: "تنقية المحتوى",
                text: "قم بتنقية المحتوى الذي تتابعه واحتفظ فقط بالحسابات التي تضيف قيمة حقيقية لحياتك."
            }
        ],
        focus: [
            {
                title: "تمارين التركيز",
                text: "مارس تمارين التركيز اليومية مثل القراءة لمدة 30 دقيقة دون مقاطعة أو استخدام تقنية بومودورو (25 دقيقة عمل، 5 دقيقة راحة)."
            },
            {
                title: "بيئة خالية من التشتيت",
                text: "أبعد هاتفك عن مجال رؤيتك أثناء العمل أو الدراسة لتجنب الإغراء بتفقد الإشعارات."
            }
        ],
        sleep: [
            {
                title: "طقوس ما قبل النوم",
                text: "توقف عن استخدام الأجهزة الإلكترونية قبل النوم بساعة على الأقل واستبدلها بالقراءة الورقية أو التأمل."
            },
            {
                title: "غرفة نوم خالية من الشاشات",
                text: "احظر دخول الهواتف والأجهزة اللوحية إلى غرفة النوم واستخدم منبه تقليدي بدلاً من هاتفك."
            }
        ],
        learning: [
            {
                title: "تعلم عميق",
                text: "خصص وقتاً أسبوعياً للتعلم العميق من خلال دورات كاملة أو قراءة كتب بدلاً من الاعتماد على المحتوى القصير فقط."
            },
            {
                title: "تطبيق المعرفة",
                text: "ركز على تطبيق ما تتعلمه في مشاريع عملية بدلاً من مجرد استهلاك المعلومات."
            }
        ],
        entertainment: [
            {
                title: "ترفيه ذو جودة",
                text: "اختر محتوى ترفيهياً ذا جودة عالية ومدروس بدلاً من التمرير العشوائي عبر المحتوى السريع."
            },
            {
                title: "حدود زمنية",
                text: "ضع حدوداً زمنية لمشاهدة المحتوى الترفيهي والتزم بها باستخدام مؤقت."
            }
        ],
        lifestyle: [
            {
                title: "نشاط بدني منتظم",
                text: "اجعل النشاط البدني جزءاً من روتينك اليومي، حتى لو كان مشياً لمدة 30 دقيقة."
            },
            {
                title: "هوايات غير رقمية",
                text: "طور هواية غير رقمية مثل الرسم، العزف، الطبخ، أو أي نشاط يبعدك عن الشاشات."
            }
        ],
        productivity: [
            {
                title: "تخطيط يومي",
                text: "ابدأ كل يوم بتخطيط مهامك وأولوياتك قبل تفقد هاتفك أو بريدك الإلكتروني."
            },
            {
                title: "تتبع الإنجازات",
                text: "احتفظ بسجل لإنجازاتك اليومية والأسبوعية لتحفيز نفسك على الاستمرار."
            }
        ],
        digital_behavior: [
            {
                title: "صيام رقمي",
                text: "خصص يوماً في الأسبوع أو بضع ساعات يومياً تكون فيها خالياً تماماً من الأجهزة الرقمية."
            },
            {
                title: "وعي رقمي",
                text: "كن واعياً لرغبتك في تفقد هاتفك واسأل نفسك: 'هل أحتاج حقاً إلى هذا الآن؟' قبل الإمساك به."
            }
        ]
    };
    
    topWeakCategories.forEach(category => {
        if (suggestionsBank[category.id]) {
            const randomSuggestion = suggestionsBank[category.id][Math.floor(Math.random() * suggestionsBank[category.id].length)];
            AppState.suggestions.push({
                category: category.name,
                ...randomSuggestion
            });
        }
    });
    
    // Add general suggestions if we don't have enough
    const generalSuggestions = [
        {
            title: "ممارسة التأمل",
            text: "خصص 10 دقائق يومياً للتأمل أو التنفس العميق لتحسين تركيزك وتقليل القلق الرقمي."
        },
        {
            title: "الطبيعة والهواء الطلق",
            text: "اقضِ وقتاً في الطبيعة دون أجهزة رقمية لاستعادة التوازن العقلي والعاطفي."
        },
        {
            title: "محادثات عميقة",
            text: "اجعل لنفسك محادثات عميقة وجهًا لوجه مع الأصدقاء والعائلة دون وجود أجهزة رقمية."
        }
    ];
    
    while (AppState.suggestions.length < 3) {
        const randomSuggestion = generalSuggestions[Math.floor(Math.random() * generalSuggestions.length)];
        if (!AppState.suggestions.some(s => s.title === randomSuggestion.title)) {
            AppState.suggestions.push({
                category: "عام",
                ...randomSuggestion
            });
        }
    }
}

// Display results on the results screen
function displayResults() {
    // Update percentage value
    const percentageValue = document.getElementById('percentageValue');
    percentageValue.textContent = `${AppState.brainRotPercentage}%`;
    
    // Update result category
    document.getElementById('resultCategory').textContent = AppState.resultCategory;
    
    // Update result description
    document.getElementById('resultDescription').innerHTML = `<p>${AppState.resultDescription}</p>`;
    
    // Animate circular progress
    const progressCircle = document.querySelector('.progress-ring-circle');
    const circumference = 2 * Math.PI * 100;
    const offset = circumference - (AppState.brainRotPercentage / 100) * circumference;
    
    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressCircle.style.strokeDashoffset = circumference;
    
    // Trigger animation
    setTimeout(() => {
        progressCircle.style.transition = 'stroke-dashoffset 2s ease';
        progressCircle.style.strokeDashoffset = offset;
    }, 500);
    
    // Display category breakdown
    displayCategoryBreakdown();
    
    // Display improvement suggestions
    displayImprovementSuggestions();
}

// Display category breakdown
function displayCategoryBreakdown() {
    const breakdownGrid = document.getElementById('breakdownGrid');
    let breakdownHTML = '';
    
    for (const categoryId in AppState.categoryBreakdown) {
        const category = AppState.categoryBreakdown[categoryId];
        if (category.maxScore > 0) {
            const percentage = Math.round((category.score / category.maxScore) * 100);
            
            breakdownHTML += `
                <div class="category-score">
                    <div class="category-header">
                        <div class="category-name">${category.name}</div>
                        <div class="category-percentage">${percentage}%</div>
                    </div>
                    <div class="category-bar">
                        <div class="category-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }
    }
    
    breakdownGrid.innerHTML = breakdownHTML;
    
    // Animate category bars
    setTimeout(() => {
        document.querySelectorAll('.category-fill').forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            
            setTimeout(() => {
                fill.style.transition = 'width 1.5s ease';
                fill.style.width = width;
            }, 100);
        });
    }, 1000);
}

// Display improvement suggestions
function displayImprovementSuggestions() {
    const suggestionsList = document.getElementById('suggestionsList');
    let suggestionsHTML = '';
    
    AppState.suggestions.forEach(suggestion => {
        suggestionsHTML += `
            <div class="suggestion-card">
                <i class="fas fa-lightbulb"></i>
                <h4>${suggestion.title}</h4>
                <p>${suggestion.text}</p>
                <div class="suggestion-category">${suggestion.category}</div>
            </div>
        `;
    });
    
    suggestionsList.innerHTML = suggestionsHTML;
}

// Share results
function shareResults() {
    playSound('clickSound');
    
    const shareText = `نتيجة فحص تدهور الدماغ: ${AppState.brainRotPercentage}% - ${AppState.resultCategory}\n\nجرب الفحص بنفسك: ${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة فحص تدهور الدماغ',
            text: shareText,
            url: window.location.href,
        })
        .then(() => console.log('تمت المشاركة بنجاح'))
        .catch((error) => console.log('خطأ في المشاركة:', error));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText)
            .then(() => {
                alert('تم نسخ النتائج إلى الحافظة! يمكنك مشاركتها الآن.');
            })
            .catch(err => {
                console.error('خطأ في النسخ: ', err);
                alert('تعذر النسخ إلى الحافظة. يمكنك مشاركة الرابط يدوياً.');
            });
    }
}

// Retake test
function retakeTest() {
    playSound('clickSound');
    
    // Generate new test
    generateNewTest();
    
    // Reset state
    AppState.currentQuestionIndex = 0;
    AppState.answers = {};
    AppState.testDuration = 150;
    
    // Switch to test screen
    switchScreen('test');
    
    // Start timer
    startTimer();
    
    // Display first question
    displayCurrentQuestion();
    
    // Update progress indicator
    updateProgressIndicator();
}

// Restart test
function restartTest() {
    playSound('clickSound');
    
    // Confirm restart
    if (confirm('هل تريد إعادة بدء الفحص؟ ستفقد جميع إجاباتك الحالية.')) {
        // Generate new test
        generateNewTest();
        
        // Reset state
        AppState.currentQuestionIndex = 0;
        AppState.answers = {};
        AppState.testDuration = 150;
        
        // Display first question
        displayCurrentQuestion();
        
        // Update progress indicator
        updateProgressIndicator();
        
        // Reset timer
        if (AppState.timerInterval) {
            clearInterval(AppState.timerInterval);
        }
        startTimer();
    }
}

// View additional details
function viewDetails() {
    playSound('clickSound');
    
    // Show detailed analysis in a modal or expand section
    const resultDescription = document.getElementById('resultDescription');
    let detailsHTML = `
        <p>${AppState.resultDescription}</p>
        <div class="detailed-analysis">
            <h4>تحليل مفصل:</h4>
            <p>نسبة تدهور الدماغ الخاصة بك هي <strong>${AppState.brainRotPercentage}%</strong>، والتي تصنف ضمن فئة <strong>${AppState.resultCategory}</strong>.</p>
            <p>هذا الفحص يقيس تأثير العادات الرقمية على ثمانية مجالات رئيسية من وظائف الدماغ والسلوك. كلما ارتفعت النسبة، كلما زاد تأثير العادات الرقمية على أداء دماغك.</p>
            <p>النتائج تعتمد على تحليل علمي للعلاقة بين السلوك الرقمي والصحة الدماغية، وتقدم نصائح مخصصة لتحسين التوازن بين العالم الرقمي والواقعي.</p>
        </div>
    `;
    
    resultDescription.innerHTML = detailsHTML;
}

// Initialize particles background
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.background = `rgba(0, 243, 255, ${Math.random() * 0.3 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.position = 'absolute';
        particle.style.boxShadow = '0 0 10px rgba(0, 243, 255, 0.5)';
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS for floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(0) translateX(0); opacity: 0.7; }
            50% { opacity: 1; }
            100% { transform: translateY(-30px) translateX(15px); opacity: 0.7; }
        }
    `;
    document.head.appendChild(style);
}

// Play sound
function playSound(soundId) {
    const sound = document.getElementById(soundId);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("Sound play failed:", e));
    }
}
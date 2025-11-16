// دالة للحصول على رسالة تحفيزية حسب الدرجة
function getMotivationMessage(score) {
    if (score >= 95) {
        return '🌟 ممتاز جداً! أداء رائع ومتميز! أنت نجم حقيقي! 🌟';
    } else if (score >= 90) {
        return '🎉 رائع! درجة ممتازة! استمر في هذا التفوق! 🎉';
    } else if (score >= 85) {
        return '👏 أحسنت! أداء مميز جداً! أنت على الطريق الصحيح! 👏';
    } else if (score >= 80) {
        return '✨ جيد جداً! عمل رائع! واصل التقدم! ✨';
    } else if (score >= 75) {
        return '💪 جيد! أداء جيد، يمكنك تحسينه أكثر! 💪';
    } else if (score >= 70) {
        return '📚 جيد! لديك أساس قوي، استمر في المذاكرة! 📚';
    } else if (score >= 60) {
        return '🎯 مقبول! بذلت جهداً جيداً، حاول مرة أخرى لتحسين درجتك! 🎯';
    } else if (score >= 50) {
        return '💡 لا بأس! تحتاج لمزيد من المراجعة، لا تستسلم! 💡';
    } else {
        return '🌱 لا تقلق! كل بداية صعبة، راجع المادة وحاول مرة أخرى! 🌱';
    }
}

// بيانات الاختبار
const examData = {
    questions: [
        {
            id: 1,
            type: 'multiple-choice',
            title: 'ما الرسالة الرئيسة التي تعطيك إياها المطوية حول التنزه سيراً على الأقدام؟',
            options: ['ذو تكلفة عالية وخطر', 'أفضل طريقة لمشاهدة الحيوانات', 'مفيد للصحة وممتع', 'مخصص للخبراء فقط'],
            correctAnswer: 'مفيد للصحة وممتع',
            points: 8
        },
        {
            id: 2,
            type: 'open-question',
            title: 'اذكر شيئين ممتعين يمكنك مشاهدتهما أثناء النزهة النهارية سيراً على الأقدام أشارت إليهما المطوية.',
            points: 10,
            minWords: 4,
            modelAnswer: 'يمكنني مشاهدة الطيور والحيوانات البرية، وأيضاً مشاهدة المناظر الطبيعية الجميلة والأشجار والنباتات.',
            keywords: [ 'الحيوانات', 'المناظر']
        },
        {
            id: 3,
            type: 'open-question',
            title: 'ما الشيئان اللذان أخبرتك بهما المطوية لتضعهما في الاعتبار عند التنزه مع مجموعة؟',
            points: 10,
            minWords: 10,
            modelAnswer: 'المشي بنفس سرعة أبطأ فرد في المجموعة، واختيار نزهة تناسب الجميع.',
            keywords: ['سرعة', 'مجموعة']
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'أي جزء من المطوية أخبرك أن ترتدي الملابس المناسبة للطقس؟',
            options: ['اختر الإجابة', 'اكتشف متعة يوم التنزه سيراً على الأقدام', 'التخطيط ليوم التنزه سيراً على الأقدام', 'قائمة تحديد الأغراض المراد حملها', 'السلامة في يوم التنزه سيراً على الأقدام'],
            correctAnswer: 'التخطيط ليوم التنزه سيراً على الأقدام',
            points: 8
        },
        {
            id: 5,
            type: 'multiple-choice',
            title: 'لماذا يجب عليك أن تأخذ معك جوارب إضافية عند قيامك بالتنزه سيراً على الأقدام؟',
            options: ['ربما تبتل الأقدام', 'ربما يصير الجو بارداً', 'ربما تصاب بجروح', 'لحمل الأغراض الإضافية'],
            correctAnswer: 'ربما تبتل الأقدام',
            points: 8
        },
        {
            id: 6,
            type: 'multiple-choice',
            title: 'ما الذي يجب عليك فعله إذا حدثت لك مشكلة أثناء نزهتك سيراً على الأقدام؟',
            options: ['أكل وجبات خفيفة ذات سعرات حرارية عالية', 'إطلاق صفارتك ثلاث مرات', 'وضع المزيد من المواد الطاردة للحشرات', 'الصراخ بأعلى ما تستطيع طلباً للمساعدة'],
            correctAnswer: 'إطلاق صفارتك ثلاث مرات',
            points: 8
        },
        {
            id: 7,
            type: 'multiple-choice',
            title: 'ما الذي يجب عليك فعله لتجنب الإصابة بالتعب بسرعة؟',
            options: ['ابدأ مبكراً', 'التزم بالمسارات المحددة للتنزه', 'اعتدل في السير', 'انتبه للمكان الذي تمشي فيه'],
            correctAnswer: 'اعتدل في السير',
            points: 8
        },
        {
            id: 8,
            type: 'open-question',
            title: 'ما أهمية أن تخبر شخصاً ما عن الموعد الذي تتوقع أنك ستعود فيه من نزهتك؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'لأنك إذا لم تعد للمنزل في الموعد المحدد سيعلم الشخص بأن هناك مشكلة ما وسيحصل على مساعدة، أو أنك قد تهت في الطريق.',
            keywords: ['مشكلة', 'تهت', 'مساعدة']
        },
        {
            id: 9,
            type: 'dropdown',
            title: 'أي الطرق ستختار إذا كنت ترغب في القيام بأقصر نزهة سيراً على الأقدام؟',
            options: ['اختر الإجابة', 'مسار الطيور', 'مسار محطة تلة المراقبة', 'مسار خور الصفادع', 'دائرة تلة المراقبة'],
            correctAnswer: 'مسار الطيور',
            points: 8
        },
        {
            id: 10,
            type: 'multiple-choice',
            title: 'أي نوع من الأشخاص يستطيعون أكثر من غيرهم الذهاب في نزهة محطة تلة المراقبة؟',
            options: ['الأشخاص الذين في عجلة من أمرهم', 'الأشخاص الذين لديهم أطفال صغار', 'الأشخاص الذين يرغبون في مشاهدة الطيور', 'الأشخاص الذين يتمتعون بلياقة بدنية وأقوياء'],
            correctAnswer: 'الأشخاص الذين يتمتعون بلياقة بدنية وأقوياء',
            points: 8
        },
        {
            id: 11,
            type: 'open-question',
            title: 'اذكر شيئين يمكنك تعلمهما من دراستك لمفتاح الخريطة.',
            points: 10,
            minWords: 5,
            modelAnswer: 'الوقت الذي تستغرقه كل نزهة، درجة الصعوبة في كل نزهة، رموز المسارات والممرات.',
            keywords: ['نزهة', 'رموز']
        },
        {
            id: 12,
            type: 'dropdown-with-explanation',
            title: 'استخدم خريطة تلة المراقبة ومفتاح الخريطة لوضع خطة لنزهة سير على الأقدام. ضع علامة أمام الطريق الذي ستختاره:',
            options: ['اختر الإجابة', 'مسار الطيور', 'نزهة محطة تلة المراقبة', 'مسار خور الصفادع', 'دائرة تلة المراقبة'],
            explanationPrompt: 'اذكر سببين من المطوية يوضحان لماذا اخترت هذا المسار؟',
            points: 20,
            minWords: 5,
            acceptAllChoices: true,
            choiceKeywords: {
                'مسار الطيور': ['سهل', 'قصر', 'طيور'],
                'نزهة محطة تلة المراقبة': ['صعب', 'تحدي', 'مناظر'],
                'مسار خور الصفادع': ['متوسط', 'ساعات', 'ضفادع'],
                'دائرة تلة المراقبة': ['طول', 'دائرية', 'قلعة']
            }
        }
    ]
};

// متغيرات الاختبار
let currentQuestionIndex = 0;
let answers = {};
let timeLeft = 40 * 60; // 40 دقيقة بالثواني
let timerInterval;
let examStartTime;

// عناصر DOM
const elements = {
    startScreen: document.getElementById('start-screen'),
    examScreen: document.getElementById('exam-screen'),
    confirmScreen: document.getElementById('confirm-screen'),
    resultScreen: document.getElementById('result-screen'),
    startExamBtn: document.getElementById('start-exam-btn'),
    submitExamBtn: document.getElementById('submit-exam-btn'),
    timer: document.getElementById('timer'),
    questionNumber: document.getElementById('question-number'),
    questionContent: document.getElementById('question-content'),
    progressBar: document.getElementById('progress-bar'),
    prevQuestion: document.getElementById('prev-question'),
    nextQuestion: document.getElementById('next-question'),
    questionNav: document.getElementById('question-nav'),
    answeredCount: document.getElementById('answered-count'),
    totalQuestions: document.getElementById('total-questions'),
    remainingTime: document.getElementById('remaining-time'),
    cancelSubmit: document.getElementById('cancel-submit'),
    confirmSubmit: document.getElementById('confirm-submit'),
    finalScore: document.getElementById('final-score'),
    answerBreakdown: document.getElementById('answer-breakdown'),
    restartExam: document.getElementById('restart-exam'),
    homePage: document.getElementById('home-page')
};

// إظهار شاشة معينة
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    switch(screenName) {
        case 'start':
            elements.startScreen.classList.add('active');
            break;
        case 'exam':
            elements.examScreen.classList.add('active');
            break;
        case 'confirm':
            elements.confirmScreen.classList.add('active');
            break;
        case 'result':
            elements.resultScreen.classList.add('active');
            break;
    }
}

// بدء الاختبار
function startExam() {
    // مسح الإجابات القديمة عند بدء اختبار جديد
    answers = {};
    localStorage.removeItem('exam8_answers');
    
    showScreen('exam');
    examStartTime = new Date();
    createQuestionNavigation();
    showQuestion(0);
    startTimer();
    
    // تحديث عدد الأسئلة الإجمالي
    elements.totalQuestions.textContent = examData.questions.length;
}

// إنشاء أزرار التنقل
function createQuestionNavigation() {
    elements.questionNav.innerHTML = '';
    examData.questions.forEach((_, index) => {
        const btn = document.createElement('button');
        btn.className = 'nav-btn';
        btn.textContent = index + 1;
        btn.addEventListener('click', () => showQuestion(index));
        elements.questionNav.appendChild(btn);
    });
}

// عرض السؤال
function showQuestion(index) {
    currentQuestionIndex = index;
    const question = examData.questions[index];

    // تحديث معلومات السؤال
    elements.questionNumber.textContent = `السؤال ${index + 1} من ${examData.questions.length}`;
    updateQuestionStatus(index);

    // إنشاء محتوى السؤال
    elements.questionContent.innerHTML = createQuestionHTML(question);

    // تحديث شريط التقدم
    const progress = ((index + 1) / examData.questions.length) * 100;
    elements.progressBar.style.width = `${progress}%`;

    // تحديث أزرار التنقل
    updateNavigationButtons();
    updateQuestionNavigation();

    // تحميل الإجابة المحفوظة
    loadSavedAnswer(question);
}

// إنشاء HTML للسؤال
function createQuestionHTML(question) {
    let html = `
        <div class="question">
            <div class="question-header">
                <h3>السؤال ${currentQuestionIndex + 1}</h3>
                <span class="question-points">${question.points} نقاط</span>
            </div>
            <div class="question-title">${question.title}</div>
    `;

    switch(question.type) {
        case 'multiple-choice':
            html += createMultipleChoiceHTML(question);
            break;
        case 'dropdown':
            html += createDropdownHTML(question);
            break;
        case 'dropdown-with-explanation':
            html += createDropdownHTML(question);
            html += `
                <div class="open-question" style="margin-top: 20px;">
                    <p style="margin-bottom: 10px; font-weight: bold;">${question.explanationPrompt}</p>
                    <textarea class="answer-textarea" placeholder="اكتب تفسيرك هنا..." 
                              oninput="saveDropdownExplanation(${question.id}, this.value)"></textarea>
                    ${question.minWords ? `<small>الحد الأدنى: ${question.minWords} كلمة</small>` : ''}
                </div>
            `;
            break;
        case 'open-question':
            html += createOpenQuestionHTML(question);
            break;
    }

    html += '</div>';
    return html;
}

// إنشاء HTML للأسئلة متعددة الخيارات
function createMultipleChoiceHTML(question) {
    let html = '<div class="options">';
    question.options.forEach((option, index) => {
        html += `
            <label class="option">
                <input type="radio" name="question-${question.id}" value="${option}" 
                       onchange="saveAnswer(${question.id}, this.value)">
                <span class="option-text">${option}</span>
            </label>
        `;
    });
    html += '</div>';
    return html;
}

// إنشاء HTML للقوائم المنسدلة
function createDropdownHTML(question) {
    let html = '<select class="answer-select" onchange="saveAnswer(' + question.id + ', this.value)">';
    question.options.forEach(option => {
        html += `<option value="${option}">${option}</option>`;
    });
    html += '</select>';
    return html;
}

// إنشاء HTML للأسئلة المفتوحة
function createOpenQuestionHTML(question) {
    return `
        <textarea class="answer-textarea" placeholder="اكتب إجابتك هنا..." 
                  onchange="saveAnswer(${question.id}, this.value)"
                  oninput="updateWordCount(${question.id}, ${question.minWords})"></textarea>
        <div class="word-count">
            <span id="word-count-${question.id}">0</span> كلمة 
            (الحد الأدنى: ${question.minWords} كلمة)
        </div>
    `;
}

// حفظ الإجابة
function saveAnswer(questionId, answer) {
    answers[questionId] = answer;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    localStorage.setItem('exam8_answers', JSON.stringify(answers));
    updateAnsweredCount();
}

// حفظ تفسير القائمة المنسدلة
function saveDropdownExplanation(questionId, explanation) {
    if (!answers[questionId]) answers[questionId] = {};
    if (typeof answers[questionId] === 'string') {
        const choice = answers[questionId];
        answers[questionId] = { choice: choice, explanation: explanation };
    } else {
        answers[questionId].explanation = explanation;
    }
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    localStorage.setItem('exam8_answers', JSON.stringify(answers));
    updateAnsweredCount();
}

// تحديث عداد الكلمات
function updateWordCount(questionId, minWords) {
    const textarea = document.querySelector(`textarea`);
    const wordCountElement = document.getElementById(`word-count-${questionId}`);
    
    if (textarea && wordCountElement) {
        const words = textarea.value.trim().split(/\s+/).filter(word => word.length > 0);
        const wordCount = words.length;
        
        wordCountElement.textContent = wordCount;
        
        if (wordCount >= minWords) {
            wordCountElement.style.color = '#28a745';
        } else {
            wordCountElement.style.color = '#dc3545';
        }
        
        // حفظ الإجابة
        saveAnswer(questionId, textarea.value);
    }
}

// تحميل الإجابة المحفوظة
function loadSavedAnswer(question) {
    const savedAnswer = answers[question.id];
    if (!savedAnswer) return;

    setTimeout(() => {
        switch(question.type) {
            case 'multiple-choice':
                const radio = document.querySelector(`input[name="question-${question.id}"][value="${savedAnswer}"]`);
                if (radio) radio.checked = true;
                break;
            case 'dropdown':
                const select = document.querySelector('.answer-select');
                if (select) select.value = savedAnswer;
                break;
            case 'open-question':
                const textarea = document.querySelector('.answer-textarea');
                if (textarea) {
                    textarea.value = savedAnswer;
                    updateWordCount(question.id, question.minWords);
                }
                break;
        }
    }, 100);
}

// تحديث حالة السؤال
function updateQuestionStatus(index) {
    const question = examData.questions[index];
    const answer = answers[question.id];
    
    // تحديث حالة السؤال في التنقل
    const navBtn = elements.questionNav.children[index];
    if (navBtn) {
        navBtn.classList.remove('answered', 'current');
        if (index === currentQuestionIndex) {
            navBtn.classList.add('current');
        }
        
        // التحقق من الإجابة
        let isAnswered = false;
        if (answer) {
            if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else {
                // للأسئلة العادية
                isAnswered = answer.trim() !== '' && answer !== 'اختر الإجابة';
            }
        }
        
        if (isAnswered) {
            navBtn.classList.add('answered');
        }
    }
}

// تحديث أزرار التنقل في الأسئلة
function updateQuestionNavigation() {
    const navButtons = elements.questionNav.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.classList.remove('active', 'answered');
        
        if (index === currentQuestionIndex) {
            btn.classList.add('active');
        }
        
        const questionId = examData.questions[index].id;
        const answer = answers[questionId];
        
        // التحقق من الإجابة
        let isAnswered = false;
        if (answer) {
            if (typeof answer === 'object' && answer.choice) {
                // للأسئلة من نوع dropdown-with-explanation
                isAnswered = answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
            } else {
                // للأسئلة العادية
                isAnswered = answer.trim() !== '' && answer !== 'اختر الإجابة';
            }
        }
        
        if (isAnswered) {
            btn.classList.add('answered');
        }
    });
}

// تحديث أزرار التنقل
function updateNavigationButtons() {
    elements.prevQuestion.disabled = currentQuestionIndex === 0;
    elements.nextQuestion.disabled = currentQuestionIndex === examData.questions.length - 1;
}

// السؤال السابق
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

// السؤال التالي
function nextQuestion() {
    if (currentQuestionIndex < examData.questions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    }
}

// بدء المؤقت
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 300 && timeLeft > 0) { // 5 دقائق
            elements.timer.style.color = '#ff6b6b';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitExam();
        }
    }, 1000);
}

// تحديث عرض المؤقت
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    elements.timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// تحديث عدد الأسئلة المجابة
function updateAnsweredCount() {
    const answeredQuestions = Object.keys(answers).filter(key => {
        const answer = answers[key];
        if (!answer) return false;
        
        // للأسئلة من نوع dropdown-with-explanation
        if (typeof answer === 'object' && answer.choice) {
            return answer.choice !== 'اختر الإجابة' && answer.explanation && answer.explanation.trim() !== '';
        }
        
        // للأسئلة العادية
        return answer.trim() !== '' && answer !== 'اختر الإجابة';
    }).length;
    
    elements.answeredCount.textContent = answeredQuestions;
}

// تسليم الاختبار
function submitExam() {
    elements.remainingTime.textContent = elements.timer.textContent;
    updateAnsweredCount();
    showScreen('confirm');
}

// تأكيد التسليم
function confirmSubmit() {
    clearInterval(timerInterval);
    calculateResults();
    showScreen('result');
}

// إلغاء التسليم
function cancelSubmit() {
    showScreen('exam');
}

// حساب النتائج
function calculateResults() {
    let totalPoints = 0;
    let earnedPoints = 0;
    const breakdown = [];
    
    examData.questions.forEach(question => {
        totalPoints += question.points;
        const userAnswer = answers[question.id];
        let score = 0;
        let status = 'incorrect';
        
        // التحقق من وجود إجابة
        let hasAnswer = false;
        if (userAnswer) {
            if (typeof userAnswer === 'object' && userAnswer.choice) {
                hasAnswer = userAnswer.choice !== 'اختر الإجابة';
            } else if (typeof userAnswer === 'string') {
                hasAnswer = userAnswer.trim() !== '' && userAnswer !== 'اختر الإجابة';
            }
        }
        
        if (hasAnswer) {
            if (question.type === 'multiple-choice' || question.type === 'dropdown') {
                if (userAnswer === question.correctAnswer) {
                    score = question.points;
                    status = 'correct';
                }
            } else if (question.type === 'dropdown-with-explanation') {
                const choice = typeof userAnswer === 'object' ? userAnswer.choice : userAnswer;
                const explanation = typeof userAnswer === 'object' ? userAnswer.explanation : '';
                
                // نقاط الاختيار - 40% من الدرجة
                if (question.acceptAllChoices || choice !== 'اختر الإجابة') {
                    score += Math.floor(question.points * 0.4);
                }
                
                // نقاط التفسير - 60% من الدرجة
                if (explanation && explanation.trim()) {
                    const words = explanation.trim().split(/\s+/).filter(word => word.length > 0);
                    
                    if (words.length >= question.minWords) {
                        // استخدام choiceKeywords إذا كانت موجودة
                        let keywordsToCheck = [];
                        if (question.choiceKeywords && choice && question.choiceKeywords[choice]) {
                            keywordsToCheck = question.choiceKeywords[choice];
                        } else if (question.keywords) {
                            keywordsToCheck = question.keywords;
                        }
                        
                        if (keywordsToCheck.length > 0) {
                            let matchedKeywords = 0;
                            keywordsToCheck.forEach(keyword => {
                                if (explanation.includes(keyword)) {
                                    matchedKeywords++;
                                }
                            });
                            
                            const keywordPercentage = matchedKeywords / keywordsToCheck.length;
                            
                            if (keywordPercentage >= 0.66) {
                                score += Math.floor(question.points * 0.6);
                                status = 'correct';
                            } else if (keywordPercentage >= 0.33) {
                                score += Math.floor(question.points * 0.4);
                                status = 'partial';
                            } else {
                                score += Math.floor(question.points * 0.2);
                                status = 'partial';
                            }
                        } else {
                            score += Math.floor(question.points * 0.6);
                            status = 'correct';
                        }
                    }
                }
            } else if (question.type === 'open-question') {
                // للأسئلة المفتوحة، نعطي نقاط بناءً على الكلمات المفتاحية
                const words = userAnswer.trim().split(/\s+/).filter(word => word.length > 0);
                
                if (words.length >= question.minWords) {
                    // التحقق من الكلمات المفتاحية
                    if (question.keywords && question.keywords.length > 0) {
                        let matchedKeywords = 0;
                        question.keywords.forEach(keyword => {
                            if (userAnswer.includes(keyword)) {
                                matchedKeywords++;
                            }
                        });
                        
                        const keywordPercentage = matchedKeywords / question.keywords.length;
                        
                        if (keywordPercentage === 1) {
                            score = question.points;
                            status = 'correct';
                        } else if (keywordPercentage >= 0.5) {
                            score = Math.floor(question.points * 0.7);
                            status = 'partial';
                        } else {
                            score = Math.floor(question.points * 0.4);
                            status = 'partial';
                        }
                    } else {
                        // إذا لم تكن هناك كلمات مفتاحية، أعط درجة جزئية
                        score = Math.round(question.points * 0.8);
                        status = 'partial';
                    }
                } else if (words.length >= question.minWords / 2) {
                    score = Math.round(question.points * 0.3);
                    status = 'partial';
                }
            }
        }
        
        earnedPoints += score;
        breakdown.push({
            question: `السؤال ${question.id}`,
            score: score,
            maxScore: question.points,
            status: status
        });
    });
    
    const finalScore = Math.round((earnedPoints / totalPoints) * 100);
    elements.finalScore.textContent = finalScore;
    
    // عرض رسالة تحفيزية
    const motivationMsg = getMotivationMessage(finalScore);
    document.getElementById('motivation-message').textContent = motivationMsg;
    
    // عرض تفاصيل الإجابات
    displayAnswerBreakdown(breakdown);
}

// عرض تفاصيل الإجابات
function displayAnswerBreakdown(breakdown) {
    elements.answerBreakdown.innerHTML = breakdown.map(item => `
        <div class="answer-item">
            <span>${item.question}</span>
            <span>${item.score}/${item.maxScore}</span>
            <span class="answer-status ${item.status}">
                ${item.status === 'correct' ? 'صحيح' :
                  item.status === 'partial' ? 'جزئي' : 'خطأ'}
            </span>
        </div>
    `).join('');
}

// إعادة الاختبار
function restartExam() {
    // إيقاف المؤقت إذا كان يعمل
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // إعادة تعيين جميع المتغيرات
    currentQuestionIndex = 0;
    answers = {};
    timeLeft = 40 * 60;
    
    // مسح الإجابات المحفوظة
    localStorage.removeItem('exam8_answers');
    
    // إعادة تعيين لون المؤقت
    elements.timer.style.color = '#333';
    
    // العودة لشاشة البداية
    showScreen('start');
}

// العودة للصفحة الرئيسية
function goHome() {
    window.location.href = '../platform.html';
}



// مستمعي الأحداث
document.addEventListener('DOMContentLoaded', function() {
    elements.startExamBtn.addEventListener('click', startExam);
    elements.submitExamBtn.addEventListener('click', submitExam);
    elements.prevQuestion.addEventListener('click', previousQuestion);
    elements.nextQuestion.addEventListener('click', nextQuestion);
    elements.cancelSubmit.addEventListener('click', cancelSubmit);
    elements.confirmSubmit.addEventListener('click', confirmSubmit);
    elements.restartExam.addEventListener('click', restartExam);
    elements.homePage.addEventListener('click', goHome);
});

console.log('تم تحميل اختبار اكتشف متعة السير على الأقدام بنجاح');

// إضافة الدالة للنطاق العام
window.saveDropdownExplanation = saveDropdownExplanation;

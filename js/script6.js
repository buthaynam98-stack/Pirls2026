// معالج الأخطاء العام
window.addEventListener('error', function(e) {
    console.error('خطأ في JavaScript:', e.error);
    console.error('في الملف:', e.filename, 'السطر:', e.lineno);
});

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
            title: 'ما الغرض الرئيسي من هذه المقالة؟',
            options: ['لوصف مشروعين مختلفين يمكنك القيام بهما', 'لتعطي معلومات عن مسار النمل', 'لتبين شكل مخلوق صغير', 'لتفسر ماذا تأكل الحيوانات'],
            correctAnswer: 'لوصف مشروعين مختلفين يمكنك القيام بهما',
            points: 8
        },
        {
            id: 2,
            type: 'dropdown',
            title: 'ما هو الشيء الذي يمكنك عمله للاعتناء بالمخلوقات؟',
            options: ['اختر الإجابة', 'ابحث عنهم تحت الصخور', 'اعرف كل شيء عنهم', 'اجمع أكثر ما تستطيع جمعه', 'ضعهم مرة ثانية في المكان الذي وجدتهم فيه'],
            correctAnswer: 'ضعهم مرة ثانية في المكان الذي وجدتهم فيه',
            points: 8
        },
        {
            id: 3,
            type: 'multiple-choice',
            title: 'لماذا تضع التفاح قرب عش النمل؟',
            options: ['لتغلق مسار النمل', 'حتى يصنع النمل مساراً', 'لتشوش النمل', 'حتى يعدو النمل'],
            correctAnswer: 'حتى يصنع النمل مساراً',
            points: 8
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'حينما تجد النملة الغذاء كيف يجد النمل الآخر من العش الغذاء؟',
            options: ['اختر الإجابة', 'يراقبون النملة الأولى ويتبعونها', 'يركضون حتى يجدوا الغذاء', 'يشعرون بالرائحة التي تركتها النملة الأولى', 'يشمون الغذاء على قطعة الورق'],
            correctAnswer: 'يشعرون بالرائحة التي تركتها النملة الأولى',
            points: 10
        },
        {
            id: 5,
            type: 'open-question',
            title: 'لماذا يعدو النمل هنا وهناك بعد أن نثرت التربة؟',
            points: 10,
            minWords: 4,
            modelAnswer: 'يعدو النمل هنا وهناك بعد نثر التربة لأنه يبحث عن الطعام ويحاول إيجاد طريقه إلى مصدر الغذاء.',
            keywords: ['بحث', 'طعام']
        },
        {
            id: 6,
            type: 'multiple-choice',
            title: 'كيف يجد البق غذاءه؟',
            options: ['يشمون في الممر', 'يشعرون بالغذاء من خلال قرني الاستشعار', 'يتبعون مسار الرائحة', 'يشاهدون الغذاء في الظلام'],
            correctAnswer: 'يشعرون بالغذاء من خلال قرني الاستشعار',
            points: 8
        },
        {
            id: 7,
            type: 'open-question',
            title: 'انظر إلى الصورة لتدرس البق. كيف تساعدك هذه الصورة لتعرف ماذا تفعل في التجربة؟',
            points: 10,
            minWords: 15,
            modelAnswer: 'تساعدني الصورة لأتعرف على شكل البق وأجزاء جسمه مثل قرني الاستشعار، وتوضح لي كيف يتحرك ويبحث عن الطعام في التجربة.',
            keywords: ['صورة', 'قرني', 'استشعار']
        },
        {
            id: 8,
            type: 'dropdown',
            title: 'لماذا تحتاج أن تترك البق يمشي في الممر قبل وضع أوراق النبات في الصندوق؟',
            options: ['اختر الإجابة', 'لأرى إن كان بإمكانه أن يتعلم على المتاهة', 'لأرى ماذا تفعل حين لا يوجد غذاء', 'لأرى إذا كان الصندوق مركباً تركيباً صحيحاً', 'لأرى أيها تلف بأي اتجاه'],
            correctAnswer: 'لأرى ماذا تفعل حين لا يوجد غذاء',
            points: 10
        },
        {
            id: 9,
            type: 'open-question',
            title: 'في الخطوة 3 من مشروع البق ماذا تظن سيحدث إذا حركت الأوراق الرطبة إلى الزاوية اليسار في الصندوق؟',
            points: 10,
            minWords: 3,
            modelAnswer: 'سيشعر البق بالغذاء ويجده، وسيتحرك ويتجه نحو الزاوية اليسار في الصندوق حيث توجد الأوراق الرطبة.',
            keywords: ['شعر', 'غذاء']
        },
        {
            id: 10,
            type: 'open-question',
            title: 'ما وجه التشابه بين البق والنمل في طريقة إيجاد الغذاء؟',
            points: 12,
            minWords: 3,
            modelAnswer: 'يجدان غذاءهما باستخدام قرون الاستشعار أو المحسسات ليشعرا بالغذاء ويجداه.',
            keywords: ['محسساته', 'غذاء']
        },
        {
            id: 11,
            type: 'sequence-dropdown',
            title: 'اذكر عدد الخطوات بالترتيب التي عليك أن تتبعها لتضع أنبوبة زجاجية للديدان (أول خطوة محلولة لك):',
            events: [
                'وضع الزجاجة في صندوق الحذاء',
                'عمل ثقوب في أعلى صندوق الحذاء',
                'إدخال الديدان',
                'إضافة البطاطس والبصل',
                'ملء الزجاجة بالتربة والرمل'
            ],
            correctAnswers: {
                'وضع الزجاجة في صندوق الحذاء': '5',
                'عمل ثقوب في أعلى صندوق الحذاء': '1',
                'إدخال الديدان': '4',
                'إضافة البطاطس والبصل': '3',
                'ملء الزجاجة بالتربة والرمل': '2'
            },
            points: 15
        },
        {
            id: 12,
            type: 'open-question',
            title: 'فسر لماذا من المهم وضع طبقات من التربة والرمل في الزجاجة؟',
            points: 12,
            minWords: 5,
            modelAnswer: 'ليكون محتملاً أن ترى تأثير أنفاق الديدان وكيف تخلط الطبقات المختلفة من التربة والرمل.',
            keywords: ['أنفاق', 'ديدان']
        },
        {
            id: 13,
            type: 'open-question',
            title: 'اشرح لماذا وضع البصل والبطاطس على سطح التربة مهم لمشروع أنبوبة الديدان الزجاجية؟',
            points: 12,
            minWords: 4,
            modelAnswer: 'لجعل الديدان تذهب إلى أعلى للحصول على الطعام من البصل والبطاطس.',
            keywords: ['ديدان', 'أعلى']
        },
        {
            id: 14,
            type: 'multiple-choice',
            title: 'كل مشروع به "ماذا يحدث" و "لماذا" في خانتين مختلفتين. ما هو الغرض من هذه الخانات؟',
            options: ['لتشرح خطوات المشروع', 'لتخبرك ما الذي تحتاجه للمشروع', 'لتخبرك ماذا تعمل حين تنتهي', 'لتفسر ما رأيت'],
            correctAnswer: 'لتفسر ما رأيت',
            points: 10
        },
        {
            id: 15,
            type: 'dropdown-with-explanation',
            title: 'أي من الثلاثة مشاريع وجدتها أكثر إثارة؟',
            options: ['اختر الإجابة', 'مشروع النمل', 'مشروع البق', 'مشروع الديدان'],
            explanationPrompt: 'استخدم المعلومات من النص لتفسر إجابتك.',
            points: 15,
            minWords: 5,
            acceptAllChoices: true,
            choiceKeywords: {
                'مشروع النمل': ['غذاء'],
                'مشروع البق': ['غذائها'],
                'مشروع الديدان': ['غذائها','تخلط']
            },
            modelAnswers: {
                'مشروع النمل': 'لأنني أريد أن أرى ما إذا كان النمل سيقوم بمحاولة مع غذاء غير التفاح.',
                'مشروع البق': 'لأنه سيكون متعة في إيجاد غذائها عبر متاهة الصندوق.',
                'مشروع الديدان': 'لأنه سيكون متعة رؤية الديدان وهي تخلط طبقات التربة والرمل معاً للبحث عن غذائها.'
            }
        }
    ]
};

// متغيرات اللعبة
let currentQuestionIndex = 0;
let answers = {};
let timeLeft = 40 * 60; // 40 دقيقة بالثواني
let timerInterval;
let examStartTime;

// عناصر DOM
const screens = {
    start: document.getElementById('start-screen'),
    exam: document.getElementById('exam-screen'),
    confirm: document.getElementById('confirm-screen'),
    result: document.getElementById('result-screen')
};

const elements = {
    startExamBtn: document.getElementById('start-exam-btn'),
    timer: document.getElementById('timer'),
    questionNav: document.getElementById('question-nav'),
    questionNumber: document.getElementById('question-number'),
    questionStatus: document.getElementById('question-status'),
    questionContent: document.getElementById('question-content'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    submitExamBtn: document.getElementById('submit-exam-btn'),
    answeredCount: document.getElementById('answered-count'),
    remainingTime: document.getElementById('remaining-time'),
    cancelSubmit: document.getElementById('cancel-submit'),
    confirmSubmit: document.getElementById('confirm-submit'),
    finalScore: document.getElementById('final-score'),
    answerBreakdown: document.getElementById('answer-breakdown'),
    restartExam: document.getElementById('restart-exam'),
    homePage: document.getElementById('home-page')
};

// مستمعي الأحداث
elements.startExamBtn.addEventListener('click', startExam);
elements.prevBtn.addEventListener('click', () => navigateQuestion(-1));
elements.nextBtn.addEventListener('click', () => navigateQuestion(1));
elements.submitExamBtn.addEventListener('click', showConfirmSubmit);
elements.cancelSubmit.addEventListener('click', () => showScreen('exam'));
elements.confirmSubmit.addEventListener('click', submitExam);
elements.restartExam.addEventListener('click', restartExam);
elements.homePage.addEventListener('click', () => window.location.href = '../platform.html');

// عرض الشاشة
function showScreen(screenName) {
    console.log('الانتقال إلى الشاشة:', screenName);

    if (!screens[screenName]) {
        console.error('الشاشة غير موجودة:', screenName);
        return;
    }

    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.remove('active');
        }
    });

    screens[screenName].classList.add('active');
    console.log('تم الانتقال بنجاح إلى الشاشة:', screenName);
}

// بدء الاختبار
function startExam() {
    console.log('بدء الاختبار...');

    try {
        showScreen('exam');
        examStartTime = new Date();
        createQuestionNavigation();
        showQuestion(0);
        startTimer();
        console.log('تم بدء الاختبار بنجاح');
    } catch (error) {
        console.error('خطأ في بدء الاختبار:', error);
        alert('حدث خطأ في بدء الاختبار. يرجى إعادة تحميل الصفحة.');
    }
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

    // تحديث أزرار التنقل
    updateNavigationButtons();
    updateQuestionNavigation();

    // تحميل الإجابة المحفوظة
    loadSavedAnswer(question.id);

    // التمرير إلى قسم الأسئلة
    document.querySelector('.questions-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// إنشاء HTML للسؤال
function createQuestionHTML(question) {
    let html = `<h3 class="question-title">${question.title}</h3>`;

    switch (question.type) {
        case 'multiple-choice':
            html += '<div class="multiple-choice">';
            question.options.forEach((option, index) => {
                html += `
                    <label class="choice-option">
                        <input type="radio" name="q${question.id}" value="${option}" onchange="saveAnswer(${question.id}, '${option}')">
                        <span>${option}</span>
                    </label>
                `;
            });
            html += '</div>';
            break;

        case 'open-question':
            html += `
                <div class="open-question">
                    <textarea id="q${question.id}" placeholder="اكتب إجابتك هنا..." 
                              oninput="saveAnswer(${question.id}, this.value)"></textarea>
                    ${question.minWords ? `<small>الحد الأدنى: ${question.minWords} كلمة</small>` : ''}
                </div>
            `;
            break;

        case 'dropdown':
            html += `
                <div class="dropdown-question">
                    <select id="q${question.id}" onchange="saveAnswer(${question.id}, this.value)">
            `;
            question.options.forEach(option => {
                html += `<option value="${option}">${option}</option>`;
            });
            html += `
                    </select>
                </div>
            `;
            break;

        case 'dropdown-with-explanation':
            html += `
                <div class="dropdown-question">
                    <select id="q${question.id}" onchange="saveAnswer(${question.id}, this.value)">
            `;
            question.options.forEach(option => {
                html += `<option value="${option}">${option}</option>`;
            });
            html += `
                    </select>
                </div>
                <div class="open-question" style="margin-top: 20px;">
                    <p style="margin-bottom: 10px; font-weight: bold;">${question.explanationPrompt}</p>
                    <textarea id="q${question.id}_explanation" placeholder="اكتب تفسيرك هنا..." 
                              oninput="saveDropdownExplanation(${question.id}, this.value)"></textarea>
                    ${question.minWords ? `<small>الحد الأدنى: ${question.minWords} كلمة</small>` : ''}
                </div>
            `;
            break;

        case 'sequence-dropdown':
            html += '<div class="sequence-dropdown">';
            question.events.forEach((event, index) => {
                html += `
                    <div class="sequence-item">
                        <span class="event-text">${event}</span>
                        <select id="q${question.id}_${index}" onchange="saveSequenceAnswer(${question.id}, ${index}, this.value)">
                            <option value="">اختر الترتيب</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                `;
            });
            html += '</div>';
            break;
    }

    return html;
}

// حفظ الإجابة
function saveAnswer(questionId, answer) {
    answers[questionId] = answer;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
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
    updateAnsweredCount();
}

// حفظ إجابة ترتيب الأحداث
function saveSequenceAnswer(questionId, eventIndex, value) {
    if (!answers[questionId]) answers[questionId] = {};
    answers[questionId][eventIndex] = value;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    updateAnsweredCount();
}

// تحميل الإجابة المحفوظة
function loadSavedAnswer(questionId) {
    const answer = answers[questionId];
    if (!answer) return;

    const question = examData.questions.find(q => q.id === questionId);

    switch (question.type) {
        case 'multiple-choice':
            const radio = document.querySelector(`input[name="q${questionId}"][value="${answer}"]`);
            if (radio) radio.checked = true;
            break;

        case 'open-question':
            const textarea = document.getElementById(`q${questionId}`);
            if (textarea) textarea.value = answer;
            break;

        case 'dropdown':
            const select = document.getElementById(`q${questionId}`);
            if (select) select.value = answer;
            break;

        case 'dropdown-with-explanation':
            if (typeof answer === 'object') {
                if (answer.choice) {
                    const selectDropdown = document.getElementById(`q${questionId}`);
                    if (selectDropdown) selectDropdown.value = answer.choice;
                }
                if (answer.explanation) {
                    const explanationTextarea = document.getElementById(`q${questionId}_explanation`);
                    if (explanationTextarea) explanationTextarea.value = answer.explanation;
                }
            } else {
                const selectDropdown = document.getElementById(`q${questionId}`);
                if (selectDropdown) selectDropdown.value = answer;
            }
            break;

        case 'sequence-dropdown':
            Object.entries(answer).forEach(([eventIndex, value]) => {
                const select = document.getElementById(`q${questionId}_${eventIndex}`);
                if (select) select.value = value;
            });
            break;
    }
}

// تحديث حالة السؤال
function updateQuestionStatus(index) {
    const question = examData.questions[index];
    const answer = answers[question.id];
    const isAnswered = answer && (typeof answer === 'string' ? answer.trim() : Object.keys(answer).length > 0);

    elements.questionStatus.textContent = isAnswered ? 'مجاب' : 'غير مجاب';
    elements.questionStatus.className = `question-status ${isAnswered ? 'answered' : 'unanswered'}`;
}

// تحديث أزرار التنقل في الأسئلة
function updateQuestionNavigation() {
    const navButtons = elements.questionNav.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.classList.remove('current', 'answered');

        if (index === currentQuestionIndex) {
            btn.classList.add('current');
        }

        const question = examData.questions[index];
        const answer = answers[question.id];
        const isAnswered = answer && (typeof answer === 'string' ? answer.trim() : Object.keys(answer).length > 0);

        if (isAnswered) {
            btn.classList.add('answered');
        }
    });
}

// تحديث أزرار التنقل
function updateNavigationButtons() {
    elements.prevBtn.disabled = currentQuestionIndex === 0;
    elements.nextBtn.disabled = currentQuestionIndex === examData.questions.length - 1;
}

// التنقل بين الأسئلة
function navigateQuestion(direction) {
    const newIndex = currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < examData.questions.length) {
        showQuestion(newIndex);
    }
}

// بدء المؤقت
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 300) { // 5 دقائق
            elements.timer.classList.add('warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            autoSubmitExam();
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
    const answeredCount = Object.keys(answers).filter(key => {
        const answer = answers[key];
        return answer && (typeof answer === 'string' ? answer.trim() : Object.keys(answer).length > 0);
    }).length;

    if (elements.answeredCount) {
        elements.answeredCount.textContent = answeredCount;
    }
}

// عرض شاشة تأكيد التسليم
function showConfirmSubmit() {
    updateAnsweredCount();
    elements.remainingTime.textContent = elements.timer.textContent;
    showScreen('confirm');
}

// تسليم الاختبار
function submitExam() {
    clearInterval(timerInterval);
    const results = calculateResults();
    displayResults(results);
    showScreen('result');
}

// تسليم تلقائي عند انتهاء الوقت
function autoSubmitExam() {
    alert('انتهى وقت الاختبار! سيتم تسليم الاختبار تلقائيًا.');
    submitExam();
}

// حساب النتائج
function calculateResults() {
    let totalScore = 0;
    let maxScore = 0;
    const breakdown = [];

    examData.questions.forEach(question => {
        maxScore += question.points;
        const answer = answers[question.id];
        let score = 0;
        let status = 'incorrect';

        if (answer) {
            switch (question.type) {
                case 'multiple-choice':
                case 'dropdown':
                    if (answer === question.correctAnswer) {
                        score = question.points;
                        status = 'correct';
                    }
                    break;

                case 'dropdown-with-explanation':
                    const choice = typeof answer === 'object' ? answer.choice : answer;
                    const explanation = typeof answer === 'object' ? answer.explanation : '';
                    
                    if (question.acceptAllChoices || choice !== 'اختر الإجابة') {
                        score += Math.floor(question.points * 0.3);
                    }
                    
                    if (explanation && explanation.trim()) {
                        const words = explanation.trim().split(/\s+/).filter(word => word.length > 0);
                        
                        if (words.length >= question.minWords) {
                            // استخدام الكلمات المفتاحية حسب الاختيار
                            let keywords = question.keywords;
                            if (question.choiceKeywords && question.choiceKeywords[choice]) {
                                keywords = question.choiceKeywords[choice];
                            }
                            
                            if (keywords && keywords.length > 0) {
                                let matchedKeywords = 0;
                                keywords.forEach(keyword => {
                                    if (explanation.includes(keyword)) {
                                        matchedKeywords++;
                                    }
                                });
                                
                                const keywordPercentage = matchedKeywords / keywords.length;
                                
                                if (keywordPercentage === 1) {
                                    score += Math.floor(question.points * 0.7);
                                    status = 'correct';
                                } else if (keywordPercentage >= 0.5) {
                                    score += Math.floor(question.points * 0.5);
                                    status = 'partial';
                                } else {
                                    score += Math.floor(question.points * 0.3);
                                    status = 'partial';
                                }
                            } else {
                                score += Math.floor(question.points * 0.7);
                                status = 'correct';
                            }
                        }
                    }
                    break;

                case 'sequence-dropdown':
                    let correctSequences = 0;
                    let totalSequences = question.events.length;

                    question.events.forEach((event, index) => {
                        const userAnswer = answer[index];
                        const correctAnswer = question.correctAnswers[event];
                        if (userAnswer === correctAnswer) {
                            correctSequences++;
                        }
                    });

                    if (correctSequences === totalSequences) {
                        score = question.points;
                        status = 'correct';
                    } else if (correctSequences > 0) {
                        score = Math.floor((correctSequences / totalSequences) * question.points);
                        status = 'partial';
                    }
                    break;

                case 'open-question':
                    if (answer.trim()) {
                        const wordCount = answer.trim().split(/\s+/).length;
                        
                        // التحقق من عدد الكلمات
                        if (wordCount >= question.minWords) {
                            // التحقق من الكلمات المفتاحية
                            if (question.keywords && question.keywords.length > 0) {
                                let matchedKeywords = 0;
                                question.keywords.forEach(keyword => {
                                    if (answer.includes(keyword)) {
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
                                score = Math.floor(question.points * 0.8);
                                status = 'partial';
                            }
                        } else if (wordCount >= question.minWords * 0.5) {
                            score = Math.floor(question.points * 0.3);
                            status = 'partial';
                        }
                    }
                    break;
            }
        }

        totalScore += score;
        breakdown.push({
            question: `السؤال ${question.id}`,
            score: score,
            maxScore: question.points,
            status: status
        });
    });

    return { totalScore, maxScore, breakdown };
}

// عرض النتائج
function displayResults(results) {
    const { totalScore, maxScore, breakdown } = results;

    // عرض النتيجة
    const percentage = Math.round((totalScore / maxScore) * 100);
    elements.finalScore.textContent = percentage;
    
    // عرض رسالة تحفيزية
    const motivationMsg = getMotivationMessage(percentage);
    document.getElementById('motivation-message').textContent = motivationMsg;

    // عرض تفاصيل الإجابات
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

// إعادة تشغيل الاختبار
function restartExam() {
    currentQuestionIndex = 0;
    answers = {};
    timeLeft = 40 * 60;
    clearInterval(timerInterval);
    elements.timer.classList.remove('warning');
    showScreen('start');
}

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function () {
    console.log('تم تحميل الصفحة بنجاح');

    // التحقق من وجود العناصر المطلوبة
    console.log('فحص العناصر:');
    console.log('startExamBtn:', elements.startExamBtn);
    console.log('screens:', screens);
    
    if (!elements.startExamBtn) {
        console.error('لم يتم العثور على زر بدء الاختبار');
        alert('خطأ: لم يتم العثور على زر بدء الاختبار');
        return;
    }

    console.log('تم العثور على جميع العناصر المطلوبة');

    // إضافة تأثيرات بصرية للبداية
    const title = document.querySelector('.exam-header h1');
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            title.style.transition = 'all 1s ease';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
    }
});

// إضافة الدالة للنطاق العام
window.saveDropdownExplanation = saveDropdownExplanation;

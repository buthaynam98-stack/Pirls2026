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
            title: 'ما هي الفكرة الرئيسية للفقرة الأولى؟',
            options: ['تبين كيف كان باستطاعة أيمن تسيير القارب', 'تبيّن احتمال حدوث متاعب في المستقبل', 'تبين أن الجو كان يتحسن', 'تبين أن الغطاس كان يعلم بوجود الكنز'],
            correctAnswer: 'تبيّن احتمال حدوث متاعب في المستقبل',
            points: 8
        },
        {
            id: 2,
            type: 'dropdown',
            title: 'كيف بدأت الصداقة بين الغواص راوي القصة وبين بوبو الدرفيل؟',
            options: ['اختر الإجابة', 'انتزع الغواص صنارة صيد من ذيل بوبو', 'ساعد بوبو الغواص في البحث عن الكنز', 'كان الغواص يعطي بوبو الطعام كل يوم', 'حرر بوبو الغواص من شبكة صيد تحت الماء'],
            correctAnswer: 'انتزع الغواص صنارة صيد من ذيل بوبو',
            points: 8
        },
        {
            id: 3,
            type: 'multiple-choice',
            title: 'ما سبب شعور الغطاس (بأول وخزة قلق)؟',
            options: ['كان القارب يبعد حوالي خمسة كيلومترات من الشاطئ', 'كان أيمن يمعن النظر في قوس مقدمة القارب', 'لم يكن هناك أي أثر لبوبو', 'لم يعد هناك ما يكفي من الهواء في خزان الهواء'],
            correctAnswer: 'لم يكن هناك أي أثر لبوبو',
            points: 8
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'ما الذي شاهده الغواص عندما بدأت كمية الهواء تنفذ؟',
            options: ['اختر الإجابة', 'سفينة غارقة', 'عملة ذهبية', 'مدفع صدئ', 'سلسلة ذهبية'],
            correctAnswer: 'سلسلة ذهبية',
            points: 8
        },
        {
            id: 5,
            type: 'multiple-choice',
            title: 'لماذا أراد أيمن أن "نبتعد من هنا"؟',
            options: ['اقتراب عاصفة هوجاء', 'أراد أن يبحث عن بوبو', 'كانت السلسلة ثقيلة', 'كان الهواء يكفي لمدة 45 دقيقة فقط'],
            correctAnswer: 'اقتراب عاصفة هوجاء',
            points: 8
        },
        {
            id: 6,
            type: 'yes-no-with-explanation',
            title: 'هل تعتقد أنه كان على الغواص أن يغوص مرة أخرى؟',
            explanationPrompt: 'اذكر سببين من القصة توضح لماذا تعتقد ذلك.',
            points: 12,
            minWords: 2,
            acceptBothAnswers: true,
            yesKeywords: ['غني', 'سلسلة', 'ثمين'],
            noKeywords: [ 'يموت'],
            modelAnswerYes: 'نعم، لأنه سيصبح غنياً والسلسلة ثمينة وتستحق المخاطرة.',
            modelAnswerNo: 'لا، لأنه قد يموت وهو يحاول إحضار السلسلة والحياة أهم من المال.'
        },
        {
            id: 7,
            type: 'open-question',
            title: 'كان هناك تحذير في القصة من احتمال اختفاء القارب عندما عاد الغواص إلى السطح ثانية. اذكر بطريقتين كيف عرفت هذه المعلومة من القصة.',
            points: 12,
            minWords: 5,
            modelAnswer: 'قد تدفع الأمواج بالقارب بعيداً، وقد لا تصمد الحبال أكثر من خمس دقائق. كانت رياح العاصفة عاتية وكان القارب يشد حبال المرساة بعنف.',
            keywords: ['أمواج', 'حبال']
        },
        {
            id: 8,
            type: 'open-question',
            title: 'ماذا أدرك الغواص عندما نعت السلسلة بأنها "مرساة ذهبية"؟',
            points: 10,
            minWords: 2,
            modelAnswer: 'أدرك أن حياته كانت مهددة وقد تؤدي إلى الهلاك، وكان ذلك خطيراً وقد يتسبب في موته.',
            keywords: ['حياته']
        },
        {
            id: 9,
            type: 'multiple-choice',
            title: 'كيف وصل الغواص إلى الشاطئ في خاتمة القصة؟',
            options: ['سبح إلى الشاطئ', 'سحبه بوبو إلى الشاطئ', 'أخذه أيمن في القارب', 'دفعت به الأمواج إلى الشاطئ'],
            correctAnswer: 'سحبه بوبو إلى الشاطئ',
            points: 8
        },
        {
            id: 10,
            type: 'dropdown',
            title: 'ما أهمية أيمن في القصة؟',
            options: ['اختر الإجابة', 'كان صديقاً لبوبو', 'كان يعرف مكان الكنز', 'كان يحب الغوص', 'نبه بحدوث الخطر'],
            correctAnswer: 'نبه بحدوث الخطر',
            points: 8
        },
        {
            id: 11,
            type: 'open-question',
            title: 'ما الدرسان الهامان اللذان تعلمهما الغواص في هذه القصة؟ استخدم أحداث القصة لتوضيح إجابتك.',
            points: 15,
            minWords: 8,
            modelAnswer: 'الحياة أغلى من المجوهرات، وقد تكون الصداقة سبباً لإنقاذ حياتك.',
            keywords: ['حياة', 'صداقة']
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

        case 'yes-no-with-explanation':
            html += `
                <div class="multiple-choice">
                    <label class="choice-option">
                        <input type="radio" name="q${question.id}_choice" value="نعم" onchange="saveYesNoAnswer(${question.id}, 'نعم')">
                        <span>نعم</span>
                    </label>
                    <label class="choice-option">
                        <input type="radio" name="q${question.id}_choice" value="لا" onchange="saveYesNoAnswer(${question.id}, 'لا')">
                        <span>لا</span>
                    </label>
                </div>
                <div class="open-question" style="margin-top: 20px;">
                    <p style="margin-bottom: 10px; font-weight: bold;">${question.explanationPrompt}</p>
                    <textarea id="q${question.id}_explanation" placeholder="اكتب تفسيرك هنا..." 
                              oninput="saveYesNoExplanation(${question.id}, this.value)"></textarea>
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

// حفظ إجابة نعم/لا
function saveYesNoAnswer(questionId, choice) {
    if (!answers[questionId]) answers[questionId] = {};
    answers[questionId].choice = choice;
    updateQuestionStatus(currentQuestionIndex);
    updateQuestionNavigation();
    updateAnsweredCount();
}

// حفظ تفسير نعم/لا
function saveYesNoExplanation(questionId, explanation) {
    if (!answers[questionId]) answers[questionId] = {};
    answers[questionId].explanation = explanation;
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

        case 'yes-no-with-explanation':
            if (answer.choice) {
                const choiceRadio = document.querySelector(`input[name="q${questionId}_choice"][value="${answer.choice}"]`);
                if (choiceRadio) choiceRadio.checked = true;
            }
            if (answer.explanation) {
                const explanationTextarea = document.getElementById(`q${questionId}_explanation`);
                if (explanationTextarea) explanationTextarea.value = answer.explanation;
            }
            break;

        case 'dropdown':
            const select = document.getElementById(`q${questionId}`);
            if (select) select.value = answer;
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

                case 'yes-no-with-explanation':
                    if (answer.choice && answer.explanation) {
                        const wordCount = answer.explanation.trim().split(/\s+/).length;
                        
                        // إذا كان السؤال يقبل كلا الإجابتين
                        if (question.acceptBothAnswers) {
                            // نقاط الاختيار - 20% (يحصل عليها في كل الأحوال)
                            score += Math.floor(question.points * 0.2);
                            
                            // نقاط التفسير - 80% من الدرجة
                            if (wordCount >= question.minWords) {
                                // اختيار الكلمات المفتاحية حسب الإجابة
                                const keywords = answer.choice === 'نعم' ? question.yesKeywords : question.noKeywords;
                                
                                if (keywords && keywords.length > 0) {
                                    let matchedKeywords = 0;
                                    keywords.forEach(keyword => {
                                        if (answer.explanation.includes(keyword)) {
                                            matchedKeywords++;
                                        }
                                    });
                                    
                                    const keywordPercentage = matchedKeywords / keywords.length;
                                    
                                    if (keywordPercentage >= 0.67) {
                                        score += Math.floor(question.points * 0.8);
                                        status = 'correct';
                                    } else if (keywordPercentage >= 0.33) {
                                        score += Math.floor(question.points * 0.5);
                                        status = 'partial';
                                    } else {
                                        score += Math.floor(question.points * 0.3);
                                        status = 'partial';
                                    }
                                }
                            }
                        } else {
                            // المنطق القديم للأسئلة التي لها إجابة واحدة صحيحة
                            if (answer.choice === question.correctAnswer) {
                                score += Math.floor(question.points * 0.2);
                            }
                            
                            if (wordCount >= question.minWords) {
                                if (question.keywords && question.keywords.length > 0) {
                                    let matchedKeywords = 0;
                                    question.keywords.forEach(keyword => {
                                        if (answer.explanation.includes(keyword)) {
                                            matchedKeywords++;
                                        }
                                    });
                                    
                                    const keywordPercentage = matchedKeywords / question.keywords.length;
                                    
                                    if (keywordPercentage === 1) {
                                        score += Math.floor(question.points * 0.8);
                                        status = 'correct';
                                    } else if (keywordPercentage >= 0.5) {
                                        score += Math.floor(question.points * 0.5);
                                        status = 'partial';
                                    } else {
                                        score += Math.floor(question.points * 0.3);
                                        status = 'partial';
                                    }
                                }
                            }
                        }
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


// إضافة الدوال للنطاق العام
window.saveYesNoAnswer = saveYesNoAnswer;
window.saveYesNoExplanation = saveYesNoExplanation;

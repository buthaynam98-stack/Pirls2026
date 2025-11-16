// معالج الأخطاء العام
window.addEventListener('error', function (e) {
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
            title: 'من الذي يحكي القصة؟',
            options: ['جيرمي', 'الوالد', 'ستانلي', 'توم'],
            correctAnswer: 'توم',
            points: 8
        },
        {
            id: 2,
            type: 'open-question',
            title: 'لماذا اعتقد (توم) في بداية القصة أن (جيرمي) عدوه؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'لأن جيرمي لم يوجه له الدعوة لحضور حفلته، أو بسبب أن جيرمي دعا أفضل أصدقائه ستانلي ولم يدعوه.',
            keywords: ['جيرمي', 'أقام', 'توم']
        },
        {
            id: 3,
            type: 'open-question',
            title: 'اذكر أحد المواد التي اعتقد (توم) أنها ربما تكون واحدة من المواد التي تُصنع منها فطيرة العدو.',
            points: 8,
            minWords: 4,
            modelAnswer: ' ،ديدان الأرض، قطع صخرية.والأشياء مقرفة',
            keywords: ['ديدان', 'أشياء', 'صخرية']
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'لماذا اعتقد (توم) بأن هذا الصيف سيكون أفضل صيف عرفه رغم كل شيء؟',
            options: ['اختر الإجابة', 'لأنه كان يحب اللعب خارج المنزل', 'لأنه كان يشعر بالإثارة من خطة والده', 'لأنه حصل على صديق جديد', 'لأنه رغب في تذوق فطيرة العدو'],
            correctAnswer: 'لأنه كان يشعر بالإثارة من خطة والده',
            points: 8
        },
        {
            id: 5,
            type: 'open-question',
            title: 'كيف كان شعور (توم) عندما شم رائحة فطيرة العدو لأول مرة؟ اشرح لماذا شعر بذلك الشعور.',
            points: 12,
            minWords: 6,
            modelAnswer: 'شعر بالحيرة لأنه كان يعتقد بأن فطيرة العدو يجب أن تصنع من مواد مقرفة، أو لم يفهم مذاق الفطيرة يجب أن يكون سيئاً، أو شعور بالدهشة لأن رائحة الفطيرة كانت طيبة.',
            keywords: ['فطيرة', 'حيرة']
        },
        {
            id: 6,
            type: 'open-question',
            title: 'ما الذي اعتقد (توم) أنه يمكن أن يحدث عندما أكل عدوه فطيرة العدو؟ اكتب شيئًا واحدًا.',
            points: 8,
            minWords: 3,
            modelAnswer: 'سيفقد شعر رأسه، أو ستجعل رائحة أنفاسه ذات رائحة كريهة، أو سيذهب بعيداً، أو سيحدث شيء سيء.',
            keywords: ['يحدث']
        },
        {
            id: 7,
            type: 'open-question',
            title: 'ما الشيئان اللذان طلب والد (توم) من (توم) أن يفعلهما كي تنجح الفطيرة في مهمتها؟',
            points: 12,
            minWords: 6,
            modelAnswer: 'أن يكون لطيفاً مع عدوه ويقضي يوماً كاملاً معه، وأن يدعو جيرمي للعشاء.',
            keywords: ['قضاء', 'لطيفا']
        },
        {
            id: 8,
            type: 'multiple-choice',
            title: 'لماذا ذهب (توم) إلى منزل (جيرمي)؟',
            options: ['ليدعو (جيرمي) للعشاء', 'ليطلب من (جيرمي) أن يترك ستانلي وشأنه', 'ليدعو (جيرمي) للعب معه', 'ليطلب من (جيرمي) أن يكون صديقه'],
            correctAnswer: 'ليدعو (جيرمي) للعب معه',
            points: 8
        },
        {
            id: 9,
            type: 'open-question',
            title: 'ما الذي أدهش (توم) في اليوم الذي قضاه مع (جيرمي)؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'استمتع بالفعل مع توم، جيرمي ليس سيئاً جداً، كان جيرمي لطيفاً، صارا أصدقاء، كان يوماً لطيفاً.',
            keywords: ['لطيف', 'جيرمي', 'أصدقاء']
        },
        {
            id: 10,
            type: 'dropdown',
            title: 'لماذا بدأ (توم) في التفكير أثناء العشاء بأن عليه هو ووالده أن ينسيا كل ما يتعلق بفطيرة العدو؟',
            options: ['اختر الإجابة', 'لم يكن (توم) يرغب في أن يشارك (جيرمي) في الفطيرة', 'لم يكن (توم) يعتقد بأن فطيرة العدو ستنجح في مهمتها', 'بدأ (توم) يحب (جيرمي)', 'كان (توم) يرغب في أن تظل فطيرة العدو سرًا'],
            correctAnswer: 'بدأ (توم) يحب (جيرمي)',
            points: 8
        },
        {
            id: 11,
            type: 'multiple-choice',
            title: 'كيف كان شعور (توم) عندما قدم والده قطعة من فطيرة العدو إلى (جيرمي)؟',
            options: ['مرعوبًا', 'راضيًا', 'مندهشًا', 'مرتبكًا'],
            correctAnswer: 'مرعوبًا',
            points: 8
        },
        {
            id: 12,
            type: 'dropdown',
            title: 'ما الشيء الذي يتعلق بفطيرة العدو واحتفظ به والد (توم) عنه سرًا؟',
            options: ['اختر الإجابة', 'أن الفطيرة كانت فطيرة عادية', 'أن طعمها كان كريهًا', 'أنها كانت طعامه المفضل', 'أنها كانت فطيرة مسمومة'],
            correctAnswer: 'أن الفطيرة كانت فطيرة عادية',
            points: 8
        },
        {
            id: 13,
            type: 'multiple-choice',
            title: 'ما الذي توحي به جملة "وبعد تناول الفطيرة، دعاني (جيرمي) للحضور إلى منزله في صباح اليوم التالي" عن الولدين؟',
            options: ['أنهما لا يزالان عدوين', 'أنهما لا يحبان اللعب في منزل (توم)', 'أنهما يرغبان في أكل المزيد من فطيرة العدو', 'أنهما ربما يكونان صديقين في المستقبل'],
            correctAnswer: 'أنهما ربما يكونان صديقين في المستقبل',
            points: 8
        },
        {
            id: 14,
            type: 'open-question',
            title: 'استخدم ما قرأته في القصة لشرح السبب الحقيقي الذي جعل والد (توم) يصنع فطيرة العدو.',
            points: 15,
            minWords: 5,
            modelAnswer: 'لجعلهما يكونا صديقين وليس عدوين ويلعبان معاً.',
            keywords: ['أصدقاء', 'يلعبان']
        },
        {
            id: 15,
            type: 'open-question',
            title: 'أي نوع من الناس كان والد (توم)؟ اذكر مثالًا لما فعله في القصة يوضح ذلك.',
            points: 12,
            minWords: 6,
            modelAnswer: 'كان ذكياً لأنه ساعد ولده توم لتكوين صداقات مع الآخرين.',
            keywords: ['ذكي', 'ساعد']
        },
        {
            id: 16,
            type: 'open-question',
            title: 'ما الدرس الذي تعلمته من هذه القصة؟',
            points: 15,
            minWords: 6,
            modelAnswer: 'لا تحكم على الناس قبل أن تتعرف عليهم، يمكن تكوين صداقات مع الآخرين إذا أعطيت نفسك فرصة لذلك، عدوك يمكن أن يتحول إلى صديق لك، حاول أن تحب أعدائك فربما يتحولون إلى أصدقاء لك.',
            keywords: ['صديق', 'عدو']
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

                case 'open-question':
                    if (answer.trim()) {
                        const wordCount = answer.trim().split(/\s+/).length;
                        let keywordScore = 0;

                        // تقييم بناءً على الكلمات المفتاحية
                        if (question.keywords && question.keywords.length > 0) {
                            const answerLower = answer.toLowerCase();
                            const matchedKeywords = question.keywords.filter(keyword =>
                                answerLower.includes(keyword.toLowerCase())
                            ).length;
                            keywordScore = (matchedKeywords / question.keywords.length);
                        }

                        // تقييم بناءً على عدد الكلمات والكلمات المفتاحية
                        if (wordCount >= question.minWords) {
                            if (keywordScore >= 0.6) {
                                score = question.points; // نقاط كاملة
                                status = 'correct';
                            } else if (keywordScore >= 0.4) {
                                score = Math.floor(question.points * 0.8); // نقاط جيدة
                                status = 'partial';
                            } else if (keywordScore >= 0.2) {
                                score = Math.floor(question.points * 0.6); // نقاط متوسطة
                                status = 'partial';
                            } else {
                                score = Math.floor(question.points * 0.4); // نقاط أساسية للمحاولة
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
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
            type: 'sequence-dropdown',
            title: 'قم بترقيم الجمل أدناه حسب ترتيب حدوثها في القصة (اختر الرقم المناسب لكل حدث):',
            events: [
                'جعلت الأمطار قطعة الصلصال الصغيرة لينة وطرية',
                'حاول الولد تشكيل وعاء فخاري من قطعة الصلصال',
                'صنعت بنت كوباً من قطعة الصلصال الصغيرة',
                'جفت قطعة الصلصال الصغيرة',
                'كانت قطعة الصلصال الصغيرة توجد داخل الصندوق الخشبي'
            ],
            correctAnswers: {
                'جعلت الأمطار قطعة الصلصال الصغيرة لينة وطرية': '4',
                'حاول الولد تشكيل وعاء فخاري من قطعة الصلصال': '2',
                'صنعت بنت كوباً من قطعة الصلصال الصغيرة': '5',
                'جفت قطعة الصلصال الصغيرة': '3',
                'كانت قطعة الصلصال الصغيرة توجد داخل الصندوق الخشبي': '1'
            },
            points: 15
        },
        {
            id: 2,
            type: 'open-question',
            title: 'لماذا ظلت قطعة الصلصال داخل الصندوق كل هذه الفترة الطويلة؟',
            points: 10,
            minWords: 5,
            modelAnswer: 'لأنها كانت في قاع الصندوق ولم يصل إليها أحد.',
            keywords: ['صندوق', 'قاع']
        },
        {
            id: 3,
            type: 'open-question',
            title: 'ما الذي كانت ترجوه قطعة الصلصال الصغيرة في بداية القصة؟',
            points: 8,
            minWords: 5,
            modelAnswer: 'كانت ترجو أن يتم استخدامها وتشكيلها لشيء مفيد.',
            keywords: ['استخدام', 'تشكيل']
        },
        {
            id: 4,
            type: 'dropdown',
            title: 'لماذا تم أخذ الصلصال في نهاية الأمر من الصندوق؟',
            options: ['اختر الإجابة', 'تم استخدام جميع قطع الصلصال الأخرى', 'كانت توجد فوق قطع الصلصال الأخرى', 'اختار الولد تلك القطعة بالذات لأنّه أحبّها بصفة خاصة', 'طلب المعلم إلى الولد أن يأخذ تلك القطعة'],
            correctAnswer: 'تم استخدام جميع قطع الصلصال الأخرى',
            points: 8
        },
        {
            id: 5,
            type: 'multiple-choice',
            title: 'ما الشيء الذي فعله الولد واتصف بعدم المبالاة والإهمال؟',
            options: ['ترك قطعة الصلصال على العجلة الدوّارة', 'جعل العجلة الدوارة تدور بسرعة كبيرة', 'وضع قطعة الصلصال بالقرب من النافذة', 'قام بعجن قطعة الصلصال وتكويرها'],
            correctAnswer: 'وضع قطعة الصلصال بالقرب من النافذة',
            points: 8
        },
        {
            id: 6,
            type: 'open-question',
            title: 'ترك الولد قطعة الصلصال في خطر. ما ذلك الخطر؟',
            points: 8,
            minWords: 5,
            modelAnswer: 'الخطر هو أن تجف قطعة الصلصال بسبب الشمس والهواء.',
            keywords: ['جف']
        },
        {
            id: 7,
            type: 'dropdown',
            title: 'ما الذي شعرت به قطعة الصلصال بعد أن غادر الولد الورشة مباشرةً؟',
            options: ['اختر الإجابة', 'شعرت بالرضا', 'شعرت بالخوف', 'شعرت بالغضب', 'شعرت بالفخر'],
            correctAnswer: 'شعرت بالخوف',
            points: 8
        },
        {
            id: 8,
            type: 'open-question',
            title: 'ما الشيء الرائع الذي حدث بعد أن ظلت قطعة الصلصال بالقرب من النافذة لفترة طويلة؟ لماذا كان ذلك رائعاً بالنسبة لقطعة الصلصال؟',
            points: 12,
            minWords: 8,
            modelAnswer: 'الشيء الرائع الذي حدث هو هطول الأمطار وذلك لأنها جعلت قطعة الصلصال رطبة لينة.',
            keywords: ['أمطار', 'رطبة']
        },
        {
            id: 9,
            type: 'multiple-choice',
            title: 'أي كلمات في القصة توضح أنّ البنت الصغيرة كانت تعرف ما تود فعله؟',
            options: ['كانت أصابع البنت تولّد في قطعة الصلصال إحساساً رائعاً', 'رأت البنت الصغيرة قطعة الصلصال', 'وظلت البنت ممسكة بالكوب الجديد برقة ولطف', 'وتحركت أصابعها لتصنع شيئاً محدداً'],
            correctAnswer: 'وتحركت أصابعها لتصنع شيئاً محدداً',
            points: 8
        },
        {
            id: 10,
            type: 'open-question',
            title: 'صف المشاعر المختلفة التي شعرت بها قطعة الصلصال في بداية ونهاية القصة. اشرح لماذا تغيرت هذه المشاعر.',
            points: 15,
            minWords: 10,
            modelAnswer: 'في البداية كانت حزينة ويائسة لأنها مهملة في الصندوق، وفي النهاية أصبحت سعيدة لأن البنت صنعت منها كوباً جميلاً.',
            keywords: ['حزينة', 'سعيدة']
        },
        {
            id: 11,
            type: 'open-question',
            title: 'تعتبر البنت الصغيرة شخص مهم في هذه القصة. اشرح أهميتها بالنسبة لما حدث في القصة.',
            points: 12,
            minWords: 6,
            modelAnswer: 'البنت مهمة لأنها صنعت من قطعة الصلصال كوباً جميلاً وأعطتها هدفاً وسعادة.',
            keywords: [ 'كوب']
        },
        {
            id: 12,
            type: 'dropdown',
            title: 'يُشير مؤلف القصة إلى قطعة الصلصال وكأنها شخص. ما الذي يرجوه منك أن تتخيله؟',
            options: ['اختر الإجابة', 'ما يحدث أثناء هطول المطر', 'ما يُمكن أن تشعر به قطعة الصلصال', 'ما يحدث عند العمل بالصلصال', 'الكيفية التي نشعر بها عند عمل شيء ما'],
            correctAnswer: 'ما يُمكن أن تشعر به قطعة الصلصال',
            points: 10
        },
        {
            id: 13,
            type: 'multiple-choice',
            title: 'ما مغزى هذه القصة؟',
            options: ['يمكن عجن وتشكيل الناس بسهولة مثلما يتم عجن وتشكيل الصلصال', 'يوجد قدر كبير من عدم السعادة في العالم', 'كل شيء يمكن أن يكون أسعد شيء عندما يكون هنالك غرض وهدف محدد', 'صناعة الفخار أفضل طريقة لعمل الخير في العالم'],
            correctAnswer: 'كل شيء يمكن أن يكون أسعد شيء عندما يكون هنالك غرض وهدف محدد',
            points: 12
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
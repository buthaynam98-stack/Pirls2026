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
            title: 'ما هي أول إشارة تبين حدوث شيء غير عادي؟',
            options: ['تحرك كومة الصحف والمجلات', 'رؤية أمينة لغلاف المجلة', 'باب غرفتها كان مكسوراً', 'سماعها لصوت كالهسيس'],
            correctAnswer: 'سماعها لصوت كالهسيس',
            points: 8
        },
        {
            id: 2,
            type: 'dropdown',
            title: 'من أين جاء التمساح؟',
            options: ['اختر الإجابة', 'الحمام', 'غلاف المجلة', 'تحت السرير', 'النهر القريب'],
            correctAnswer: 'غلاف المجلة',
            points: 8
        },
        {
            id: 3,
            type: 'multiple-choice',
            title: 'أي الكلمات تبين أن أمينة كانت خائفة؟',
            options: ['تجمدت أمينة في مكانها', 'لم تصدق عينيها', 'تنفست الصعداء', 'صوت منخفض كالهسيس'],
            correctAnswer: 'تجمدت أمينة في مكانها',
            points: 8
        },
        {
            id: 4,
            type: 'multiple-choice',
            title: 'لماذا فكرت أمينة أن التمساح سوف يهجم؟',
            options: ['أظهر صف أسنانه الطويلة', 'أصدر صوتا كالهسيس', 'بدأ يشخر وينخر', 'حرك ذيله إلى الأمام والخلف'],
            correctAnswer: 'حرك ذيله إلى الأمام والخلف',
            points: 8
        },
        {
            id: 5,
            type: 'sequence-dropdown',
            title: 'رتب هذه الأحداث حسب ترتيب حدوثها في القصة (اختر الرقم المناسب لكل حدث):',
            events: [
                'رأت أمينة التمساح',
                'أكل التمساح طيرين من البجع',
                'حاولت أمينة أن تشرح لوالديها سبب كسر الباب',
                'بدأت أمينة مشيها إلى الحمام',
                'ركضت أمينة إلى غرفتها وأغلقت الباب'
            ],
            correctAnswers: {
                'رأت أمينة التمساح': '2',
                'أكل التمساح طيرين من البجع': '4',
                'حاولت أمينة أن تشرح لوالديها سبب كسر الباب': '5',
                'بدأت أمينة مشيها إلى الحمام': '1',
                'ركضت أمينة إلى غرفتها وأغلقت الباب': '3'
            },
            points: 15
        },
        {
            id: 6,
            type: 'open-question',
            title: 'لماذا نادت أمينة طيور البجع؟',
            points: 10,
            minWords: 2,
            modelAnswer: 'لتغذية التمساح، أو لأن طيور البجع كانت غذاءً للتمساح.',
            keywords: ['التمساح']
        },
        {
            id: 7,
            type: 'multiple-choice',
            title: 'كيف كُسر باب غرفة النوم؟',
            options: ['ضرب التمساح الباب بذيله فاخترقه', 'ضربته المزهرية الكبيرة', 'المنقار الحاد لطائر البجع اصطدم به', 'اصطدم به السرير'],
            correctAnswer: 'ضرب التمساح الباب بذيله فاخترقه',
            points: 8
        },
        {
            id: 8,
            type: 'open-question',
            title: 'كيف ساعدت المجلة أمينة؟ اكتب طريقتين.',
            points: 12,
            minWords: 5,
            modelAnswer: 'ساعدتها لإخراج الحيوانات من بيتها، تغذية التمساح.',
            keywords: ['تمساح', 'حيوانات']
        },
        {
            id: 9,
            type: 'dropdown',
            title: 'كيف كان شعور أمينة تجاه طيور البجع في نهاية القصة؟',
            options: ['اختر الإجابة', 'شعور بالذنب', 'اهتمام', 'شعور بالامتنان', 'انزعاج'],
            correctAnswer: 'شعور بالامتنان',
            points: 8
        },
        {
            id: 10,
            type: 'open-question',
            title: 'اذكر شيئاً واحداً كان من الصعب على أمينة أن تفسره لوالديها.',
            points: 8,
            minWords: 3,
            modelAnswer: 'بقعة البلل الكبيرة على الأرض، قبعة والدتها المفقودة، المزهرية المكسورة، زهور دوار الشمس المنتشرة. (يكتفي الطالب بذكر إحدى هذه الإجابات)',
            keywords: ['أمينة']
        },
        {
            id: 11,
            type: 'open-question',
            title: 'صف نوع شخصية أمينة، وأعط مثالين عما قامت به لتبين وصفك.',
            points: 15,
            minWords: 8,
            modelAnswer: 'أمينة شخصية شجاعة وذكية. المثال الأول: واجهت التمساح بشجاعة ولم تستسلم للخوف. المثال الثاني: فكرت بذكاء في استدعاء طيور البجع لمساعدتها في حل المشكلة.',
            keywords: ['شجاع', 'ذكي', 'تمساح']
        },
        {
            id: 12,
            type: 'open-question',
            title: 'لم يذكر مؤلف القصة ما إذا كانت هذه مغامرة لأمينة أو حلم. اكتب فقرة قصيرة تدل على أنه قد يكون حلماً، وفقرة أخرى تدل على أنه قد لا يكون حلماً.',
            points: 20,
            minWords: 20,
            modelAnswer: 'كان حلماً لأنه كان ليلاً وكانت نصف مستيقظة، لا توجد حيوانات متوحشة في البيت، المجلات لا يمكن أن تكون حية. لا يكون حلماً: قبعة والدتها المفقودة في الصباح التالي، الباب مكسور، المزهرية مكسورة، دوار الشمس منثور على الأرض.',
            keywords: ['حلم', 'باب']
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

        case 'table-fill':
            html += '<div class="table-question">';
            html += '<table class="fill-table">';
            html += '<thead><tr>';
            question.table.headers.forEach(header => {
                html += `<th>${header}</th>`;
            });
            html += '</tr></thead><tbody>';

            question.table.rows.forEach((row, rowIndex) => {
                html += '<tr>';
                row.forEach((cell, colIndex) => {
                    if (cell === '') {
                        html += `<td><input type="text" id="q${question.id}_${rowIndex}_${colIndex}" 
                                           oninput="saveTableAnswer(${question.id}, ${rowIndex}, ${colIndex}, this.value)"></td>`;
                    } else {
                        html += `<td>${cell}</td>`;
                    }
                });
                html += '</tr>';
            });
            html += '</tbody></table></div>';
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

// حفظ إجابة الجدول
function saveTableAnswer(questionId, row, col, value) {
    if (!answers[questionId]) answers[questionId] = {};
    answers[questionId][`${row}-${col}`] = value;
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

        case 'table-fill':
            Object.entries(answer).forEach(([key, value]) => {
                const input = document.getElementById(`q${questionId}_${key}`);
                if (input) input.value = value;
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
    updateTimerDisplay();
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
    const answeredCount = examData.questions.filter(q => {
        const answer = answers[q.id];
        return answer && (typeof answer === 'string' ? answer.trim() : Object.keys(answer).length > 0);
    }).length;

    if (elements.answeredCount) {
        elements.answeredCount.textContent = answeredCount;
    }
}

// عرض تأكيد التسليم
function showConfirmSubmit() {
    updateAnsweredCount();
    elements.remainingTime.textContent = elements.timer.textContent;
    showScreen('confirm');
}

// تسليم الاختبار
function submitExam() {
    clearInterval(timerInterval);
    calculateResults();
    showScreen('result');
}

// تسليم تلقائي عند انتهاء الوقت
function autoSubmitExam() {
    alert('انتهى وقت الاختبار! سيتم تسليم الاختبار تلقائياً.');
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

                case 'table-fill':
                    let correctCells = 0;
                    let totalCells = Object.keys(question.correctAnswers).length;

                    Object.entries(question.correctAnswers).forEach(([key, correctValue]) => {
                        const userAnswer = answer[key];
                        if (userAnswer && userAnswer.toLowerCase().includes(correctValue.toLowerCase())) {
                            correctCells++;
                        }
                    });

                    if (correctCells === totalCells) {
                        score = question.points;
                        status = 'correct';
                    } else if (correctCells > 0) {
                        score = Math.floor((correctCells / totalCells) * question.points);
                        status = 'partial';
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
    if (!elements.startExamBtn) {
        console.error('لم يتم العثور على زر بدء الاختبار');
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

// إضافة معالج أخطاء عام
window.addEventListener('error', function (e) {
    console.error('خطأ في JavaScript:', e.error);
});

// إضافة الدوال للنطاق العام للاستخدام في HTML
window.saveAnswer = saveAnswer;
window.saveTableAnswer = saveTableAnswer;
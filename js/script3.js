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
            title: 'ما الأحفورة؟',
            options: ['سَطْحُ الصُّخور وَالمُنْحَدَراتِ الصَّخْرِيَّة', 'عِظامُ عِمْلاق', 'بقايا كَائِنَاتٍ حَيَّةٍ قَدِيمَةٍ جِدًّا', 'أسنانُ الأفيال'],
            correctAnswer: 'بقايا كَائِنَاتٍ حَيَّةٍ قَدِيمَةٍ جِدًّا',
            points: 8
        },
        {
            id: 2,
            type: 'open-question',
            title: 'حَسَبَ مَا هُوَ مَذْكُورٌ فِي المَقالِ، لِماذا كَانَ بَعْضُ النَّاسِ يَعْتَقِدُونَ بِوُجودِ كائنات عملاقة؟',
            points: 10,
            minWords: 10,
            modelAnswer: 'كان بعض الناس يعتقدون بوجود كائنات عملاقة لأنهم عثروا على عظام ضخمة وأسنان كبيرة جداً في الصخور والمنحدرات الصخرية.',
            keywords: ['عظام', 'ضخمة']
        },
        {
            id: 3,
            type: 'dropdown',
            title: 'أَيْنَ عَثَرَ (برنارد باليسي) على الأحافير؟',
            options: ['اختر الإجابة', 'على المُنْحَدَراتِ الصَّخْرِيَّةِ', 'في الصَّلْصَالِ', 'بِالقُرْبِ مِنَ النَّهْرِ', 'على الطريق'],
            correctAnswer: 'في الصَّلْصَالِ',
            points: 8
        },
        {
            id: 4,
            type: 'open-question',
            title: 'ما الفِكْرَةُ الجَديدَةُ الَّتِي أَشارَ إِلَيْها (برنارد باليسي)؟',
            points: 12,
            minWords: 20,
            modelAnswer: 'الفكرة الجديدة التي أشار إليها برنارد باليسي هي أن الأحافير تخص حيوانات لم تعد تعيش على الأرض أو انقرضت تماماً.',
            keywords: ['أحافير', 'حيوانات', 'انقرضت']
        },
        {
            id: 5,
            type: 'multiple-choice',
            title: 'لماذا تُمَّ وَضْعُ (برنارد باليسي) في السِّجْنِ؟',
            options: ['لأَنَّ النَّاسَ لَمْ يَكونوا يَتَقَبَّلُونَ الْأَفْكَارَ الجَديدَةَ', 'لأَنَّهُ أَخَذَ أفكارَهُ مِنْ (جيديون مانتل)', 'لأنه وَضَعَ أحافِيرَ صَغيرةً في الأواني الفَخَّارِيَّةِ الَّتِي صَنَعَها', 'لأَنَّ دِرَاسَةَ الأَحافيرِ كَانَتْ مَمْنوعَةً فِي فَرَنْسا'],
            correctAnswer: 'لأَنَّ النَّاسَ لَمْ يَكونوا يَتَقَبَّلُونَ الْأَفْكَارَ الجَديدَةَ',
            points: 8
        },
        {
            id: 6,
            type: 'multiple-choice',
            title: 'مَنِ الَّذِي عَثَرَ عَلَى السِّنِّ الْأُحْفُورَةِ فِي إِنْجِلْترا؟',
            options: ['برنارد باليسي', 'ماري آن مانتل', 'ريتشارد أوين', 'جيديون مانتل'],
            correctAnswer: 'ماري آن مانتل',
            points: 8
        },
        {
            id: 7,
            type: 'multiple-choice',
            title: 'ما الَّذِي كَانَ يَعْرِفُهُ (جيديون مانتل) عَنِ الزَّواحِفِ، وَالَّذِي جَعَلَ مِنَ السِّنِّ الْأُحْفُورَةِ أَمْرًا مُحَيَّرًا؟',
            options: ['أنَّ الزَّواحِفَ لا أسْنانَ لَها', 'أَنَّهُ تَمَّ العُثورُ عَلى الزَّواحِفِ تَحْتَ الصُّخور', 'أَنَّ الزَّواحِفَ عَاشَتْ مُنْذُ زَمَنٍ بَعِيد', 'أَنَّ الزَّواحِفَ تَبْتَلِعُ الطَّعام'],
            correctAnswer: 'أَنَّ الزَّواحِفَ تَبْتَلِعُ الطَّعام',
            points: 10
        },
        {
            id: 8,
            type: 'table-fill',
            title: 'اعتقد (جيديون مانتل) أنَّ السِّنَّ رُبَّما كانَتْ تَنتمى إلى أَنواع مُخْتَلِفَةٍ مِنَ الْحَيَوَانَاتِ. أَكْمِلُ الجَدْوَلَ التَّالِيَ:',
            table: {
                headers: ['نوْعُ الحَيَوان', 'الأسبابُ الَّتى جَعَلَتْ (جيديون مانتل) يَعْتَقِدُ ذلك'],
                rows: [
                    ['آكِلُ نَباتاتٍ', 'السِّنَّ مُسَطَّحَةٌ وَبِها نُتوءاتٌ'],
                    ['كائِنٌ عِمْلاق', ''],
                    ['حَيَوانٌ زاحِفٌ', '']
                ]
            },
            correctAnswers: {
                '1-1': 'حجم السن كبير مثل سن الفيل',
                '2-1': 'وجدت في صخور تحتوي على أحافير الزواحف'
            },
            points: 15
        },
        {
            id: 9,
            type: 'dropdown',
            title: 'لماذا أخَذَ (جيديون مانتل) السِّنَّ إِلى مُتْحَفٍ؟',
            options: ['اختر الإجابة', 'لِيَسْأَلَ فيما إذا كانَتِ الأُحْفُورَةُ تَخُصُّ المُتحَفَ', 'لِيُثْبِتَ لِلنَّاسِ أَنَّهُ خَبِيرُ أَحافير', 'لِيَسْمَعَ ما يَقولُهُ العُلَماءُ عن فِكْرَتِهِ', 'لِيُقارِنَ السِّنَّ بِأَسْنانِ أُخْرِى فِي المُتْحَفِ'],
            correctAnswer: 'لِيَسْمَعَ ما يَقولُهُ العُلَماءُ عن فِكْرَتِهِ',
            points: 8
        },
        {
            id: 10,
            type: 'open-question',
            title: 'عَرَضَ الْعَالِمُ على "جيديون مانتل" سِنَّ إغْوانَةَ. لِماذا كَانَتْ رُؤْيَةُ سِنِّ الإغْوانَةِ أَمْرًا مُهِمًّا بِالنِّسْبَةِ إلى (جيديون مانتل)؟',
            points: 12,
            minWords: 20,
            modelAnswer: 'كانت رؤية سن الإغوانة مهمة لأنها كانت تشبه السن الأحفورة التي عثر عليها، مما أثبت أن السن تنتمي إلى زاحف عملاق آكل نباتات عاش منذ زمن بعيد.',
            keywords: ['تشبه', 'زاحف', 'عملاق']
        },
        {
            id: 11,
            type: 'multiple-choice',
            title: 'ما الَّذِي اسْتَخْدَمَهُ (جيديون مانتل) عِنْدَما حاوَلَ أَنْ يَتَخَيَّلَ شَكْلَ الإِغْواندونِ؟',
            options: ['العِظامَ الَّتِي قَامَ بِجَمْعِها', 'أَفْكَارَ العُلَمَاءِ الْآخَرِينَ', 'صُوَرًا في كُتُبِ', 'أَسْنانًا مِنْ زَواحِفَ أُخْرى'],
            correctAnswer: 'العِظامَ الَّتِي قَامَ بِجَمْعِها',
            points: 8
        },
        {
            id: 12,
            type: 'open-question',
            title: 'انْظُرْ إلى صورتي الإغواندون. ما الَّذي تَفْهَمُهُ مِنْ هَاتَيْنِ الصُّورَتَيْنِ؟',
            points: 10,
            minWords: 15,
            modelAnswer: 'أفهم من الصورتين أنهما توضحان أفكار أشخاص مختلفين حول شكل الإغواندون، أو أن تصور العلماء تغير مع الوقت.',
            keywords: ['صورتين', 'أفكار', 'مختلفين']
        },
        {
            id: 13,
            type: 'table-fill',
            title: 'أَثْبَتَتِ الاكْتِشافات الأخيرَةُ أَنَّ (جيديون مانتل) كَانَ مُخْطِئًا حَوْلَ شَكْلِ الإِغْوَاندونِ. امْلأُ الأَماكِنَ الخَالِيَةَ:',
            table: {
                headers: ['شَكْلُ الإغواندون كَما تَخَيَّلَهُ (جيديون مانتل)', 'شَكْلُ الْإِغْواندونِ كَمَا يَتَخَيَّلُهُ العُلَمَاءُ حَدِيثًا'],
                rows: [
                    ['كان الإغواندونُ يَمْشِي عَلَى أَرْبَعِ أَرْجُلٍ', ''],
                    ['كان للإغواندونِ قَرْنٌ عَلَى أَنْفِهِ', 'كان للإغواندونِ طَرَفٌ زائدٌ عَلَى إبهامه'],
                    ['بَلَغَ طولُ الإغواندون ثلاثين مترًا ونصف', '']
                ]
            },
            correctAnswers: {
                '0-1': 'كان يسير على أرجله الخلفية لبعض الوقت',
                '2-1': 'بلغ طوله حوالي تسعة أمتار'
            },
            points: 15
        },
        {
            id: 14,
            type: 'dropdown',
            title: 'ما الأشياء التي تم العثور عليها، وأثْبَتَتْ أن (جيديون) كانَ مُخْطِئًا حَولَ شَكْلِ الإغواندون؟',
            options: ['اختر الإجابة', 'مَزيدٌ مِنْ أحافير الأسنان', 'رُسوماتٌ عِلْميَّة', 'حَيَوَانَاتُ إِغْواندونِ حَيَّةٌ', 'هَيَاكِلُ عَظْمِيَّةٌ مُكْتَمِلَةٌ'],
            correctAnswer: 'هَيَاكِلُ عَظْمِيَّةٌ مُكْتَمِلَةٌ',
            points: 8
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

// إضافة معالج أخطاء عام
window.addEventListener('error', function (e) {
    console.error('خطأ في JavaScript:', e.error);
});

// إضافة الدوال للنطاق العام للاستخدام في HTML
window.saveAnswer = saveAnswer;
window.saveTableAnswer = saveTableAnswer;
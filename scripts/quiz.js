/**
 * 3D Element Explorer - Interactive Chemistry Quiz & Flashcards
 * Gamified educational mode to reinforce periodic trends, symbols, and atomic structure
 */

class ChemistryQuiz {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectElement: null
        }, options);

        this.elements = this.options.elements || [];
        this.score = 0;
        this.totalAnswered = 0;
        this.streak = 0;
        this.currentQuestion = null;
        this.questionType = 'mystery'; // 'mystery', 'symbol', 'shells'

        this.init();
    }

    init() {
        if (!this.container) return;
        this.generateQuestion();
    }

    setElements(elements) {
        this.elements = elements;
        this.generateQuestion();
    }

    generateQuestion() {
        if (!this.elements || this.elements.length < 10) return;

        const types = ['mystery', 'symbol', 'shells'];
        this.questionType = types[Math.floor(Math.random() * types.length)];

        // Pick target element
        const target = this.elements[Math.floor(Math.random() * Math.min(103, this.elements.length))];

        // Pick 3 plausible distractors from similar category/period
        const distractors = this.elements.filter(e => e.number !== target.number);
        const options = [target];

        while (options.length < 4 && distractors.length > 0) {
            const idx = Math.floor(Math.random() * distractors.length);
            const candidate = distractors.splice(idx, 1)[0];
            options.push(candidate);
        }

        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        let questionText = '';
        let hint = '';

        if (this.questionType === 'mystery') {
            questionText = `Which element has atomic number ${target.number} and belongs to the ${target.category} family in Period ${target.period}?`;
            hint = `Electron configuration: ${target.electronConfigurationSemantic || target.electronConfiguration}`;
        } else if (this.questionType === 'symbol') {
            questionText = `What is the chemical name for the element with symbol "${target.symbol}"?`;
            hint = `Has an atomic mass of ${typeof target.atomicMass === 'number' ? target.atomicMass.toFixed(2) : target.atomicMass} u.`;
        } else {
            const shellDist = (target.shells || []).join(', ');
            questionText = `Which element has ${target.protons} protons and electron shell distribution [${shellDist}]?`;
            hint = `Standard physical state: ${target.stateAtSTP || 'Solid'}`;
        }

        this.currentQuestion = {
            target: target,
            questionText: questionText,
            hint: hint,
            options: options,
            answered: false
        };

        this.render();
    }

    render() {
        if (!this.currentQuestion) return;
        const q = this.currentQuestion;

        let html = `
            <div class="quiz-wrapper">
                <div class="quiz-header-card">
                    <div class="quiz-title-wrap">
                        <h2 class="quiz-title">Interactive Chemistry Challenge</h2>
                        <p class="quiz-subtitle">Test your knowledge of all 118 chemical elements, atomic numbers, and configurations</p>
                    </div>

                    <div class="quiz-stats-cluster">
                        <div class="stat-pill"><span class="sp-k">Score:</span><span class="sp-v">${this.score} / ${this.totalAnswered}</span></div>
                        <div class="stat-pill"><span class="sp-k">Streak:</span><span class="sp-v">🔥 ${this.streak}</span></div>
                    </div>
                </div>

                <div class="quiz-card">
                    <div class="quiz-card-head">
                        <span class="badge-q-type">${this.questionType.toUpperCase()} CHALLENGE</span>
                        <span class="hint-text">💡 ${q.hint}</span>
                    </div>

                    <h3 class="quiz-prompt">${q.questionText}</h3>

                    <div class="quiz-options-grid">
                        ${q.options.map((opt, i) => `
                            <button class="btn-quiz-option" data-number="${opt.number}">
                                <span class="opt-key">${String.fromCharCode(65 + i)}</span>
                                <div class="opt-content">
                                    <span class="opt-name">${opt.name}</span>
                                    <span class="opt-meta">${opt.symbol} • Z=${opt.number}</span>
                                </div>
                            </button>
                        `).join('')}
                    </div>

                    <div class="quiz-feedback-box" id="quiz-feedback" style="display: none;">
                        <!-- Feedback inserted upon click -->
                    </div>

                    <div class="quiz-actions-row">
                        <button class="btn-skip-q" id="btn-next-question">Next Question ➔</button>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachListeners();
    }

    handleAnswer(chosenNumber) {
        if (this.currentQuestion.answered) return;
        this.currentQuestion.answered = true;
        this.totalAnswered++;

        const isCorrect = chosenNumber === this.currentQuestion.target.number;
        if (isCorrect) {
            this.score++;
            this.streak++;
        } else {
            this.streak = 0;
        }

        const buttons = this.container.querySelectorAll('.btn-quiz-option');
        buttons.forEach(btn => {
            const num = parseInt(btn.getAttribute('data-number'), 10);
            if (num === this.currentQuestion.target.number) {
                btn.classList.add('is-correct');
            } else if (num === chosenNumber) {
                btn.classList.add('is-wrong');
            }
            btn.disabled = true;
        });

        const feedback = document.getElementById('quiz-feedback');
        if (feedback) {
            feedback.style.display = 'block';
            feedback.className = `quiz-feedback-box ${isCorrect ? 'fb-correct' : 'fb-wrong'}`;
            feedback.innerHTML = `
                <div class="fb-icon">${isCorrect ? '🎉 Correct!' : '❌ Incorrect'}</div>
                <div class="fb-msg">
                    <strong>${this.currentQuestion.target.name} (${this.currentQuestion.target.symbol})</strong> has atomic number ${this.currentQuestion.target.number} with ${this.currentQuestion.target.protons} protons and ${this.currentQuestion.target.electrons} electrons.
                </div>
                <button class="btn-view-in-explorer" id="btn-explore-target">Explore 3D Atom ➔</button>
            `;

            const btnExplore = document.getElementById('btn-explore-target');
            if (btnExplore) {
                btnExplore.addEventListener('click', () => {
                    if (typeof this.options.onSelectElement === 'function') {
                        this.options.onSelectElement(this.currentQuestion.target);
                    }
                });
            }
        }
    }

    attachListeners() {
        const optionBtns = this.container.querySelectorAll('.btn-quiz-option');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const num = parseInt(btn.getAttribute('data-number'), 10);
                this.handleAnswer(num);
            });
        });

        const btnNext = document.getElementById('btn-next-question');
        if (btnNext) {
            btnNext.addEventListener('click', () => {
                this.generateQuestion();
            });
        }
    }
}

if (typeof window !== 'undefined') {
    window.ChemistryQuiz = ChemistryQuiz;
}

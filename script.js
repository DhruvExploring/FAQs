// QATerm class represents a question-answer pair
class QATerm {
  constructor(questionText, answerText) {
    this.questionText = questionText;
    this.answerText = answerText;
    this.isOpen = false;

    // Create DOM elements
    this.element = this.createElement();
  }

  // Displays the answers by toggling
  toggleAnswer() {
    const questionEl = this.element.querySelector('.faq-question');
    const answerEl = this.element.querySelector('.faq-answer');

    this.isOpen = !this.isOpen;
    questionEl.classList.toggle('open', this.isOpen);
    answerEl.classList.toggle('open', this.isOpen);
  }

  // This creates the html for the FAQs
  createElement() {
    const container = document.createElement('article');
    container.className = 'faq-item';

    const question = document.createElement('div');
    question.className = 'faq-question';
    question.textContent = this.questionText;

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    answer.textContent = this.answerText;

    //Adding the Event Listener for toggling
    question.addEventListener('click', () => this.toggleAnswer());

    container.appendChild(question);
    container.appendChild(answer);

    return container;
  }

  // Render the FAQ item inside the container
  render(parentElement) {
    parentElement.appendChild(this.element);
  }
}

// Q&A
const qaData = [
  {
    question: "How much is the duration of the course?",
    answer: "The course duration is 1 month."
  },
  {
    question: "How many assignments did we submit?",
    answer: "In total there are 5 assignments, four weekly assignments and a final project"
  },
  {
    question: "What are we making in the capstone project?",
    answer: "It is a money managing app."
  }
];

// Displaying all the Q and A 
const faqSection = document.getElementById('faq-section');
const faqItems = qaData.map(item => new QATerm(item.question, item.answer));
faqItems.forEach(item => item.render(faqSection));

const flashcardsData = [
    { question: "What is the chemical formula of Rust?", answer: "Fe₂O₃·xH₂O (Hydrated Iron oxide)" },
    { question: "Which lens is used to correct Myopia (near-sightedness)?", answer: "Concave lens" },
    { question: "State Ohm's Law formula.", answer: "$V = IR$" },
    { question: "What is the pH value of a neutral solution?", answer: "7" },
    { question: "Which plant hormone is responsible for the wilting of leaves?", answer: "Abscisic acid" },
    { question: "What is the general formula for Alkanes?", answer: "$C_nH_{2n+2}$" },
    { question: "What is the SI unit of electric power?", answer: "Watt (W)" },
    { question: "Which part of the brain controls involuntary actions like blood pressure and salivation?", answer: "Medulla (in the hindbrain)" },
    { question: "Write the quadratic formula to find the roots of $ax^2 + bx + c = 0$.", answer: "$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$" },
    { question: "What is the common name of Sodium Hydrogen Carbonate ($NaHCO_3$)?", answer: "Baking soda" },
    { question: "Which metal is kept immersed in kerosene to prevent accidental fires?", answer: "Sodium (or Potassium)" },
    { question: "What is the focal length of a flat plane mirror?", answer: "Infinity" },
    { question: "Which enzyme present in saliva breaks down starch into sugar?", answer: "Salivary Amylase" },
    { question: "What is the phenotypic ratio of a Mendelian monohybrid cross in the F2 generation?", answer: "3:1" },
    { question: "Name the functional unit of the human kidney.", answer: "Nephron" }
];

let currentIndex = 0;

const cardElement = document.getElementById('flashcard');
const frontText = document.getElementById('front-text');
const backText = document.getElementById('back-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicator = document.getElementById('card-indicator');

function updateCard() {
    cardElement.classList.remove('flipped');
    
    setTimeout(() => {
        const currentCard = flashcardsData[currentIndex];
        frontText.innerHTML = currentCard.question;
        backText.innerHTML = currentCard.answer;
        
        indicator.textContent = `${currentIndex + 1} / ${flashcardsData.length}`;
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === flashcardsData.length - 1;
        
        // If you are using MathJax or KaTeX for rendering equations, 
        // you would trigger a typeset update here.
    }, 150); 
}

cardElement.addEventListener('click', () => {
    cardElement.classList.toggle('flipped');
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentIndex < flashcardsData.length - 1) {
        currentIndex++;
        updateCard();
    }
});

updateCard();

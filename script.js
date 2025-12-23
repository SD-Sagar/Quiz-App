let startbutton = document.querySelector('.startBTN');
let infoBox = document.querySelector('.infoBox');
let resultBox = document.querySelector('.result-Box');
let exitBtn= document.querySelector('.quit');
let continueBtn= document.querySelector('.continue');
let quizBox= document.querySelector('.quiz-box');
let questionText= document.querySelector('.questiontext');
let alloptions= document.querySelectorAll('.options');
let nextBtn = document.querySelector('.next-btn');
let timeline = document.querySelector('.timer-section');
let currentquestionindigator = document.querySelector('.currentquestionindigator');
let proggressBar = document.querySelector('.proggress-bar');
let TimeLineTitle = document.querySelector('.timeline-title');
let continueQuiz = document.querySelector('.continueQuiz');
let quitQuiz = document.querySelector('.quitQuiz');
let scoreText = document.querySelector('.score_text');
let timelineInterval=null;
let proggressBarInterval=null;
let currentQuestionIndex=0;
let userscore = 0;
const tickIcon = `<div class="icon tick"><i class="fa-solid fa-check"></i></div>`;
const crossIcon = `<div class="icon cross"><i class="fa-solid fa-xmark"></i></div>`;

startbutton.addEventListener('click',()=>{
    infoBox.classList.add('activeInfoBox');
})

exitBtn.addEventListener('click',()=>{
    infoBox.classList.remove('activeInfoBox');
})

continueBtn.addEventListener('click',()=>{
    infoBox.classList.remove('activeInfoBox');
    quizBox.classList.add('active-quiz-box');
    showQuestions(currentQuestionIndex);
    handleTimer(15);
    handleproggressBar();
    TimeLineTitle.innerHTML = 'Time Left';
})

nextBtn.addEventListener('click',()=>{
    if(currentQuestionIndex<9){
        currentQuestionIndex=currentQuestionIndex+1;

        handleTimer(15);
        handleproggressBar();
        showQuestions(currentQuestionIndex);
        nextBtn.classList.remove('active');
        TimeLineTitle.innerHTML = 'Time Left';
    }else{
        clearInterval(proggressBarInterval);
        clearInterval(timelineInterval);
        quizBox.classList.remove('active-quiz-box');
        resultBox.classList.add('activeresultbox');
        handleShowResults();
    }
})

quitQuiz.addEventListener('click',()=>{
     restart();
     resultBox.classList.remove('activeresultbox');
})
continueQuiz.addEventListener('click',()=>{
     restart();
     resultBox.classList.remove('activeresultbox');
     quizBox.classList.add('active-quiz-box');
     showQuestions(currentQuestionIndex);
     handleTimer(15);
     handleproggressBar();
     TimeLineTitle.innerHTML = 'Time Left';  
})

const showQuestions = (index) =>{
    questionText.innerText=''+questions?.[index].numb+'. '+questions?.[index].question;

    for(let i=0; i<alloptions?.length; i++){
        alloptions[i].innerText = questions?.[index].options?.[i];
        alloptions[i].classList.remove('correct','incorrect','disabled');
        if(index===0){
            alloptions[i]?.addEventListener('click',optionclickhandler);
        }
        
    }

    currentquestionindigator.innerText = index+1;
};

const handleTimer = (time) =>{
    clearInterval(timelineInterval);
    timeline.innerText = time;
    let timevalue = time;
    timelineInterval = setInterval(()=>{
        timevalue--;
        if(timevalue<10){
            timeline.innerText = '0'+timevalue;
        }else{
            timeline.innerText = timevalue;
        }
        if(timevalue==0){
            TimeLineTitle.innerHTML = 'Time Off';
            clearInterval(timelineInterval);
            nextBtn.classList.add('active');
            const correctanswer = questions[currentQuestionIndex].answer;
            for(let i=0; i<alloptions?.length; i++){
            alloptions[i].classList.add('disabled');
               if(alloptions[i].innerText===correctanswer){
                  alloptions[i].classList.add('correct');
                  alloptions[i].insertAdjacentHTML('beforeend',tickIcon); 
                }
            }
        }
    },1000);
};

const handleproggressBar = () =>{
    clearInterval(proggressBarInterval);
    proggressBar.style.width = '0%';
    let currentpercentage = 0;
    proggressBarInterval = setInterval(()=>{
        currentpercentage+=1/15;
        proggressBar.style.width = currentpercentage+'%';
        if(currentpercentage>=100){
            clearInterval(proggressBarInterval);
        }    
    },10); 
};

const optionclickhandler = (e) => {
    clearInterval(proggressBarInterval);
    clearInterval(timelineInterval);
    nextBtn.classList.add('active');
    const useransweer = e.target.innerText;
    const correctanswer = questions[currentQuestionIndex].answer;
    if(useransweer===correctanswer){
        userscore++;
        e.target.classList.add('correct');
        e.target.insertAdjacentHTML('beforeend',tickIcon);  
    }else{
        e.target.classList.add('incorrect');
        e.target.insertAdjacentHTML('beforeend',crossIcon);
    }
    for(let i=0; i<alloptions?.length; i++){
        alloptions[i].classList.add('disabled');
        if(useransweer!==correctanswer && alloptions[i].innerText===correctanswer){
            alloptions[i].classList.add('correct');
            alloptions[i].insertAdjacentHTML('beforeend',tickIcon); 
        }
    }
};

const restart = () => {
        clearInterval(proggressBarInterval);
        clearInterval(timelineInterval);
        userscore = 0;
        currentQuestionIndex = 0;
        TimeLineTitle.innerHTML = 'Time Left';
};

const handleShowResults = () =>{
     scoreText.innerHTML = `<span>and nice 😎, You got <p>${userscore}</p> out of <p>${questions.length}</p></span>`;
};
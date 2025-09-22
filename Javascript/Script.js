const questions = [
    {
 
        question:  "There are levels of heading in HTML",
        answers: [{text: "Three", correct:false},
                  {text: "Four", correct:false},
                  {text: "Five", correct:false},
                  {text: "Six", correct: true},
                 ]
       
     },
     
     
    
        
     {
         question:" What is the Full Form of the SPX",
         answers: [{text: "Sequenced Packet Exchange", correct:true},
                  {text: "Sequence Packet Exchange", correct:false},
                  {text: "Sequenced Packets Exchange", correct: false},
                  {text:"None of the above", correct: false},
                 ]
         
     },
 
     {
         question: "What is the Full Form of the IMAP",
         answers: [{text:"Internet Mail Access Protocol", correct:true},
                   {text:"Internet Mails Access Protocol", correct:false},
                   {text:"Internet Memo Access Protocol", correct:false},
                   {text:"All of the Above", correct:false},
                 ]
        
     },
 
     {
        
        question: "The Full form Of the MIME is",
        answers:[{text:"Multipurpose Internet Mail Extensions", correct:true},
                 {text: "Multiple Internet Mail Extensions", correct:false},
                 {text: "Multiple Internet Mails Extensions", correct:false},
                 {text: " None of the above", correct: false},
             ]
        
     },
        
     { 
        question:"Theat the bottom of your window provides you the status of how much percentage of the Web Page is loaded and how much is remaining",
        answers: [{ text:"Program Indicator", correct:false},
                  { text:"Program Director", correct:false},
                  { text:"Progress Indicator", correct:true},
                  {text:"None of the above", correct:false},
                 ]
     },
 
     {
        
         question: "The Major components of the Web browser are",
         answers: [{ text:" Menu bar", correct:false},
                  { text:" Toolbar", correct:false},
                  { text:" Location", correct:false},
                  { text:" All of the Above", correct:true},
                 ]
 
     },
 
     {
       
         question: "____is widely known as the father of the World Wide Web",
         answers: [{text:" Tom burners-lee", correct:false},
                  {text:" Tom bruce-lee", correct:false},
                  {text:" Tim bruce-lee", correct:false},
                  {text:" Tim Berners-Lee", correct:true},
                 ]
 
     },
        
     {
        
         question:" The leading bit pattern for the class c network is",
         answers:[{text: 0, correct:false},
                 {text: 10, correct:false},
                 {text: 101, correct:false},
                 {text:"None of the above", correct:true},
             ]
        
     },
 
     {
        
        question:" URL is an acronym for",
        answers: [{text:"Universal research locator", correct:false},
                 {text:"Universal resource locator", correct:false},
                 {text:"Uniform research locator", correct:false},
                 {text:"Uniform resource locator", correct:true},
             ]
 
     },
        
        
        
    /* {
         question:"We can test our web pages through",
         answers:[{text:"Using Dreamweaver", correct:true},
                 {text:"Using Photoshop", correct:false},
                 {text:"Using Flash", correct:false},
                 {text:"All of the Above", correct:false},
                ]
     },
        
     { 
         question: "The program which can be used to make your computer act as a terminal is",
         answers: [{text:"Terminal simulation program", correct:false},
                  {text:"Terminal emulation program", correct:true},
                  {text:" Terminal emulsion program", correct:false},
                  {text:" None of the above", correct: false},
                 ]
     },
        
     {
         question:"We should view your web page differently.",
         answers: [ {text:"Operating systems, Screen Sizes, resolutions", correct:true},
                   {text:"Screen Sizes", correct:false},
                   {text:"Operating systems", correct:false},
                   {text:"None of the above", correct:false},
                 ]
     },
       
        
     {
         question:"The different ways of Creating Graphics for the Web are.",
         answers: [{text:"Graphics packages", correct:false},
                  {text:" Digital cameras", correct:false},
                  {text:"Graphics packages, Digital cameras, Scanned photographs", correct:true},
                  {text:"None of the above", correct:false},
                 ]
     },
 
 
     {
         question: "We should Check whether your website performs properly on the following operating systems:",
         answers: [{text: "Windows Only.", correct:false},
                  {text: "UNIX, Macintosh", correct:false},
                  {text: "UNIX, Macintosh, MS Windows, Linux", correct:true},
                  {text: "None of the above", correct:false},
                 ]
     },
 
 
     {
         question: "Various INPUT types are",
         answers: [{text:"CHECKBOX, RADIO", correct:false},
                  {text:"CHECKBOX, HIDDEN", correct:false},
                  {text:"CHECKBOX, RADIO, HIDDEN", correct:true},
                  {text:" None of the above", correct:false},
                 ]
     },
 
     {
         question: "The commonly used text editors are:",
         answers:[{text:"WordPad", correct:false},
                  {text:"WordPad, Notepad", correct:false},
                  {text:"WordPad, Write pad, Notepad", correct:true},
                  {text:"None of the above", correct:false},
                 ]
     },
 
     {
         question: "CGI stands for",
         answers: [{text:"Command Gate Interface", correct:false},
                  {text:"Common Gateway Interface", correct:true},
                  {text:"Common Gate input", correct:false},
                  {text:"None of the above", correct:false},
                  ]
     }, */
 
 
 
 ];
 
 const questionElement = document.getElementById("question");
 const answerButtons = document.getElementById("answer-buttons");
 const nextButton = document.getElementById("next-btn");
 const time_element = document.getElementById("timer");
 
 let currentQuestionIndex = 0;
 let score = 0;
 let time;
 const total_time = 10;
 let sec = total_time;
 
 /*-- handle timer */
 
 function timer()
 {
     time_element.innerHTML= sec;
     sec--;
     if(sec == 0)
     {
         sec = total_time;
         clearInterval(time);
         currentQuestionIndex++;
         showQuestion();
     }
 }
 
 function startQuiz()
 {
     currentQuestionIndex = 0;
     score = 0;
     nextButton.innerHTML = "Next";
     showQuestion();
 }
 
 function showQuestion()
 {
     sec = total_time;
     clearInterval(time);
     timer();
     time = setInterval(timer, 1000);
 
     resetState();
     let currentquestion = questions[currentQuestionIndex];
     let questionNo = currentQuestionIndex + 1;
     questionElement.innerHTML = questionNo + ". " + currentquestion.
     question;
 
     currentquestion.answers. forEach(answer => {
         const button = document.createElement("button");
         button.innerHTML = answer.text;
         button.classList.add('btn');
         answerButtons.appendChild(button);
         if(answer.correct){
             button.dataset.correct = answer.correct;
         }
         button.addEventListener("click", selectAnswer);
 
         
     });
 
 } 
 
 function resetState()
 {
     nextButton.style.display = "none";
     while(answerButtons.firstChild){
         answerButtons.removeChild(answerButtons.firstChild);
     }
 }
 
 function selectAnswer(e)
 {
      const selectdBtn = e.target;
      const isCorrect = selectdBtn.dataset.correct === "true";
      if(isCorrect){
         selectdBtn.classList.add("correct");
         score++;
      }
      else
      {
         selectdBtn.classList.add("incorrect");
 
      }
 
      Array.from(answerButtons.children).forEach(button =>{
         if(button.dataset.correct === "true")
         {
             button.classList.add("correct");
         }
         button.disabled = "true";
      });
 
      nextButton.style.display = "block";
 }
 
 
 function showScore()
 {
     resetState();
     questionElement.innerHTML = `You scored ${score} out 
     of ${questions.length}`;
     nextButton.innerHTML = 'Play Again';
     nextButton.style.display='block';
 
 }
 
 
 
 function handleNextButton()
 {
      currentQuestionIndex++;
      if(currentQuestionIndex < questions.length)
      {
         showQuestion();
      }
      else
      {
         showScore();
      }
 
 }
 
 
 nextButton.addEventListener("click", ()=>{
     if(currentQuestionIndex < questions.length)
     { 
         handleNextButton(); 
     }
     else
     {
         startQuiz();
     }
 });
 
 startQuiz(); 
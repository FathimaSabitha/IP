const questions=[

"Is shape a Method or Attribute?",

"Does head() use brackets?",

"What does shape return?",

"What does size return?",

"Which attribute gives column names?",

"Which method reads CSV?",

"Which method saves CSV?",

"Difference between size and count()?",

"Which returns statistics?",

"What does info() show?"

];

let index=0;

function nextQuestion(){

document.getElementById("question").innerHTML=

questions[index];

index++;

if(index===questions.length){

index=0;

}

}
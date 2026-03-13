let quizData = []
let currentQuestion = 0
let score = 0

const questionEl = document.getElementById("question")
const optionsEl = document.getElementById("options")
const progressEl = document.getElementById("progress")

const hintBox = document.getElementById("hintBox")
const rationaleBox = document.getElementById("rationaleBox")

const submitBtn = document.getElementById("submitBtn")
const nextBtn = document.getElementById("nextBtn")
const hintBtn = document.getElementById("hintBtn")

fetch("quiz.json")
.then(res => res.json())
.then(data => {

quizData = data.quiz

shuffle(quizData)

loadQuestion()

})

function shuffle(array){

for(let i=array.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1))

let temp=array[i]
array[i]=array[j]
array[j]=temp

}

}

function loadQuestion(){

let q = quizData[currentQuestion]

progressEl.innerText = `Question ${currentQuestion+1} of ${quizData.length}`

let progressPercent = (currentQuestion / quizData.length) * 100
document.getElementById("progressBar").style.width = progressPercent + "%"

questionEl.innerHTML = q.question

optionsEl.innerHTML = ""

let shuffledOptions = [...q.answerOptions]

shuffle(shuffledOptions)

shuffledOptions.forEach((opt,index)=>{

let label = document.createElement("label")
label.className="option"

label.innerHTML = `
<input type="radio" name="answer" value="${index}">
${opt.text}
`

label.dataset.correct = opt.isCorrect
label.dataset.rationale = opt.rationale

optionsEl.appendChild(label)

})

hintBox.innerText=""
rationaleBox.innerText=""

submitBtn.classList.remove("hidden")
nextBtn.classList.add("hidden")

}

submitBtn.onclick = function(){

let selected = document.querySelector('input[name="answer"]:checked')

if(!selected){
alert("Please select an answer")
return
}

let selectedLabel = selected.parentElement

let allOptions = document.querySelectorAll(".option")

allOptions.forEach(opt=>{

if(opt.dataset.correct==="true"){
opt.classList.add("correct")
}

})

if(selectedLabel.dataset.correct==="true"){
score++
}else{
selectedLabel.classList.add("wrong")
}

rationaleBox.innerText = "Explanation: " + selectedLabel.dataset.rationale

submitBtn.classList.add("hidden")
nextBtn.classList.remove("hidden")

}

nextBtn.onclick = function(){

currentQuestion++

if(currentQuestion < quizData.length){

loadQuestion()

}else{

showResult()

}

}

hintBtn.onclick = function(){

hintBox.innerText = "Hint: " + quizData[currentQuestion].hint

}

function showResult(){

document.getElementById("quizBox").style.display="none"

document.getElementById("progressBar").style.width="100%"

let resultBox = document.getElementById("resultBox")

resultBox.classList.remove("hidden")

resultBox.innerHTML += `<h3>Your Score: ${score} / ${quizData.length}</h3>`

}

function downloadCertificate(){

let name = document.getElementById("username").value

if(!name){
alert("Enter your name")
return
}

let canvas=document.createElement("canvas")
canvas.width=1000
canvas.height=700

let ctx=canvas.getContext("2d")

ctx.fillStyle="#0b2138"
ctx.fillRect(0,0,1000,700)

ctx.fillStyle="#4fc3f7"
ctx.font="50px Arial"
ctx.fillText("Certificate of Completion",230,150)

ctx.fillStyle="white"
ctx.font="40px Arial"
ctx.fillText(name,420,350)

ctx.font="26px Arial"
ctx.fillText("Completed the Sustainable Aviation Fuel Quiz",210,430)

ctx.font="22px Arial"
ctx.fillText(`Score: ${score} / ${quizData.length}`,420,500)

let link=document.createElement("a")
link.download="SAF_Certificate.png"
link.href=canvas.toDataURL()
link.click()

}
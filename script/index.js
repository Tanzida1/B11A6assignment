
/*
(7) [{…}, {…}, {…}, {…}, {…}, {…}, {…}]
0
: 
id
: 
101
lessonName
: 
"Basic Vocabulary"
level_no
: 
1
*/


function FaqSection(sectionId){
  document.getElementById('word-container').classList.add('hidden');
document.getElementById('bannerSection').classList.add('hidden');
document.getElementById('lessonSection').classList.add('hidden');
    document.getElementById('faqSection').classList.remove('hidden');


}

function LessonSection(sectionId){

document.getElementById('bannerSection').classList.add('hidden');
document.getElementById('lessonSection').classList.remove('hidden');
    document.getElementById('faqSection').classList.add('hidden');
document.getElementById('word-container').classList.remove('hidden');

}





function removeActiveClass(){

const activeButtons = document.getElementsByClassName("active");
//console.log(activeButtons);
for(let btn of activeButtons){
btn.classList.remove("active");

}

}










function loadlevels(){
fetch("https://openapi.programming-hero.com/api/levels/all")
.then((res)=>res.json())
.then((data)=> displaylevels(data.data))

}


function loadWords(){

fetch("https://openapi.programming-hero.com/api/words/all")
.then((res)=>res.json())
.then((data)=>{
  
  removeActiveClass();
  document.getElementById("btn-all").classList.add("active");
  
  
  displayWords(data.data)});
}


const loadLevelsWords=(level)=>{
//console.log(id);

const url=`https://openapi.programming-hero.com/api/level/${level}`;
//console.log(url);
fetch(url)
.then((res)=>res.json())
.then((data)=>{
removeActiveClass();
  const clickButton = document.getElementById(`${level}`);
 // console.log(clickButton);
 clickButton.classList.add("active");

displayWords(data.data)})

}




const loadWordsDetails=(id)=>{
//console.log(id);
const url =`https://openapi.programming-hero.com/api/word/${id}`;
fetch(url)
.then((res)=>res.json())
.then((data)=>displaywordsDetails(data.data));



}


const displaywordsDetails=(data)=>{
console.log(data);
document.getElementById("wordsDetail").showModal();
const detailContainer = document.getElementById("detailContainer");
detailContainer.innerHTML=`
<h2 class="font-semibold text-2xl">${data.word} (${data.pronunciation})</h2>
<h2 class="font-semibold">Meaning</h2>
<p class="text-sm">${data.meaning}</p>
<h2 class="font-semibold">Example</h2>
<p class="text-gray-400 text-sm">${data.sentence}</p>
<h2 class="font-semibold text-2xl">সমার্থক শব্দ গুলো</h2>
<div class="flex flex-row gap-3">
  ${data.synonyms.map(s => `<span class="badge badge-outline badge-info">${s}</span>`).join("")}
</div>

`;

}




function displaylevels(data){
//console.log(data)

const levelContainer = document.getElementById("level-container");
for(let dat of data){
//console.log(dat);

const levelDiv= document.createElement("div");
levelDiv.innerHTML=`

   <button  id="${dat.level_no}" onclick="loadLevelsWords(${dat.level_no})"   class="btn btn-outline btn-primary"> <img src="./assets/fa-book-open.png"> Lesson-${dat.level_no}</button>

`

levelContainer.append(levelDiv);

}
}


const displayWords =(data)=>{
//console.log(data);
const wordContainer = document.getElementById("word-container");
wordContainer.innerHTML="";
if(data.length==0){
    wordContainer.innerHTML=`

<div class="col-span-full text-center flex flex-col  items-center justify-center py-16 ">
  <img src="./assets/alert-error.png">
  <p class="text-sm py-4 text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
<h2 class="text-2xl font-bold">নেক্সট Lesson এ যান</h2>
</div>
    
    `
    return;
}



data.forEach((dat) => {
    //console.log(dat);
const wordCard = document.createElement("div");
wordCard.innerHTML=`
<div class="card bg-slate-50">
  <div class="card-body items-center text-center py-9">
    <h2 class="card-title text-black">${dat.word}</h2>
    <p class="text-center text-1xl text-gray-400">Meaning /Pronounciation</p>
    <h2 class="text-2xl font-bold">"${dat.meaning} /${dat.pronunciation}"</h2>
    <div class="card-actions flex justify-between py-8 gap-14">
      <button onclick="loadWordsDetails(${dat.id})" class="btn bg-sky-200"><img class="w-4 h-4 "   src="https://img.icons8.com/?size=100&id=85614&format=png&color=000000"></button>
      <button class="btn bg-sky-200 "><img class="w-4 h-4 "  src="https://img.icons8.com/?size=100&id=87092&format=png&color=000000"></button>
    </div>
  </div>
</div>

`
wordContainer.append(wordCard)

});

}




loadlevels();

//loadWords();

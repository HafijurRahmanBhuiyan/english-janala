// console.log('hi');  
const loadLesson = () =>{
    const url = 'https://openapi.programming-hero.com/api/levels/all'
    fetch(url)
    .then(response => response.json())
    .then(data => displayLesson(data.data))
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadWord = (id) =>{
    // console.log(id);


    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);
    fetch(url)
    .then(response => response.json())
    .then(data => displayWord(data.data))
    const clickBtn = document.getElementById(`lesson-${id}`)
    const activeList = document.querySelectorAll('.active-bg')
    activeList.forEach(el => {
      el.classList.remove('active')
    })
    clickBtn.classList.add('active')
    document.getElementById('spinner').classList.remove('hidden')
    document.getElementById('word-container').classList.add('hidden')

}

const displayWord = (words) =>{
    // console.log(words);
    document.getElementById('word-container').classList.remove('hidden')

    document.getElementById('spinner').classList.add('hidden')

    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';
    if(words.length === 0){
      wordContainer.classList.remove('hidden')
      wordContainer.innerHTML = `
        <div class="py-10 col-span-full">
          <img class="mx-auto" src="./assets/alert-error.png" alt="">
          <p class="text-[#79716B] text-[14px]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
          <h2 class="font-medium text-[35px] text-[#292524]">নেক্সট Lesson এ যান</h2>
        </div>
      `
    }
    words.forEach(word => {
        // console.log(word);
        const childWords = document.createElement('div');
        childWords.innerHTML = `
          <div class="card bg-white p-10 space-y-2 shadow-md h-70">
            <p class="text-[20px] font-bold text-black">${word.word ? word.word : 'শব্দ পাওয়া যায়নি।'}</p>
            <p class="text-[15px]  text-black">Meaning /Pronounciation</p>
            <p class="text-[20px] font-semibold text-[#18181B]">"${word.meaning ? word.meaning : 'অর্থ পাওয়া যায়নি।'} / ${word.pronunciation ? word.pronunciation : 'pronunciation পাওয়া যায়নি।'}"</p>
            <div class="buttons flex justify-between items-center mt-7">
              <button onclick="loadWordDetails(${word.id})" class="btn bg-sky-300/10 hover:bg-sky-300/50"><i class="fa-solid fa-circle-info"></i></button>
              <button onclick = "pronounceWord('${word.word}')" class="btn bg-sky-300/10 hover:bg-sky-300/50"><i class="fa-solid fa-volume-high"></i></button>
            </div>
          </div>
        `

        wordContainer.appendChild(childWords);
    })
}

const loadWordDetails = (id) =>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`
  // console.log(url)
  fetch(url)
  .then(res => res.json())
  .then(details => {
    displayWordDetails(details.data)
  })
}

const synonyms = (arr) => {
  const htmlSynonym = arr.map(el => `<button class = 'btn'>${el}</button>`);
  return htmlSynonym.join(' ');
}
const displayWordDetails = (word) => {
  const modalDetails = document.getElementById('modal-details');
  modalDetails.innerHTML = `
      <div>
        <h3 class="font-bangla text-3xl font-medium">${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h3>
      </div>
      <div>
        <h5 class="font-medium">Meaning</h5>
        <p class="font-bangla">${word.meaning}</p>
      </div>
      <div>
        <h5 class="font-medium">Example</h5>
        <p>${word.sentence}</p>
      </div>
      <div>
        <h5 class="font-medium font-bangla">সমার্থক শব্দ গুলো</h5>
        <div>${synonyms(word.synonyms)}</div>
      </div>
  `
  document.getElementById('my_modal_5').showModal();
}

const displayLesson = (lessons) =>{
    // console.log(lessons) 

    // document.getElementById(lesson-${lesson.level_no}).classList.add('active');
    const lessonContainer = document.getElementById('lesson-container');
    lessonContainer.innerHTML = '';

    lessons.forEach(lesson => {
        // console.log(lesson.level_no)
        // console.log(lesson.lessonName)


        const childLesson = document.createElement('button')
        childLesson.innerHTML = `
        <button id='lesson-${lesson.level_no}' onclick = 'loadWord(${lesson.level_no})' class=" active-bg btn btn-outline btn-primary px-4 font-bold">
          <i class="fa-solid fa-book-open"></i>
          <p>Learn -${lesson.level_no}</p>
        </button>
        `
        lessonContainer.appendChild(childLesson);

    });
}


loadLesson();

document.getElementById('btn-search').addEventListener('click', () => {
  document.querySelectorAll('.active-bg').forEach(act => act.classList.remove('active'))
  const input = document.getElementById('input-search');
  const searchValue = input.value.trim().toLowerCase();
  fetch('https://openapi.programming-hero.com/api/words/all')
  .then(res => res.json())
  .then(data => {
    const words = data.data;
    const filterWords = words.filter(word => word.word.trim().toLowerCase().includes(searchValue));
    displayWord(filterWords);
  })

} )
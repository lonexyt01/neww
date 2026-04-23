let qIndex = 0;
let currentTeam = 0;
let locked = false;

// HERO
hero.innerHTML = `<h1>${data.hero.title}</h1><p>${data.hero.subtitle}</p>`;

// INFO
bio.innerHTML = `<h2>📚 Biografiya</h2><p>${data.bio}</p>`;

// CAREER
career.innerHTML = `
<h2>💼 Faoliyati</h2>
<ul>${data.career.map(i=>`<li>${i}</li>`).join("")}</ul>`;

// WORKS
works.innerHTML = `
<h2>📖 Asarlari</h2>
<ul>${data.works.map(i=>`<li>${i}</li>`).join("")}</ul>`;

// QUOTES
quotes.innerHTML = `
<h2>📝 She’rlar</h2>
${data.quotes.map(q=>`<p class="quote">${q}</p>`).join("")}
`;

// TEAMS
function renderTeams(){
  teams.innerHTML = "";
  data.teams.forEach((t,i)=>{
    teams.innerHTML += `
      <div class="team ${i===currentTeam?"active":""}">
        ${t.name}<br>${t.score}
      </div>
    `;
  });
}

// QUESTION
function showQ(){
  let q = data.questions[qIndex];

  questionBox.innerHTML = `
    <h3>${q.q}</h3>
    ${q.options.map((o,i)=>
      `<button onclick="answer(${i},this)">${o}</button>`
    ).join("")}
  `;
}

// ANSWER
function answer(i,btn){
  if(locked) return;
  locked = true;

  let correct = data.questions[qIndex].answer;
  let buttons = document.querySelectorAll("#questionBox button");

  buttons.forEach((b,idx)=>{
    b.disabled = true;
    if(idx === correct) b.style.background = "green";
    else b.style.background = "red";
  });

  if(i === correct){
    data.teams[currentTeam].score += 10;
  }

  setTimeout(()=>{
    next();
    locked = false;
  },1500);

  currentTeam = (currentTeam+1)%data.teams.length;
  renderTeams();
}

// NEXT
function next(){
  qIndex++;

  if(qIndex >= data.questions.length){
    let win = [...data.teams].sort((a,b)=>b.score-a.score)[0];
    victory.innerHTML = `🏆 ${win.name} yutdi (${win.score})`;
    return;
  }

  showQ();
}

// RESTART
function restartGame(){
  data.teams.forEach(t=>t.score=0);
  qIndex=0;
  currentTeam=0;
  victory.innerHTML="";
  renderTeams();
  showQ();
}

// INIT
renderTeams();
showQ();
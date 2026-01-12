// Store username
function login(){
  let name = document.getElementById("username").value;
  if(name.trim() === ""){
    alert("Please enter your name");
    return;
  }
  localStorage.setItem("username", name);
  window.location.href = "home.html";
}

// Show welcome name
window.onload = function(){
  let welcome = document.getElementById("welcomeText");
  if(welcome){
    let name = localStorage.getItem("username");
    welcome.innerText = "Hello " + name + ", welcome to CalmCare!";
  }
  loadResults();
}

// Move to symptom page
function goToSymptoms(){
  window.location.href = "symptoms.html";
}

// Save selected symptoms
function saveSymptoms(){
  let selected = [];
  document.querySelectorAll("input:checked").forEach((item)=>{
    selected.push(item.value);
  });

  if(selected.length === 0){
    alert("Please select at least one symptom");
    return;
  }

  localStorage.setItem("symptoms", JSON.stringify(selected));
  window.location.href = "results.html";
}

// Symptom data
const data = {
  headache:{
    name:"Headache",
    meaning:"Often caused by stress, dehydration, or lack of sleep.",
    action:"Drink water, rest your eyes, and take short breaks.",
    doctor:"If severe pain, vision problems, or lasts more than 2 days.",
    level:"Low → Medium"
  },
  fever:{
    name:"Fever",
    meaning:"Body fighting a mild infection.",
    action:"Rest, drink fluids, and monitor temperature.",
    doctor:"If above 101.5°F or lasts more than 3 days.",
    level:"Medium"
  },
  fatigue:{
    name:"Fatigue",
    meaning:"Lack of sleep, stress, or low nutrition.",
    action:"Rest properly, eat healthy, and reduce workload.",
    doctor:"If daily fatigue lasts more than a week.",
    level:"Low"
  },
  nausea:{
    name:"Nausea",
    meaning:"Digestive irritation or acidity.",
    action:"Eat light food, drink ginger tea, stay hydrated.",
    doctor:"If vomiting repeatedly or dehydration occurs.",
    level:"Medium"
  },
  breath:{
    name:"Shortness of Breath",
    meaning:"May occur due to anxiety, exertion, or mild respiratory issues.",
    action:"Sit down, breathe slowly, get fresh air.",
    doctor:"If occurs at rest or with chest pain.",
    level:"High"
  },
  chest:{
    name:"Chest Discomfort",
    meaning:"May result from muscle strain or acidity.",
    action:"Rest and avoid heavy meals.",
    doctor:"If sharp pain radiates to arm or jaw.",
    level:"High"
  }
};

// Load Results Page
function loadResults(){
  let resultsDiv = document.getElementById("results");
  if(!resultsDiv) return;

  let selected = JSON.parse(localStorage.getItem("symptoms"));
  if(!selected) return;

  resultsDiv.innerHTML = "";

  selected.forEach((key)=>{
    let d = data[key];
    resultsDiv.innerHTML += `
      <div class="card-result">
        <h3>${d.name}</h3>
        <p><b>What it commonly means:</b> ${d.meaning}</p>
        <p><b>What you can do now:</b> ${d.action}</p>
        <p><b>When to see a doctor:</b> ${d.doctor}</p>
        <p><b>Severity level:</b> ${d.level}</p>
      </div>
    `;
  });
}

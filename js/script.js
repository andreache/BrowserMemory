const creature = document.getElementById("creature");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");
const clearButton = document.getElementById("clearButton");
const message = document.getElementById("message");

function saveCreature() {
  localStorage.setItem("creature", creature.value);
  message.textContent = "Creature saved!";
}

saveButton.addEventListener("click", saveCreature);
 
function loadCreature() {
  const savedCreature = localStorage.getItem("creature");

  if (savedCreature === null) {
    message.textContent = "No creature saved!";
  } else {
    creature.value = savedCreature;
    message.textContent = "Creature loaded!";
  }
}

loadButton.addEventListener("click", loadCreature);

function clearCreature() {
  localStorage.removeItem("creature");
  creature.value = "";
  message.textContent = "Creature cleared!";
}

clearButton.addEventListener("click", clearCreature);

const mythicalCreature = {name: "Dragon", power: 80};
localStorage.setItem("creature", mythicalCreature);
console.log(localStorage.getItem("creature"));

localStorage.setItem("creature", JSON.stringify(mythicalCreature));
console.log(JSON.parse(localStorage.getItem("creature")));
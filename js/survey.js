
document.getElementById("surveyForm").addEventListener("submit", function(e){
e.preventDefault();

let responses = JSON.parse(localStorage.getItem("responses")) || [];

let r = {
name: document.getElementById("name").value,
age: document.getElementById("age").value,
gender: document.getElementById("gender").value,
support: document.getElementById("support").value,
ability: document.getElementById("ability").value,
knowledge: document.getElementById("knowledge").value
};

responses.push(r);
localStorage.setItem("responses", JSON.stringify(responses));

window.location.href="results.html";
});

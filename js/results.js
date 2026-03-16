
let data = JSON.parse(localStorage.getItem("responses")) || [];
let table = document.getElementById("resultsTable");

data.forEach(r=>{
let row=document.createElement("tr");
row.innerHTML=`
<td>${r.name}</td>
<td>${r.age}</td>
<td>${r.gender}</td>
<td>${r.support}</td>
<td>${r.ability}</td>
<td>${r.knowledge}</td>
`;
table.appendChild(row);
});

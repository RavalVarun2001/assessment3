import {getItem, setItem} from './storage.js';

class SubmissionViewer{

constructor(){

this.data = getItem("guests");

this.table = document.getElementById("tableData");

this.search = document.getElementById("search");

this.render(this.data);

this.search.addEventListener("input",
()=>this.filter());

}

render(records){

this.table.innerHTML="";

if(records.length===0){

this.table.innerHTML =
"<tr><td colspan='6'>No Data Found</td></tr>";

return;

}

records.forEach((r,index)=>{

this.table.innerHTML += `

<tr>

<td>${r.name}</td>
<td>${r.phone}</td>
<td>${r.email}</td>
<td>${r.checkin}</td>
<td>${r.checkout}</td>

<td>

<button
class="btn btn-danger btn-sm deleteBtn"
data-index="${index}">
Delete
</button>

</td>

</tr>

`;

});

this.deleteEvents();

}

deleteEvents(){

document.querySelectorAll(".deleteBtn")
.forEach(btn=>{

btn.addEventListener("click",(e)=>{

let index = e.target.dataset.index;

this.data.splice(index,1);

setItem("guests", this.data);

this.render(this.data);

});

});

}

filter(){

let value = this.search.value.toLowerCase();

let filtered = this.data.filter(r =>
r.name.toLowerCase().includes(value)
);

this.render(filtered);

}

}

new SubmissionViewer();
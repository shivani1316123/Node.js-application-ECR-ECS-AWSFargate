document.getElementById("timesheetForm").addEventListener("submit", function(e){

e.preventDefault();

let empid=document.getElementById("empid").value;

let name=document.getElementById("empname").value;

let project=document.getElementById("project").value;

let date=document.getElementById("date").value;

let hours=document.getElementById("hours").value;

document.getElementById("message").innerHTML=

`Timesheet Submitted Successfully!<br><br>

Employee : ${name}<br>

Employee ID : ${empid}<br>

Project : ${project}<br>

Date : ${date}<br>

Hours : ${hours}`;

this.reset();

});

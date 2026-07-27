let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priority = document.getElementById("priority");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

const searchInput = document.getElementById("searchInput");


// Add Task

document.getElementById("addBtn").addEventListener("click", addTask);


function addTask(){

    let text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task 😊");
        return;
    }


    let task = {

        id: Date.now(),

        text:text,

        priority:priority.value,

        complete:false,

        date:new Date().toLocaleString()

    };


    tasks.push(task);

    saveTasks();

    displayTasks();


    taskInput.value="";

}



// Display Tasks

function displayTasks(){

    taskList.innerHTML="";


    let search = searchInput.value.toLowerCase();


    tasks
    .filter(task => 
        task.text.toLowerCase().includes(search)
    )
    .forEach(task=>{


        let li=document.createElement("li");


        li.innerHTML=`

        <div class="left">

        <input type="checkbox" 
        ${task.complete ? "checked":""}
        onclick="completeTask(${task.id})">


        <span class="task ${task.complete ? "completed":""}">
        ${task.text}
        <br>

        <small>
        📅 ${task.date}
        </small>

        </span>


        <span class="badge ${task.priority.toLowerCase()}">
        ${task.priority}
        </span>


        </div>


        <div class="actions">

        <button class="edit" onclick="editTask(${task.id})">
        ✏️
        </button>


        <button class="delete" onclick="deleteTask(${task.id})">
        🗑️
        </button>

        </div>

        `;


        taskList.appendChild(li);


    });


    updateCounter();

}



// Complete Task

function completeTask(id){

    tasks = tasks.map(task=>{

        if(task.id===id){

            task.complete=!task.complete;

        }

        return task;

    });


    saveTasks();

    displayTasks();

}



// Delete Task

function deleteTask(id){

    tasks = tasks.filter(task=>task.id!==id);


    saveTasks();

    displayTasks();

}



// Edit Task

function editTask(id){

    let task = tasks.find(task=>task.id===id);


    let newText = prompt(
        "Edit Task",
        task.text
    );


    if(newText){

        task.text=newText;

        saveTasks();

        displayTasks();

    }

}
// Save Tasks

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// Counter Update

function updateCounter(){

    let totalTasks = tasks.length;

    let completedTasks =
    tasks.filter(task=>task.complete).length;


    let pendingTasks =
    totalTasks - completedTasks;


    total.innerText = totalTasks;

    completed.innerText = completedTasks;

    pending.innerText = pendingTasks;



    // Progress Bar

    let progress = 0;


    if(totalTasks > 0){

        progress =
        (completedTasks / totalTasks) * 100;

    }


    document.getElementById("progressBar").style.width =
    progress + "%";


    document.getElementById("progressText").innerText =
    Math.round(progress) + "% Completed";



    // Empty Message

    if(totalTasks === 0){

        document.getElementById("empty").style.display="block";

    }
    else{

        document.getElementById("empty").style.display="none";

    }

}



// Search Task

searchInput.addEventListener(
"input",
displayTasks
);



// Dark Mode

document
.getElementById("themeBtn")
.addEventListener(
"click",
function(){


document.body.classList.toggle("dark");


if(document.body.classList.contains("dark")){

    this.innerHTML="☀️";

}
else{

    this.innerHTML="🌙";

}


});



// Enter Key Add Task

taskInput.addEventListener(
"keypress",
function(e){

    if(e.key==="Enter"){

        addTask();

    }

});



// Load Project

displayTasks();
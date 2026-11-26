let obj = {
    
};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const toggleTaskBtn = document.querySelector("#add-toggle-modal");
const modal = document.querySelector(".modal");
const addTaskBtn = document.querySelector("#add-new-task");
const bg = document.querySelector(".modal .bg");

const themeSwitcher = document.querySelector(".theme-switcher");

let columns = [todo, progress, done];

let dragElement = null;

 function updateColumns(){

    columns.forEach((col)=>{

    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

     obj[col.id] = Array.from(tasks).map((t)=>{
        return {
            title:t.querySelector("h2").textContent,
            description:t.querySelector("p").textContent,
            priority:t.querySelector("span").textContent,
        }
     });    

    localStorage.setItem("tasks", JSON.stringify(obj));

    count.innerText = tasks.length;
    
    });

 }

 //जब किसी फंक्शन का काम कोई नई चीज़ बनाकर या कोई कैलकुलेशन करके बाहर देना होता है, तब return लगाना ज़रूरी होता है—ताकि बाहर वाला कोड उस चीज़ को इस्तेमाल कर सके।

 function createTask(title, description, priority){
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
    <span class="badge ${priority}">${priority}</span>
    <h2>${title}</h2>
    <P>${description}</p>
    <div class="task-actions">
     <button class="move-btn">Move</button>
     <button class="delete-btn">Delete</button>
    </div>
    `;

    div.addEventListener("drag", function(){
        dragElement = div;
    });

    div.querySelector(".delete-btn").addEventListener("click", function(){
        div.remove();
        updateColumns();
    });

    div.querySelector(".move-btn").addEventListener("click", function(){
        const currentColumn = div.parentElement;

        if(currentColumn === todo){
            progress.appendChild(div);
        }
        else if(currentColumn === progress){
            done.appendChild(div);
        }
        else{
            todo.appendChild(div);
        }

        updateColumns();
    });

    return div;
 }

 //check
function savedTask(){

const savedData = localStorage.getItem("tasks");

if(!savedData) return;

 const saveTasks = JSON.parse(savedData);  //obj

 //obj pr for in lg skta hai
 for(const col in saveTasks){
    
 const column = document.querySelector(`#${col}`);

  saveTasks[col].forEach((task)=>{
    const taskE1 = createTask(task.title, task.description, task.priority);
    column.appendChild(taskE1);
  });

  updateColumns();

 }
}

//• Missing dragover event: By default, browsers do not allow elements to be dropped onto other elements. Calling e.preventDefault() inside dragenter isn't enough—you must also add a dragover listener to each column and call e.preventDefault() there, otherwise the drop event will never trigger.

function addDragEventOnColumn(column){

    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();//stop default behaviour of browser
        column.classList.add("hover-over"); //class add
    });

    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();//stop default behaviour
        column.classList.remove("hover-over"); //class remove
    });
    
    column.addEventListener("dragover", function(e){
     e.preventDefault();  //default behavoiur
    });

   column.addEventListener("drop",function(e){

    e.preventDefault(); //stop default behaviour of browser

    column.classList.remove("hover-over"); //class remove

    if(dragElement){
        column.appendChild(dragElement);
    }

    updateColumns();

  });
}

function setUpModals(){
//modal realted logic

//add modal
toggleTaskBtn.addEventListener("click", function(){
modal.classList.add("active");
});

//remove modal
bg.addEventListener("click", function(){
modal.classList.remove("active");
});

document.addEventListener("keydown", function(e){
    if(e.key==="Escape" && modal.classList.contains("active")){
        modal.classList.remove("active");
    }
});

//append child only accepts the elemnt made by js
//tasks add kerne

function handleTasks(){
    let taskTitle = document.querySelector("#taskTitle");
    let taskDes = document.querySelector("#taskDes");
    let taskPriority = document.querySelector("#taskPriority");

    if(!taskTitle.value.trim()) return;

    const newTask = createTask(taskTitle.value, taskDes.value, taskPriority.value);
    todo.appendChild(newTask);
    updateColumns();

    taskTitle.value = "";
    taskDes.value = "";
    taskPriority.value = "low";

    modal.classList.remove("active");
}

addTaskBtn.addEventListener("click", handleTasks);

modal.addEventListener("keydown", function(e){
 if(e.key === "Enter" && !e.shiftKey){
    handleTasks();
 }
});

}

function setSearchAndFilter(){
    const searchIput = document.querySelector("#searchInput");
    const filterPrior = document.querySelector("#filterPriority");

    function filterTasks(){
        const searchText = searchIput.value.trim().toLowerCase();
        const selectedPrior = filterPrior.value.trim().toLowerCase();

        const tasks = document.querySelectorAll(".task").forEach((task)=>{

        const tasktitle = task.querySelector("h2").textContent.toLowerCase();
        const taskDescription = task.querySelector("p").textContent.toLowerCase();
        const taskPriority = task.querySelector("span").textContent.toLowerCase();

        const matchSearch = tasktitle.includes(searchText) || taskDescription.includes(searchText);

        const matchPriority = (selectedPrior === "all") || (taskPriority === selectedPrior);

        if(matchSearch && matchPriority){
            task.style.display = "flex";
        }
        else{
            task.style.display = "none";
        }
      })
    }

    searchIput.addEventListener("input", filterTasks);
    filterPrior.addEventListener("change", filterTasks);
}

function setUpClearAll(){
const allClearBtn = document.querySelector(".clear-tasks");

allClearBtn.addEventListener("click", function(){
const tasks = document.querySelectorAll(".task");
if(tasks.length === 0) return;
if(!confirm("Are you sure tou want to delete the tasks?")) return;

tasks.forEach((t)=> t.remove());

updateColumns();
});

}

function themeCoverter(){
const icon = document.querySelector(".theme-switcher i");

if(localStorage.getItem("theme")==="light"){
    document.body.classList.add("light-mode");
    icon.className="ri-sun-fill";
}
    themeSwitcher.addEventListener("click", function(){
      document.body.classList.toggle("light-mode");
     
      if(document.body.classList.contains("light-mode")){
       icon.className = "ri-sun-fill";
       localStorage.setItem("theme","light");
      }
      else{
        icon.className ="ri-moon-fill";
        localStorage.setItem("theme","dark");
      }
    });

}

function init(){
    savedTask(); 
    addDragEventOnColumn(todo);
    addDragEventOnColumn(progress);
    addDragEventOnColumn(done);
    setUpModals();
    setSearchAndFilter();
    setUpClearAll();
    themeCoverter();
}

init();

if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js")
    .then(()=>console.log("service worker registered"))
    .catch((err)=>console.log("sw failed",err))
}
let tasksData = {};
const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const columns = [todo, progress, done];
let dragElement = null;


function addTask(title, desc, column) {
    const div = document.createElement("div")
    div.classList.add("task")
    div.setAttribute("draggable", "true")
    div.innerHTML = `<h2>${title}</h2>
    <p>${desc}</p >
    <button> Delete </button>`
    column.appendChild(div)

    div.addEventListener("drag", (e) => {              //call_back//
        // console.log("dragging",e);
        dragElement = div;
    })
    const deleteButton = div.querySelector("button");        //selecting delete button from the task div and adding event listener on it
    deleteButton.addEventListener("click", (e) => {
        div.remove();
        updateTaskCount();
    })

}

function updateTaskCount() {
    columns.forEach(col => {            //for count task in each column//
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText

            }
        });
        localStorage.setItem("tasksData", JSON.stringify(tasksData));   //store data in local storage in string format so we use JSON.stringify() method to convert our data into string format
        count.innerText = tasks.length;
    })
}



if (localStorage.getItem("tasksData")) {
    const data = JSON.parse(localStorage.getItem("tasksData"));
    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            addTask(task.title, task.desc, column);

        })
    }
    updateTaskCount(); //after refreshing the page we have to update the task count because we are getting data from local storage and adding in our column but we are not updating the task count so we have to call this function after adding all the tasks in their respective columns
}

// console.log(todo, progress, done);


const tasks = document.querySelectorAll('.task');



tasks.forEach(task => {
    task.addEventListener("drag", (e) => {              //call_back//
        // console.log("dragging",e);
        dragElement = task;
    })
})

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();                                    //stop browser defaut behaviour for that event
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover", (e) => {                   //we use dragover because browser doesnot allow one element to be drop in another. So we have to make that element as a dragover element.
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        console.log("dropping", dragElement, column);


        column.appendChild(dragElement);         //take the dragged element from whereever it currently is and place inside (column: todo or progress or done)
        column.classList.remove("hover-over");

        updateTaskCount();

    })
}
addDragEventsOnColumn(todo)
addDragEventsOnColumn(progress)
addDragEventsOnColumn(done)


/* modal related logic  */
const toggleModalButton = document.querySelector("#toggle-modal")
const modalBg = document.querySelector(".modal .bg")
const modal = document.querySelector(".modal")
const addTaskButton = document.querySelector("#add-new-task")

toggleModalButton.addEventListener('click', (e) => {
    modal.classList.toggle("active");             //isme pehle check krenge ki modal k pass koi class h "active" name ki nahi to jab hum add new task button pe click krenge to humara modal khul jayega. Or agr active class hue to vo hatt jayegi
})

modalBg.addEventListener('click', (e) => {
    modal.classList.remove("active");
})

addTaskButton.addEventListener('click', (e) => {
    const taskTitle = document.querySelector('#task-title-input').value
    const taskDesc = document.querySelector('#task-desc-input').value
    
    addTask(taskTitle, taskDesc, todo);   //by default we are adding task in todo column
    updateTaskCount();

    modal.classList.remove("active")

    document.querySelector('#task-title-input').value = "";
    document.querySelector('#task-desc-input').value = "";

})
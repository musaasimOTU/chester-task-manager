
/*locally saves files*/

let tasks = JSON.parse(
    localStorage.getItem(currentUser + "_tasks")
) || [];

/*element references*/

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskTimer = document.getElementById("taskTimer");
const taskImage = document.getElementById("taskImage");
const speechBubble = document.getElementById("speechBubble");
const chester = document.getElementById("chester");


/*CHESTER IS SPEAKING!! 🗣️🗣️🔥*/

function chesterTalk(message) {

    speechBubble.textContent = message;

}


/*mood changing for chester*/

function setChesterMood(image) {

    chester.src = `img/${image}`;

}

function resetChester() {

    setTimeout(function () {

        setChesterMood("chester_normal.png");

    }, 3000);

}


/*time format (60 minutes to an hour)*/

function formatTime(seconds) {

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    let output = "";

    if (hours > 0) {

        output += `${hours}h `;

    }

    output += `${minutes}m ${secs}s`;

    return output;

}


/*chester special responses with keywords*/

function keywordResponse(text) {

    const task = text.toLowerCase();

    if (task.includes("exam")) {

        setChesterMood("chester_proud.png");

        chesterTalk("i believe in you goat");
    }


    else if (task.includes("homework")) {

        setChesterMood("chester_tired.png");

        chesterTalk("please don't procastinate on it");
    }


    else if (task.includes("invent animate")) {

        setChesterMood("chester_excited.png");

        chesterTalk("peak band mentioned");
    }


    else if (task.includes("song")) {

        setChesterMood("chester_excited.png");

        chesterTalk(
            "listen to false meridian my friend"
        );
    }


    else if (task.includes("cry")) {

        setChesterMood("chester_sad.png");

        chesterTalk("you'll get through this I believe in you man");
    }


    else if (task.includes("dollar store")) {

        setChesterMood("chester_dog.png");

        chesterTalk("yo what the hell happened");
    }


    else if (task.includes("real")) {

        setChesterMood("chester_real.png");

        chesterTalk("get real nerd");

    }

    else if (task.includes("fuck")) {

        setChesterMood("chester_concerned.png");

        chesterTalk("dude can you watch what you say");

    }

    else {

        setChesterMood("chester_happy.png");

        chesterTalk("i gotchu bro");

    }

    resetChester();

}


/*task saver*/

function saveTasks() {

    try {

        localStorage.setItem(
        currentUser + "_tasks",
        JSON.stringify(tasks)
);

    }

    catch(error) {

        console.error("Storage is full.",error);

        chesterTalk("Storage is full. Try using smaller images.");

    }

}


/*statistics*/

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const remaining = total - completed;

    const percentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("remainingTasks").textContent = remaining;

    const completionRate = document.getElementById("completionRate");

    completionRate.textContent = percentage + "%";

    if (percentage < 50) {

    completionRate.style.color = "red";

}

    else if (percentage < 80) {

    completionRate.style.color = "orange";

}

    else {

    completionRate.style.color = "green";

    }

}




/*task displayer*/

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.classList.add("task");

        if (task.completed) {

            li.classList.add("completed");

        }

        if (task.pinned) {

            li.classList.add("pinned");

        }

        if (
            task.timer !== null && task.timer > 0 && task.timer <= 300
        ) {

            li.style.border = "3px solid red";

        }

        const title = document.createElement("h3");

        title.textContent = task.text;

        const timer = document.createElement("p");

        if (task.timer === null) {

            timer.textContent = "No Time Limit";

        }

        else if (task.timer > 0) {

            timer.textContent = formatTime(task.timer);

        }

        else {

            timer.textContent = "Time Finished";

        }

        li.appendChild(title);
        li.appendChild(timer);

        if (task.image) {

            const img = document.createElement("img");

            img.src = task.image;

            img.style.width = "125px";

            li.appendChild(img);

        }

        const completeBtn = document.createElement("button");

        completeBtn.textContent = "Complete";

        completeBtn.onclick = () => completeTask(index);

        li.appendChild(completeBtn);

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.onclick = () => editTask(index);

        li.appendChild(editBtn);

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => deleteTask(index);

        li.appendChild(deleteBtn);

        const pinBtn = document.createElement("button");

        pinBtn.textContent = task.pinned ? "Unpin" : "Pin";

        pinBtn.onclick = () => pinTask(index);

        li.appendChild(pinBtn);

        taskList.appendChild(li);

    });

    updateStats();

}


/*adding tasks*/

document
    .getElementById("addTaskBtn").addEventListener("click", function () {

            const file = taskImage.files[0];

                if (file && file.size > 4000000) {
                chesterTalk("image was too large, try another one pls");
                setChesterMood("chester_concerned.png");
                resetChester();
            return;

}

            if (file) {

                const reader = new FileReader();

                reader.onload = function () {

                        createTask(reader.result);
                    };

                reader.readAsDataURL(file);

            }

            else {

                createTask("");

            }

        }
    );

function createTask(image) {

    const taskText = taskInput.value.trim();

    const timerMinutes = Number(taskTimer.value);

    if (taskText === "") {

        return;

    }

    if (timerMinutes < 0) {

        setChesterMood("chester_concerned.png");

        chesterTalk("try another number please");

        resetChester();

        return;

    }
    
    tasks.push({text: taskText, completed: false, pinned: false, timer: taskTimer.value === "" ? null: Number(taskTimer.value) * 60, image: image});

    keywordResponse(taskText);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskTimer.value = "";
    taskImage.value = "";

}

/*completing a task*/

function completeTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    setChesterMood("chester_happy.png");

    chesterTalk("great job man");

    if (tasks.length > 0 && tasks.every(task => task.completed)
    ) {

        setChesterMood(
            "chester_proud.png"
        );

        chesterTalk(
            "you're done all your tasks, good job my goat"
        );

    }

    resetChester();

    saveTasks();

    renderTasks();

}

/*task deletion*/

function deleteTask(index) {

    tasks.splice(index, 1);

    setChesterMood("chester_sad.png");

    chesterTalk("oh ok I guess we aren't doing that task anymore");

    resetChester();

    saveTasks();

    renderTasks();

}

/*task editor*/

function editTask(index) {

    const newText = prompt("Edit Task:", tasks[index].text);

    if (newText) {

        tasks[index].text = newText;

        setChesterMood("chester_tired.png");

        chesterTalk("updated the task, check it one more time");

        resetChester();

        saveTasks();

        renderTasks();

    }

}

/*task pin function*/

function pinTask(index) {

    tasks[index].pinned = !tasks[index].pinned;

    setChesterMood("chester_real.png");

    chesterTalk("pinned that task, it seems important");

    resetChester();

    saveTasks();

    renderTasks();

}

/*task mass clear*/

document
    .getElementById("clearAll")
    .addEventListener("click", function () {

            tasks = tasks.filter(task => task.pinned);

            setChesterMood("chester_tired.png");

            chesterTalk("removed every other task, don't forget your pinned ones");

            resetChester();

            saveTasks();

            renderTasks();

        }
    );

/*theme manager*/

document
.getElementById("lightTheme")
.addEventListener("click", function(){

    document.body.classList.remove("dark");
    document.body.style.background = "#f4f4f4";

    localStorage.removeItem("customColor");

    localStorage.setItem("theme","light");

});

document
.getElementById("darkTheme")
.addEventListener("click", function(){

    document.body.classList.add("dark");
    document.body.style.background = "#1f1f1f";

    localStorage.removeItem("customColor");

    localStorage.setItem("theme", "dark");

});

/*background color picker*/

document
.getElementById("colorPicker")
.addEventListener("input", function(){

    document.body.classList.remove("dark");

    document.body.style.background = this.value;

    localStorage.setItem("customColor", this.value);

});

/*background image*/

document
.getElementById("backgroundImage")
.addEventListener(
"change",
function(){

    const file = this.files[0];

    if(!file){

        return;

    }

const reader = new FileReader();

    reader.onload = function(){

        document.body.style.backgroundImage = `url(${reader.result})`;

        localStorage.setItem("backgroundImage", reader.result);

    };

    reader.readAsDataURL(file);

});

/*background remover*/

document
.getElementById("removeBackground")
.addEventListener(
"click",
function(){

    document.body.style.backgroundImage = "none";

    localStorage.removeItem("backgroundImage");

    chesterTalk("removed the background choose another one, or don't.");

});


/*countdown timer*/

setInterval(function(){

    tasks.forEach(task => {

        if(task.timer !== null && task.timer > 0 && !task.completed){

            task.timer--;

        }

    });

    saveTasks();
    renderTasks();

},1000);

/*page load handler*/

window.onload = function(){

    renderTasks();

    const theme = localStorage.getItem("theme");

if(theme === "dark"){

    document.body.classList.add("dark");

}

const bg = localStorage.getItem("backgroundImage");

if(bg){

    document.body.style.backgroundImage = `url(${bg})`;

    }

};



















































/*

COURSE CHAPTERS USED IN JAVASCRIPT


CHAPTER 8 - JAVASCRIPT FUNDAMENTALS

Used For:

Variables

let
const

---------------------

Functions

createTask()

deleteTask()

editTask()

renderTasks()

updateStats()

saveTasks()

chesterTalk()

setChesterMood()

---------------------

Arrays

tasks.push()

tasks.filter()

tasks.forEach()

---------------------

Objects

Task objects:

{
    text,
    completed,
    pinned,
    timer,
    image
}

---------------------

Conditionals

if

else if

else

Examples:

keywordResponse()

timer validation

theme checks

---------------------

JSON

JSON.parse()

JSON.stringify()

---------------------

Error Handling

try

catch


-----------------------------------------------------

CHAPTER 9 - DOM MANIPULATION
AND EVENTS

Used For:

document.getElementById()

addEventListener()

createElement()

appendChild()

textContent

window.onload

Examples:

Task rendering

Theme controls

Chester speech bubble

Button click events


-----------------------------------------------------

EXTERNAL FEATURES AND CODE (Done for Extra Points, researched on YouTube or W3schools)

Used For:

localStorage

FileReader

setTimeout()

setInterval()

image uploads

background image

Chester image swapping

*/
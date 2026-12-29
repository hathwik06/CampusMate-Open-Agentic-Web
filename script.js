
let tasks = JSON.parse(localStorage.getItem("campusTasks")) || [];

// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("campusTasks", JSON.stringify(tasks));
}

// Update dashboard statistics
function updateStats() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("totalCourses").textContent = 4;
}

// Add task
function addTask() {
    const input = document.getElementById("taskInput");
    const priority = document.getElementById("taskPriority").value;

    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        priority: priority,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    input.value = "";
}

// Display tasks
function renderTasks() {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskElement = document.createElement("div");

        taskElement.className =
            task.completed ? "task completed" : "task";

        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const taskText = document.createElement("p");
        taskText.textContent =
            task.name + " | Priority: " + task.priority;

        taskInfo.appendChild(checkbox);
        taskInfo.appendChild(taskText);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.appendChild(deleteButton);

        taskElement.appendChild(taskInfo);
        taskElement.appendChild(actions);

        taskList.appendChild(taskElement);
    });

    updateStats();
}

// Mark task completed or incomplete
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Generate study plan
function generateStudyPlan() {
    const subjectsInput = document.getElementById("subjects").value;

    const hours = Number(document.getElementById("hours").value);
    const days = Number(document.getElementById("days").value);

    const subjects = subjectsInput
        .split(",")
        .map(subject => subject.trim())
        .filter(subject => subject !== "");

    const planContainer = document.getElementById("studyPlan");

    planContainer.innerHTML = "";

    if (subjects.length === 0) {
        alert("Please enter at least one subject.");
        return;
    }

    if (!Number.isFinite(hours) || hours < 1 || hours > 16 ||
        !Number.isInteger(days) || days < 1 || days > 30) {
        alert("Enter valid study hours and number of days.");
        return;
    }

    const totalHours = hours * days;

    document.getElementById("studyHours").textContent = totalHours;

    for (let day = 1; day <= days; day++) {
        const subject = subjects[(day - 1) % subjects.length];

        const planItem = document.createElement("div");
        planItem.className = "plan-item";

        const title = document.createElement("h3");
        title.textContent = "Day " + day + " - " + subject;

        const description = document.createElement("p");
        description.textContent =
            "Study for " + hours + " hours. " +
            "Revise concepts, practice problems and review your notes.";

        planItem.appendChild(title);
        planItem.appendChild(description);

        planContainer.appendChild(planItem);
    }
}

// Search for opportunities
function searchOpportunity(query) {
    const result = document.getElementById("opportunityResult");

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Search opportunities";

    const paragraph = document.createElement("p");
    paragraph.textContent =
        "Your search topic: " + query +
        ". Connect an opportunity website or API to retrieve real results.";

    const link = document.createElement("a");
    link.href =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Search online ↗";

    result.appendChild(heading);
    result.appendChild(paragraph);
    result.appendChild(link);
}

// Chat messages
function addChatMessage(message, type) {
    const chatMessages = document.getElementById("chatMessages");

    const messageElement = document.createElement("div");

    messageElement.className = "message " + type;

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Simple assistant response
function getAssistantResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("study") || text.includes("plan")) {
        return "I can help you create a study plan! " +
            "Open the Study Planner section, enter your subjects, " +
            "available hours and number of days, then generate your plan.";
    }

    if (text.includes("task") || text.includes("assignment")) {
        return "You can manage your assignments in My Tasks. " +
            "Add a task, mark it completed when you finish, " +
            "or delete it when it is no longer needed.";
    }

    if (text.includes("hackathon") || text.includes("internship")) {
        return "You can explore hackathons and internships " +
            "in the Opportunities section. " +
            "CampusMate can be connected to an opportunity website " +
            "to find real listings.";
    }

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! 👋 What would you like help with today?";
    }

    return "I'm your CampusMate assistant! " +
        "Currently, I can guide you with study planning, " +
        "tasks and opportunities. " +
        "A real AI model can be connected in the next development stage.";
}

// Send chat message
function sendMessage() {
    const input = document.getElementById("chatInput");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    addChatMessage(message, "user");

    input.value = "";

    const response = getAssistantResponse(message);

    setTimeout(() => {
        addChatMessage(response, "bot");
    }, 400);
}

// Initial load
renderTasks();
updateStats();

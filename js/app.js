"use strict";

/*
 * CloudTask
 * Cloud Computing Lab - Experiment No. 10
 *
 * Frontend-only cloud application.
 * Data is stored in browser localStorage.
 */


/* =========================
   DOM ELEMENTS
========================= */

const taskForm =
    document.getElementById("taskForm");

const taskTitle =
    document.getElementById("taskTitle");

const subject =
    document.getElementById("subject");

const priority =
    document.getElementById("priority");

const dueDate =
    document.getElementById("dueDate");

const dateError =
    document.getElementById("dateError");

const taskList =
    document.getElementById("taskList");

const emptyState =
    document.getElementById("emptyState");

const searchInput =
    document.getElementById("searchInput");

const filterSubject =
    document.getElementById("filterSubject");

const filterStatus =
    document.getElementById("filterStatus");

const totalTasks =
    document.getElementById("totalTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const completedTasks =
    document.getElementById("completedTasks");

const completionRate =
    document.getElementById("completionRate");

const taskSummary =
    document.getElementById("taskSummary");

const clearCompleted =
    document.getElementById("clearCompleted");

const themeToggle =
    document.getElementById("themeToggle");

const titleCounter =
    document.getElementById("titleCounter");

const formHeading =
    document.getElementById("formHeading");

const formDescription =
    document.getElementById("formDescription");

const submitButton =
    document.getElementById("submitButton");

const cancelEdit =
    document.getElementById("cancelEdit");

const progressBar =
    document.getElementById("progressBar");

const progressPercentage =
    document.getElementById(
        "progressPercentage"
    );

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById(
        "toastMessage"
    );

const toastIcon =
    document.getElementById("toastIcon");


/* =========================
   APPLICATION STATE
========================= */

let tasks = loadTasks();

let editingTaskId = null;

let toastTimer = null;


/* =========================
   DATE SETUP
========================= */

function getTodayString() {

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


dueDate.min =
    getTodayString();


/* =========================
   LOCAL STORAGE
========================= */

function loadTasks() {

    try {

        const storedTasks =
            localStorage.getItem(
                "cloudTaskTasks"
            );

        if (!storedTasks) {

            return [];

        }


        const parsedTasks =
            JSON.parse(
                storedTasks
            );


        if (!Array.isArray(parsedTasks)) {

            return [];

        }


        return parsedTasks;

    } catch (error) {

        console.error(
            "Unable to load tasks:",
            error
        );

        return [];

    }
}


function saveTasks() {

    try {

        localStorage.setItem(
            "cloudTaskTasks",
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error(
            "Unable to save tasks:",
            error
        );

        showToast(
            "Unable to save task data.",
            "!"
        );

    }
}


/* =========================
   TOAST
========================= */

function showToast(
    message,
    icon = "✓"
) {

    toastMessage.textContent =
        message;

    toastIcon.textContent =
        icon;


    toast.classList.add(
        "show"
    );


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );
}


/* =========================
   FORM VALIDATION
========================= */

function validateForm() {

    const title =
        taskTitle.value.trim();

    const selectedSubject =
        subject.value;

    const selectedPriority =
        priority.value;

    const selectedDate =
        dueDate.value;


    if (!title) {

        showToast(
            "Please enter a task title.",
            "!"
        );

        taskTitle.focus();

        return false;

    }


    if (title.length < 3) {

        showToast(
            "Task title must contain at least 3 characters.",
            "!"
        );

        taskTitle.focus();

        return false;

    }


    if (!selectedSubject) {

        showToast(
            "Please select a subject.",
            "!"
        );

        subject.focus();

        return false;

    }


    if (!selectedPriority) {

        showToast(
            "Please select a priority.",
            "!"
        );

        priority.focus();

        return false;

    }


    if (!selectedDate) {

        showToast(
            "Please select a due date.",
            "!"
        );

        dueDate.focus();

        return false;

    }


    if (
        selectedDate <
        getTodayString()
    ) {

        dateError.textContent =
            "Due date cannot be in the past.";

        showToast(
            "Please select today or a future date.",
            "!"
        );

        dueDate.focus();

        return false;

    }


    dateError.textContent = "";

    return true;
}


/* =========================
   ADD / EDIT TASK
========================= */

taskForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        if (!validateForm()) {

            return;

        }


        const title =
            taskTitle.value.trim();

        const selectedSubject =
            subject.value;

        const selectedPriority =
            priority.value;

        const selectedDate =
            dueDate.value;


        /* EDIT EXISTING TASK */

        if (editingTaskId) {

            tasks =
                tasks.map(
                    function (task) {

                        if (
                            task.id ===
                            editingTaskId
                        ) {

                            return {

                                ...task,

                                title: title,

                                subject:
                                    selectedSubject,

                                priority:
                                    selectedPriority,

                                dueDate:
                                    selectedDate

                            };

                        }


                        return task;

                    }
                );


            saveTasks();

            showToast(
                "Task updated successfully."
            );


            resetForm();

            render();

            return;
        }


        /* CREATE NEW TASK */

        const newTask = {

            id:
                crypto.randomUUID
                    ? crypto.randomUUID()
                    : Date.now().toString(),

            title: title,

            subject:
                selectedSubject,

            priority:
                selectedPriority,

            dueDate:
                selectedDate,

            completed: false,

            createdAt:
                new Date().toISOString()

        };


        tasks.unshift(
            newTask
        );


        saveTasks();


        resetForm();


        showToast(
            "Task added successfully."
        );


        render();

    }
);


/* =========================
   RESET FORM
========================= */

function resetForm() {

    taskForm.reset();

    priority.value =
        "Medium";

    dueDate.min =
        getTodayString();

    editingTaskId =
        null;


    formHeading.textContent =
        "Add New Task";


    formDescription.textContent =
        "Create an academic task";


    submitButton.innerHTML =
        "<span>＋</span> Add Task";


    cancelEdit.classList.add(
        "hidden"
    );


    titleCounter.textContent =
        "0 / 100";


    dateError.textContent = "";

}


/* =========================
   EDIT TASK
========================= */

function editTask(id) {

    const task =
        tasks.find(
            function (item) {

                return item.id === id;

            }
        );


    if (!task) {

        return;

    }


    editingTaskId =
        task.id;


    taskTitle.value =
        task.title;

    subject.value =
        task.subject;

    priority.value =
        task.priority;

    dueDate.value =
        task.dueDate;


    formHeading.textContent =
        "Edit Task";


    formDescription.textContent =
        "Update your academic task";


    submitButton.innerHTML =
        "<span>✓</span> Update Task";


    cancelEdit.classList.remove(
        "hidden"
    );


    updateTitleCounter();


    taskTitle.focus();

}


/* =========================
   CANCEL EDIT
========================= */

cancelEdit.addEventListener(
    "click",
    function () {

        resetForm();

    }
);


/* =========================
   RENDER
========================= */

function render() {

    updateStatistics();

    renderTaskList();

}


/* =========================
   FILTER
========================= */

function getFilteredTasks() {

    const searchTerm =
        searchInput.value
            .trim()
            .toLowerCase();


    const selectedSubject =
        filterSubject.value;


    const selectedStatus =
        filterStatus.value;


    return tasks.filter(
        function (task) {

            const matchesSearch =
                task.title
                    .toLowerCase()
                    .includes(
                        searchTerm
                    );


            const matchesSubject =
                selectedSubject ===
                    "All" ||
                task.subject ===
                    selectedSubject;


            const matchesStatus =
                selectedStatus ===
                    "All" ||

                (
                    selectedStatus ===
                        "Completed" &&
                    task.completed
                ) ||

                (
                    selectedStatus ===
                        "Pending" &&
                    !task.completed
                );


            return (
                matchesSearch &&
                matchesSubject &&
                matchesStatus
            );

        }
    );
}


/* =========================
   RENDER TASK LIST
========================= */

function renderTaskList() {

    const filteredTasks =
        getFilteredTasks();


    taskList.innerHTML = "";


    if (
        filteredTasks.length === 0
    ) {

        emptyState.style.display =
            "block";

        return;

    }


    emptyState.style.display =
        "none";


    filteredTasks.forEach(
        function (task) {

            const element =
                createTaskElement(
                    task
                );

            taskList.appendChild(
                element
            );

        }
    );

}


/* =========================
   TASK ELEMENT
========================= */

function createTaskElement(task) {

    const article =
        document.createElement(
            "article"
        );


    const dateStatus =
        getDateStatus(
            task.dueDate
        );


    article.className =
        "task-item";


    if (task.completed) {

        article.classList.add(
            "completed"
        );

    }


    if (
        !task.completed &&
        dateStatus.type === "overdue"
    ) {

        article.classList.add(
            "overdue"
        );

    }


    if (
        !task.completed &&
        dateStatus.type === "today"
    ) {

        article.classList.add(
            "today"
        );

    }


    /* MAIN */

    const main =
        document.createElement(
            "div"
        );

    main.className =
        "task-main";


    /* CHECKBOX */

    const checkbox =
        document.createElement(
            "input"
        );

    checkbox.type =
        "checkbox";

    checkbox.className =
        "task-checkbox";

    checkbox.checked =
        task.completed;


    checkbox.setAttribute(
        "aria-label",
        `Mark ${task.title} as completed`
    );


    checkbox.addEventListener(
        "change",
        function () {

            toggleTask(
                task.id
            );

        }
    );


    /* CONTENT */

    const content =
        document.createElement(
            "div"
        );


    const title =
        document.createElement(
            "div"
        );

    title.className =
        "task-title";

    title.textContent =
        task.title;


    const meta =
        document.createElement(
            "div"
        );

    meta.className =
        "task-meta";


    /* SUBJECT */

    const subjectBadge =
        document.createElement(
            "span"
        );

    subjectBadge.className =
        "badge";

    subjectBadge.textContent =
        task.subject;


    /* PRIORITY */

    const priorityBadge =
        document.createElement(
            "span"
        );

    priorityBadge.className =
        `badge priority-${task.priority.toLowerCase()}`;

    priorityBadge.textContent =
        task.priority;


    /* DATE */

    const dateBadge =
        document.createElement(
            "span"
        );

    dateBadge.className =
        "badge";


    if (!task.completed) {

        dateBadge.classList.add(
            dateStatus.type
        );

    }


    dateBadge.textContent =
        dateStatus.label;


    meta.appendChild(
        subjectBadge
    );

    meta.appendChild(
        priorityBadge
    );

    meta.appendChild(
        dateBadge
    );


    content.appendChild(
        title
    );

    content.appendChild(
        meta
    );


    main.appendChild(
        checkbox
    );

    main.appendChild(
        content
    );


    /* ACTIONS */

    const actions =
        document.createElement(
            "div"
        );

    actions.className =
        "task-actions";


    /* EDIT BUTTON */

    const editButton =
        document.createElement(
            "button"
        );

    editButton.type =
        "button";

    editButton.className =
        "task-action";

    editButton.textContent =
        "✏️";

    editButton.setAttribute(
        "aria-label",
        `Edit ${task.title}`
    );


    editButton.addEventListener(
        "click",
        function () {

            editTask(
                task.id
            );

        }
    );


    /* DELETE BUTTON */

    const deleteButton =
        document.createElement(
            "button"
        );

    deleteButton.type =
        "button";

    deleteButton.className =
        "task-action delete";

    deleteButton.textContent =
        "🗑️";

    deleteButton.setAttribute(
        "aria-label",
        `Delete ${task.title}`
    );


    deleteButton.addEventListener(
        "click",
        function () {

            deleteTask(
                task.id
            );

        }
    );


    actions.appendChild(
        editButton
    );

    actions.appendChild(
        deleteButton
    );


    article.appendChild(
        main
    );

    article.appendChild(
        actions
    );


    return article;
}


/* =========================
   DATE STATUS
========================= */

function getDateStatus(
    dateString
) {

    const today =
        getTodayString();


    if (dateString < today) {

        return {

            type: "overdue",

            label:
                `Overdue • ${formatDate(dateString)}`

        };

    }


    if (dateString === today) {

        return {

            type: "today",

            label:
                `Due Today`

        };

    }


    return {

        type: "upcoming",

        label:
            `Due ${formatDate(dateString)}`

    };
}


/* =========================
   FORMAT DATE
========================= */

function formatDate(
    dateString
) {

    const date =
        new Date(
            dateString +
            "T00:00:00"
        );


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "No date";

    }


    return date.toLocaleDateString(
        undefined,
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}


/* =========================
   TOGGLE TASK
========================= */

function toggleTask(id) {

    tasks =
        tasks.map(
            function (task) {

                if (
                    task.id === id
                ) {

                    return {

                        ...task,

                        completed:
                            !task.completed

                    };

                }


                return task;

            }
        );


    saveTasks();

    render();


    const task =
        tasks.find(
            item =>
                item.id === id
        );


    if (task?.completed) {

        showToast(
            "Task completed! 🎉"
        );

    } else {

        showToast(
            "Task marked as pending."
        );

    }

}


/* =========================
   DELETE TASK
========================= */

function deleteTask(id) {

    const task =
        tasks.find(
            item =>
                item.id === id
        );


    if (!task) {

        return;

    }


    const confirmed =
        confirm(
            `Delete "${task.title}"?`
        );


    if (!confirmed) {

        return;

    }


    tasks =
        tasks.filter(
            item =>
                item.id !== id
        );


    saveTasks();

    render();


    showToast(
        "Task deleted.",
        "✓"
    );

}


/* =========================
   CLEAR COMPLETED
========================= */

clearCompleted.addEventListener(
    "click",
    function () {

        const completedCount =
            tasks.filter(
                task =>
                    task.completed
            ).length;


        if (
            completedCount === 0
        ) {

            showToast(
                "There are no completed tasks.",
                "!"
            );

            return;

        }


        const confirmed =
            confirm(
                `Remove ${completedCount} completed task(s)?`
            );


        if (!confirmed) {

            return;

        }


        tasks =
            tasks.filter(
                task =>
                    !task.completed
            );


        saveTasks();

        render();


        showToast(
            "Completed tasks cleared."
        );

    }
);


/* =========================
   STATISTICS
========================= */

function updateStatistics() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            task =>
                task.completed
        ).length;


    const pending =
        total - completed;


    const rate =
        total === 0
            ? 0
            : Math.round(
                (
                    completed /
                    total
                ) * 100
            );


    totalTasks.textContent =
        total;


    pendingTasks.textContent =
        pending;


    completedTasks.textContent =
        completed;


    completionRate.textContent =
        `${rate}%`;


    progressBar.style.width =
        `${rate}%`;


    progressPercentage.textContent =
        `${rate}%`;


    taskSummary.textContent =
        `${total} ${
            total === 1
                ? "task"
                : "tasks"
        }`;
}


/* =========================
   TITLE COUNTER
========================= */

function updateTitleCounter() {

    const length =
        taskTitle.value.length;


    titleCounter.textContent =
        `${length} / 100`;


    if (length >= 90) {

        titleCounter.style.color =
            "var(--red)";

    } else {

        titleCounter.style.color =
            "";

    }
}


taskTitle.addEventListener(
    "input",
    updateTitleCounter
);


/* =========================
   DATE VALIDATION
========================= */

dueDate.addEventListener(
    "change",
    function () {

        if (
            dueDate.value &&
            dueDate.value <
                getTodayString()
        ) {

            dateError.textContent =
                "Due date cannot be in the past.";

        } else {

            dateError.textContent =
                "";

        }

    }
);


/* =========================
   SEARCH & FILTER
========================= */

searchInput.addEventListener(
    "input",
    renderTaskList
);


filterSubject.addEventListener(
    "change",
    renderTaskList
);


filterStatus.addEventListener(
    "change",
    renderTaskList
);


/* =========================
   DARK MODE
========================= */

function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            "cloudTaskTheme"
        );


    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

        themeToggle.textContent =
            "☀️";

    } else {

        themeToggle.textContent =
            "🌙";

    }
}


themeToggle.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const isDark =
            document.body.classList.contains(
                "dark"
            );


        localStorage.setItem(
            "cloudTaskTheme",
            isDark
                ? "dark"
                : "light"
        );


        themeToggle.textContent =
            isDark
                ? "☀️"
                : "🌙";

    }
);


/* =========================
   INITIALIZATION
========================= */

loadTheme();

updateTitleCounter();

render();

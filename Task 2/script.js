document.addEventListener("DOMContentLoaded", () => {
  // --- Contact Form Validation ---
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    formSuccess.hidden = true;

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter your full name (at least 2 characters).";
      isValid = false;
    } else {
      nameError.textContent = "";
    }

    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    } else {
      emailError.textContent = "";
    }

    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters long.";
      isValid = false;
    } else {
      messageError.textContent = "";
    }

    if (isValid) {
      formSuccess.hidden = false;
      form.reset();
    }
  });

  // --- Dynamic To-Do List ---
  const todoInput = document.getElementById("todoInput");
  const addTodoBtn = document.getElementById("addTodoBtn");
  const todoList = document.getElementById("todoList");
  const emptyState = document.getElementById("emptyState");

  function updateEmptyState() {
    emptyState.style.display = todoList.children.length === 0 ? "block" : "none";
  }

  function addTask() {
    const text = todoInput.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.className = "todo-item";

    const span = document.createElement("span");
    span.textContent = text;
    span.title = "Click to toggle complete";
    span.addEventListener("click", () => li.classList.toggle("completed"));

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Remove";
    delBtn.addEventListener("click", () => {
      li.remove();
      updateEmptyState();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    todoList.appendChild(li);
    todoInput.value = "";
    updateEmptyState();
  }

  addTodoBtn.addEventListener("click", addTask);
  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });

  updateEmptyState();
});

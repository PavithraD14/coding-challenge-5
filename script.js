function todoFunctionality(){
    const input = document.getElementById("taskInput");
    const todolist = document.getElementById("taskList");

    if(input.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center ";

    const taskText = document.createElement("span");
    taskText.innerText = input.value;

   const editBtn = document.createElement("button");
   editBtn.innerHTML = "Edit";
   editBtn.className = "edit-btn";

    editBtn.addEventListener("click", () => {
    const newText = prompt("Edit your task:", taskText.innerText);

    if(newText !== null && newText.trim() !== ""){
        taskText.innerText = newText;
    }
});

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    const btnContainer = document.createElement("div");
    btnContainer.style.display = "flex";
    btnContainer.style.gap = "20px";

    
    btnContainer.appendChild(deleteBtn);
    btnContainer.appendChild(editBtn);

    li.appendChild(taskText);
    li.appendChild(btnContainer);

    todolist.appendChild(li);

    input.value = "";
}
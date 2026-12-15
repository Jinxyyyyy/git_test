const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const taskList = document.querySelector("#tasks");
const message = document.querySelector("#message");

async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

async function loadTasks() {
  const tasks = await request("/api/tasks");
  taskList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.classList.toggle("done", task.done);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as ${task.done ? "not done" : "done"}`);
    checkbox.addEventListener("change", () => updateTask(task.id, "PATCH"));

    const title = document.createElement("span");
    title.textContent = task.title;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${task.title}`);
    remove.addEventListener("click", () => updateTask(task.id, "DELETE"));

    item.append(checkbox, title, remove);
    taskList.append(item);
  }
}

async function updateTask(id, method) {
  try {
    await request(`/api/tasks/${id}`, { method });
    await loadTasks();
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
    try {
      await loadTasks();
    } catch (refreshError) {
      message.textContent += ` Refresh failed: ${refreshError.message}`;
    }
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await request("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: titleInput.value }),
    });
    titleInput.value = "";
    await loadTasks();
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
  }
});

loadTasks().catch((error) => { message.textContent = error.message; });

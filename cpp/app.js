const weeks = [6, 7, 8, 9, 10, 11];

let tasks = [];
let selectedId = "";

const taskList = document.querySelector("#task-list");
const taskSearch = document.querySelector("#task-search");
const taskWeek = document.querySelector("#task-week");
const taskNumber = document.querySelector("#task-number");
const solutionCode = document.querySelector("#solution-code");
const siteCount = document.querySelector("#site-count");
const loadError = document.querySelector("#load-error");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function compareTaskIds(first, second) {
  const firstParts = first.match(/^(\d+)\.(\d+)(.*)$/);
  const secondParts = second.match(/^(\d+)\.(\d+)(.*)$/);

  if (!firstParts || !secondParts) return first.localeCompare(second);

  const firstGroup = Number(firstParts[1]);
  const secondGroup = Number(secondParts[1]);
  if (firstGroup !== secondGroup) return firstGroup - secondGroup;

  const firstNumber = Number(firstParts[2]);
  const secondNumber = Number(secondParts[2]);
  if (firstNumber !== secondNumber) return firstNumber - secondNumber;

  return firstParts[3].localeCompare(secondParts[3]);
}

function renderTaskList() {
  taskList.replaceChildren();
  const search = taskSearch.value.trim().toLowerCase();
  const filtered = tasks.filter((task) => task.id.toLowerCase().includes(search));

  for (const week of weeks) {
    const weekTasks = filtered.filter((task) => task.week === week);
    if (weekTasks.length === 0) continue;

    const group = makeElement("section", "week-group");
    group.appendChild(makeElement("h2", "week-label", `${week}. hét`));

    for (const task of weekTasks) {
      const button = makeElement("button", "task-button", task.id);
      button.type = "button";
      button.dataset.task = task.id;
      button.setAttribute("aria-current", task.id === selectedId ? "page" : "false");
      if (task.id === selectedId) button.classList.add("selected");
      group.appendChild(button);
    }

    taskList.appendChild(group);
  }

  if (filtered.length === 0) {
    taskList.appendChild(makeElement("p", "notice", "Nincs ilyen feladat."));
  }
}

function selectTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  selectedId = task.id;
  taskWeek.textContent = `${task.week}. hét`;
  taskNumber.textContent = task.id;
  solutionCode.textContent = task.code;
  renderTaskList();
}

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-task]");
  if (button) selectTask(button.dataset.task);
});

taskSearch.addEventListener("input", renderTaskList);

fetch("solutions.json")
  .then((response) => {
    if (!response.ok) throw new Error("A megoldások betöltése nem sikerült.");
    return response.json();
  })
  .then((data) => {
    tasks = Object.entries(data)
      .map(([id, solution]) => ({ id, week: solution.week, code: solution.code }))
      .sort((first, second) => first.week - second.week || compareTaskIds(first.id, second.id));

    siteCount.textContent = `${tasks.length} megoldás`;
    if (tasks.length > 0) selectTask(tasks[0].id);
  })
  .catch(() => {
    siteCount.textContent = "Nem sikerült betölteni";
    loadError.textContent = "A megoldások betöltése nem sikerült. Nyisd meg az oldalt webszerverről.";
    loadError.hidden = false;
  });

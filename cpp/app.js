const weeks = [6, 7, 8, 9, 10, 11];

let tasks = [];
let selectedId = "";
let changeTimer = 0;

const taskList = document.querySelector("#task-list");
const taskSearch = document.querySelector("#task-search");
const taskWeek = document.querySelector("#task-week");
const taskNumber = document.querySelector("#task-number");
const solutionCode = document.querySelector("#solution-code");
const siteCount = document.querySelector("#site-count");
const loadError = document.querySelector("#load-error");
const keywords = new Set(["break", "case", "catch", "class", "const", "continue", "default", "delete", "do", "else", "false", "for", "if", "namespace", "new", "private", "public", "return", "static", "struct", "switch", "true", "try", "using", "while"]);
const types = new Set(["auto", "bool", "char", "double", "float", "int", "long", "short", "signed", "size_t", "string", "unsigned", "void"]);

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function escapeHtml(text) {
  return text.replace(/[&<>]/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    return "&gt;";
  });
}

function getTokenClass(token) {
  if (token.startsWith("#")) return "preprocessor";
  if (token.startsWith("//") || token.startsWith("/*")) return "comment";
  if (token.startsWith("\"") || token.startsWith("'")) return "string";
  if (keywords.has(token)) return "keyword";
  if (types.has(token)) return "type";
  if (/^\d/.test(token)) return "number";
  if (/^[a-zA-Z_]\w*$/.test(token)) return "function";
  return "operator";
}

function highlightCode(code) {
  const pattern = /#[ \t]*[a-zA-Z_][^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'|\b(?:break|case|catch|class|const|continue|default|delete|do|else|false|for|if|namespace|new|private|public|return|static|struct|switch|true|try|using|while)\b|\b(?:auto|bool|char|double|float|int|long|short|signed|size_t|string|unsigned|void)\b|\b[a-zA-Z_]\w*(?=\s*\()|\b\d+(?:\.\d+)?\b|::|<<|>>|==|!=|<=|>=|&&|\|\||\+\+|--|[=+\-*\/%<>!&|^~?:]/g;
  let result = "";
  let lastIndex = 0;

  for (const match of code.matchAll(pattern)) {
    result += escapeHtml(code.slice(lastIndex, match.index));
    const token = match[0];
    result += `<span class="token-${getTokenClass(token)}">${escapeHtml(token)}</span>`;
    lastIndex = match.index + token.length;
  }

  return result + escapeHtml(code.slice(lastIndex));
}

function animateSolution() {
  window.clearTimeout(changeTimer);
  solutionCode.classList.remove("is-changing");
  void solutionCode.offsetWidth;
  solutionCode.classList.add("is-changing");
  changeTimer = window.setTimeout(() => solutionCode.classList.remove("is-changing"), 180);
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

  const changed = selectedId && selectedId !== task.id;
  selectedId = task.id;
  taskWeek.textContent = `${task.week}. hét`;
  taskNumber.textContent = task.id;
  solutionCode.innerHTML = highlightCode(task.code);
  if (changed) animateSolution();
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

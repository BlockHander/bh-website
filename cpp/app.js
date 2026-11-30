const weekNames = {
  6: "Practice 06 · C++ intro",
  7: "Practice 07 · Files",
  8: "Practice 08 · Functions and vectors",
  9: "Practice 09 · String streams",
  10: "Practice 10 · Structs",
  11: "Practice 11 · Structs and maps",
};

let tasks = [];
let solutions = {};
let selectedTask = null;
let selectedCase = 0;

const taskList = document.querySelector("#task-list");
const taskSearch = document.querySelector("#task-search");
const caseList = document.querySelector("#case-list");
const testContent = document.querySelector("#test-content");
const noSamples = document.querySelector("#no-samples");
const testInput = document.querySelector("#test-input");
const expectedOutput = document.querySelector("#expected-output");
const yourOutput = document.querySelector("#your-output");
const checkResult = document.querySelector("#check-result");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderTaskList() {
  taskList.replaceChildren();
  const search = taskSearch.value.trim().toLowerCase();
  const filtered = tasks.filter((task) => {
    const text = `${task.id} ${task.title} ${task.description}`.toLowerCase();
    return text.includes(search);
  });

  for (const week of [...new Set(filtered.map((task) => task.week))]) {
    const group = makeElement("section", "week-group");
    group.appendChild(makeElement("h2", "week-label", weekNames[week] || `Practice ${week}`));

    for (const task of filtered.filter((item) => item.week === week)) {
      const button = makeElement("button", "task-button");
      button.type = "button";
      button.dataset.task = task.id;
      button.setAttribute("aria-current", task.id === selectedTask.id ? "page" : "false");
      if (task.id === selectedTask.id) button.classList.add("selected");

      button.appendChild(makeElement("span", "task-id", task.id));
      button.appendChild(makeElement("span", "task-title-small", task.title));
      button.appendChild(makeElement("span", "case-total", String(task.cases.length)));
      group.appendChild(button);
    }
    taskList.appendChild(group);
  }

  if (filtered.length === 0) {
    taskList.appendChild(makeElement("p", "notice", "No matching exercises."));
  }
}

function renderCaseList() {
  caseList.replaceChildren();
  if (selectedTask.cases.length === 0) {
    caseList.hidden = true;
    testContent.hidden = true;
    noSamples.hidden = false;
    document.querySelector("#case-note").hidden = true;
    return;
  }

  noSamples.hidden = true;
  testContent.hidden = false;
  caseList.hidden = false;

  selectedTask.cases.forEach((test, index) => {
    const button = makeElement("button", "case-button", `Case ${test.id}`);
    button.type = "button";
    button.dataset.case = String(index);
    button.setAttribute("aria-pressed", String(index === selectedCase));
    if (index === selectedCase) button.classList.add("active");
    caseList.appendChild(button);
  });

  renderSelectedCase();
}

function renderSelectedCase() {
  const test = selectedTask.cases[selectedCase];
  if (!test) return;
  const note = document.querySelector("#case-note");
  note.hidden = !test.note;
  note.textContent = test.note || "";
  testInput.textContent = test.input;
  expectedOutput.textContent = test.output;
  yourOutput.value = "";
  checkResult.textContent = "Enter your output, then compare.";
  checkResult.className = "";
}

function renderComparison() {
  const solution = solutions[selectedTask.id];
  const reference = solution.reference;
  document.querySelector("#our-code").textContent = solution.code;

  const summary = document.querySelector("#comparison-summary");
  const title = document.querySelector("#reference-title");
  const language = document.querySelector("#reference-language");
  const path = document.querySelector("#reference-path");
  const code = document.querySelector("#reference-code");
  const whyList = document.querySelector("#why-list");
  whyList.replaceChildren();

  let reasons;
  if (reference) {
    const direct = reference.kind === "direct";
    summary.textContent = direct
      ? "Direct match: this file in your course folder solves the same exercise."
      : "Related example: this course file shows a similar technique, but solves a different task.";
    title.textContent = reference.label;
    language.textContent = reference.language;
    path.textContent = reference.path;
    code.textContent = reference.code;
    reasons = reference.why;
  } else {
    summary.textContent = "No matching earlier solution was found in the folder you shared. This view shows our code and the lecture topic it follows.";
    title.textContent = "No matching source file";
    language.textContent = "Course note";
    path.textContent = `Week ${solution.week}`;
    code.textContent = solution.lesson;
    reasons = [
      "There is no direct code comparison for this exercise in the supplied folder.",
      `The solution follows the week ${solution.week} material: ${solution.lesson}`,
    ];
  }

  for (const reason of reasons) {
    whyList.appendChild(makeElement("li", "", reason));
  }
}

function renderTask() {
  document.querySelector("#task-week").textContent = weekNames[selectedTask.week] || `Practice ${selectedTask.week}`;
  document.querySelector("#task-number").textContent = selectedTask.id;
  document.querySelector("#task-title").textContent = selectedTask.title;
  document.querySelector("#task-description").textContent = selectedTask.description;
  document.querySelector("#task-sample-count").textContent = selectedTask.cases.length
    ? `${selectedTask.cases.length} sample ${selectedTask.cases.length === 1 ? "case" : "cases"}`
    : "No public samples";
  renderTaskList();
  renderCaseList();
  renderComparison();
}

function compareOutput() {
  const test = selectedTask.cases[selectedCase];
  if (!test) return;
  const clean = (text) => text.trim().split(/\s+/).filter(Boolean).join(" ");
  const matches = clean(yourOutput.value) === clean(test.output);
  checkResult.textContent = matches ? "Correct — the output matches." : "Different — compare the values and try again.";
  checkResult.className = matches ? "pass" : "fail";
}

function setTab(name) {
  for (const button of document.querySelectorAll(".tab")) {
    const active = button.dataset.tab === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  }
  document.querySelector("#tests-panel").hidden = name !== "tests";
  document.querySelector("#compare-panel").hidden = name !== "compare";
}

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-task]");
  if (!button) return;
  selectedTask = tasks.find((task) => task.id === button.dataset.task);
  selectedCase = 0;
  renderTask();
});

taskSearch.addEventListener("input", renderTaskList);

caseList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-case]");
  if (!button) return;
  selectedCase = Number(button.dataset.case);
  renderCaseList();
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => setTab(button.dataset.tab));
});

document.querySelector("#check-output").addEventListener("click", compareOutput);
document.querySelector("#clear-output").addEventListener("click", () => {
  yourOutput.value = "";
  checkResult.textContent = "Enter your output, then compare.";
  checkResult.className = "";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    taskSearch.focus();
  }
});

Promise.all([fetch("tests.json"), fetch("solutions.json")])
  .then(async ([testsResponse, solutionsResponse]) => {
    if (!testsResponse.ok || !solutionsResponse.ok) throw new Error("Could not load local data files.");
    const testData = await testsResponse.json();
    solutions = await solutionsResponse.json();
    tasks = testData.tasks;
    const caseCount = tasks.reduce((sum, task) => sum + task.cases.length, 0);
    document.querySelector("#site-count").textContent = `${tasks.length} exercises · ${caseCount} sample cases`;
    selectedTask = tasks[0];
    renderTask();
  })
  .catch(() => {
    document.querySelector("#site-count").textContent = "Could not load test data";
    document.querySelector("#task-title").textContent = "Open this folder through a local web server.";
    document.querySelector("#task-description").textContent = "The test and solution data are stored beside this page.";
  });

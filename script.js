// Завдання 1: Валідація форми регулярними виразами (Варіант 4 -> рядки 1, 5, 6, 7, 8 таблиці 2)
const form = document.getElementById("data-form");
const resultBox = document.getElementById("result-box");
const resultList = document.getElementById("result-list");

const validators = {
  pib: {
    label: "ПІБ",
    regex: /^[А-ЯІЇЄҐ][а-яіїєґ'’]+\s[А-ЯІЇЄҐ]\.\s?[А-ЯІЇЄҐ]\.$/
  },
  idcard: {
    label: "ID-card",
    regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
  },
  faculty: {
    label: "Факультет",
    regex: /^[А-ЯІЇЄҐA-Z]{4}$/i
  },
  birthdate: {
    label: "Дата народж.",
    regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/
  },
  address: {
    label: "Адреса",
    regex: /^м\.\s\d{6}$/
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let hasErrors = false;
  const collected = [];

  Object.keys(validators).forEach((key) => {
    const input = document.getElementById(key);
    const row = form.querySelector(`.field-row[data-field="${key}"]`);
    const value = input.value.trim();
    const isValid = validators[key].regex.test(value);

    if (!isValid) {
      row.classList.add("error");
      hasErrors = true;
    } else {
      row.classList.remove("error");
      collected.push({ label: validators[key].label, value });
    }
  });

  if (hasErrors) {
    resultBox.hidden = true;
    resultList.innerHTML = "";
    return;
  }

  resultList.innerHTML = "";
  collected.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.label}: ${item.value}`;
    resultList.appendChild(li);
  });
  resultBox.hidden = false;

  const popup = window.open("", "ValidatedData", "width=420,height=280");
  if (popup) {
    const itemsHtml = collected
      .map((item) => `<li><strong>${item.label}:</strong> ${item.value}</li>`)
      .join("");
    popup.document.write(`
      <!DOCTYPE html>
      <html lang="uk">
      <head><meta charset="UTF-8"><title>Введені дані</title></head>
      <body style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Перевірені дані (Варіант 4)</h2>
        <ul>${itemsHtml}</ul>
      </body>
      </html>
    `);
    popup.document.close();
  }
});

// Завдання 2: Таблиця 6x6 (1..36), події на клітинці з номером варіанта (4)
const VARIANT_CELL = 4;
const SIZE = 6;
const gridContainer = document.getElementById("grid-container");
const colorPicker = document.getElementById("color-picker");

function getRandomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 80%, 65%)`;
}

function buildGrid() {
  const table = document.createElement("table");
  table.className = "grid-6x6";
  const cellsByCoord = {};

  let num = 1;
  for (let r = 0; r < SIZE; r++) {
    const tr = document.createElement("tr");
    for (let c = 0; c < SIZE; c++) {
      const td = document.createElement("td");
      const currentNum = num++;
      td.textContent = currentNum;
      cellsByCoord[`${r}-${c}`] = td;

      if (currentNum === VARIANT_CELL) {
        td.addEventListener("mouseover", () => {
          td.style.backgroundColor = getRandomColor();
        });

        td.addEventListener("click", () => {
          td.style.backgroundColor = colorPicker.value;
        });

        td.addEventListener("dblclick", () => {
          for (let i = 0; i < SIZE; i++) {
            const antiDiagCell = cellsByCoord[`${i}-${SIZE - 1 - i}`];
            if (antiDiagCell) {
              antiDiagCell.style.backgroundColor = colorPicker.value;
            }
          }
        });
      }

      tr.appendChild(td);
    }
    table.appendChild(tr);
  }

  gridContainer.innerHTML = "";
  gridContainer.appendChild(table);
}

buildGrid();
// Create one multiplication table for a given number.
function generateMultiplicationTable(baseNumber) {
  const rows = [];

  for (let multiplier = 1; multiplier <= 10; multiplier += 1) {
    rows.push(`${baseNumber} x ${multiplier} = ${baseNumber * multiplier}`);
  }

  return rows;
}

// Generate tables from 1 to 9 and create the HTML for each card.
function generateAllTables() {
  const tables = [];

  for (let baseNumber = 1; baseNumber <= 9; baseNumber += 1) {
    const rows = generateMultiplicationTable(baseNumber);
    const rowsHtml = rows.map((row) => `<li>${row}</li>`).join("");

    tables.push(`
      <article class="tables__card">
        <h3 class="tables__card-title">Table de ${baseNumber}</h3>
        <div class="tables__card-content">
          <ul>${rowsHtml}</ul>
        </div>
      </article>
    `);
  }

  return tables.join("");
}

// Insert the generated cards into the tables container.
function renderTables(containerId = "tables-content") {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = `<div class="tables__container">${generateAllTables()}</div>`;
}

// Render tables when the DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
  renderTables();
});

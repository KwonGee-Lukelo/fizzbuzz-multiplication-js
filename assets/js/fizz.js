// Create a reusable function to generate the FizzBuzz sequence.
function generateFizzBuzz(limit = 100) {
  const values = [];

  // Loop from 1 to the chosen limit.
  for (let i = 1; i <= limit; i += 1) {
    if (i % 3 === 0 && i % 5 === 0) {
      values.push("FizzBuzz");
    } else if (i % 3 === 0) {
      values.push("Fizz");
    } else if (i % 5 === 0) {
      values.push("Buzz");
    } else {
      values.push(i);
    }
  }

  return values;
}

// Determine the visual style for each FizzBuzz item.
function getFizzBuzzClassName(value) {
  if (value === "Fizz") {
    return "fizz";
  }

  if (value === "Buzz") {
    return "buzz";
  }

  if (value === "FizzBuzz") {
    return "fizzbuzz";
  }

  return "fizz";
}

// Build the HTML content for the FizzBuzz display.
function renderFizzBuzz(containerId = "fizzbuzz-content") {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  const values = generateFizzBuzz();

  const html = values
    .map((value, index) => {
      const className = getFizzBuzzClassName(value);
      const originalNumber = index + 1;

      return `
        <article class="fizzbuzz__card ${className}">
          <span class="fizzbuzz__value">${value}</span>
          <span class="fizzbuzz__meta">#${originalNumber}</span>
        </article>
      `;
    })
    .join("");

  container.innerHTML = html;
}

// Render the FizzBuzz content once the page has loaded.
document.addEventListener("DOMContentLoaded", () => {
  renderFizzBuzz();
});

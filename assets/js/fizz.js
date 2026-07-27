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

// Build the HTML content for the FizzBuzz display.
function renderFizzBuzz(containerId = "fizzbuzz-content") {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  const values = generateFizzBuzz();

  const html = values
    .map((value) => {
      let className = "fizz";

      if (value === "Buzz") {
        className = "buzz";
      } else if (value === "FizzBuzz") {
        className = "fizzbuzz";
      }

      return `<div class="${className}">${value}</div>`;
    })
    .join("");

  container.innerHTML = html;
}

// Render the FizzBuzz content once the page has loaded.
document.addEventListener("DOMContentLoaded", () => {
  renderFizzBuzz();
});

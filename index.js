/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === Generate a random freelancer ===
function generateFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate = parseFloat(
    (Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min) + PRICE_RANGE.min).toFixed(2)
  );
  return { name, occupation, rate };
}

// === State ===
let freelancers = Array.from({ length: NUM_FREELANCERS }, generateFreelancer);

function calculateAverageRate(freelancersArray) {
  const total = freelancersArray.reduce((sum, f) => sum + f.rate, 0);
  return parseFloat((total / freelancersArray.length).toFixed(2));
}

let averageRate = calculateAverageRate(freelancers);

// === Components ===

// Single freelancer row component
function FreelancerRow(freelancer) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate.toFixed(2)}</td>
  `;
  return row;
}

// Array of freelancer rows component
function FreelancerRows() {
  const fragment = document.createDocumentFragment();
  freelancers.forEach(f => fragment.appendChild(FreelancerRow(f)));
  return fragment;
}

// Average rate component
function AverageRate() {
  const div = document.createElement("div");
  div.id = "AverageRateContainer";
  div.textContent = `Average Hourly Rate: $${averageRate}`;
  return div;
}

// === Render function ===
function render() {
  const app = document.getElementById("app");
  if (!app) {
    console.error("No container with id 'app' found in HTML.");
    return;
  }

  // Build initial HTML structure
  app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <div id="AverageRateContainer"></div>
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Hourly Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;

  // Mount components
  const avgContainer = app.querySelector("#AverageRateContainer");
  if (avgContainer) {
    avgContainer.replaceWith(AverageRate());
  }

  const freelancerTableBody = app.querySelector("#FreelancerRows");
  if (freelancerTableBody) {
    freelancerTableBody.replaceWith(FreelancerRows());
  }
}

// Initial render
render();

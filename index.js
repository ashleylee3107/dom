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

/*
Write a function that returns a freelancer object with a randomly generated name, occupation, and rate according to the provided constants.
*/

/** @returns {Freelancer}*/
function makeFreelancerObject() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}

/*
Initialize a state variable to an array of NUM_FREELANCERS freelancer objects.
 */

const state = [];
for (let i = 0; i < NUM_FREELANCERS; i++) {
  const result = makeFreelancerObject();
  state.push(result);
}

/*
Write a function that returns the average rate of all freelancers in state. 
*/
function avgRate(state) {
  let total = 0;
  for (let i = 0; i < state.length; i++) {
    const result = state[i].rate;
    total += result;
  }
  return total / state.length;
}

/*
Use that function to initialize a state variable which will store the average rate of all freelancers.
*/

const allFreelancerRates = avgRate(state);

/*
Write a component function to represent a single freelancer.
*/
function makeFreelancer(freelancer) {
  const { name, occupation, rate } = freelancer;
  const $freelancer = document.createElement("tr");
  //$freelancer.classList.add("freelancer");

  $freelancer.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>$${rate}</td>
  `;
  return $freelancer;
}

/*
Write a component function to represent an array of freelancers.
*/
function arrFreelancer(state) {
  const $tbody = document.createElement("tbody");

  for (let i = 0; i < state.length; i++) {
    const freelancer = state[i];

    const $row = makeFreelancer(freelancer);

    $tbody.appendChild($row);
  }

  return $tbody;
}

/*
Write a component function to represent the average rate of all freelancers.
*/
function averageRate(state) {
  const $avgRate = document.createElement("p");
  const avg = avgRate(state);

  $avgRate.textContent = `The average rate is ${avg.toFixed(2)}.`;
  return $avgRate;
}

/*
Write and call a render function that will mount the application onto the document.
*/
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = "";

  const $title = document.createElement("h1");
  $title.textContent = "Freelancer Forum";

  const $avg = averageRate(state);

  const $table = document.createElement("table");
  const $thead = document.createElement("thead");
  $thead.innerHTML = `
  <tr>
    <th>NAME</th>
    <th>OCCUPATION</th>
    <th>RATE</th>
  </tr>
  `;
  const $tbody = arrFreelancer(state);

  $table.appendChild($thead);
  $table.appendChild($tbody);

  $app.appendChild($title);
  $app.appendChild($avg);
  $app.appendChild($table);
}

render();

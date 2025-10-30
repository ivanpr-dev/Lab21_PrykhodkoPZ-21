const car = ["Polo", "Volkswagen", "2000"];
let [name, model, year] = car;

function sum(...numbers) {
  return numbers.reduce((acc, number) => acc + number, 0);
}

const person = {
  name: "Igor",
  age: "67",
};
const jobInfo = {
  position: "Engineer",
  company: "UkrAgroTech",
};

const combined = {
  ...person,
  ...jobInfo,
};

console.log(car);
console.log(sum(1, 2, 3, 4, 5, 50, 100435));
console.log(combined);

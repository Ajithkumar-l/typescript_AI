// object letrials
let person: { name: string; age: number; isStudent: boolean } = {
  name: "John",
  age: 25,
  isStudent: true,
};

console.log("Person Object:", person);
console.log("Name:", person.name);
console.log("Age:", person.age);
console.log("Is Student:", person.isStudent);

// acessing object properties with . and []
console.log("Accessing with dot notation:", person.name);
console.log("Accessing with bracket notation:", person["age"]);

// Nested Object
let company: {
  name: string;
  location: string;
  employees: { name: string; position: string }[];
} = {
  name: "Tech Corp",
  location: "New York",
  employees: [
    { name: "Alice", position: "Developer" },
    { name: "Bob", position: "Designer" },
  ],
};

// Accessing nested object properties
console.log("Accessing with dot notation:", company.employees[0].name);
console.log("Accessing with bracket notation:", company["employees"][1]["position"]);

console.log("Company Object:", company);
console.log("Company Name:", company.name);
console.log("Location:", company.location);
console.log("Employees:");
company.employees.forEach((employee) => {
  console.log(` - ${employee.name} (${employee.position})`);
});

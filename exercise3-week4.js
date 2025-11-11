// TODO: Create a global variable called globalCount

let globalCount = 10; 


 // TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 5;
  console.log("Inside demonstrateLocalScope:");
  console.log("Local Count:", localCount);
  console.log("Global Count (accessible here):", globalCount);
}

demonstrateLocalScope();


// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  globalCount += 5;
  let localCount = 20;

  console.log("\nInside modifyVariables:");
  console.log("Modified Global Count:", globalCount);
  console.log("Local Count inside function:", localCount);
}

modifyVariables();



// TODO: Create a Student constructor function
function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;
  this.introduce = function () {
    console.log(`Hi, I'm ${this.name}, studying ${this.course}.`);
  };
}
// TODO: Create several student instances
let student1 = new Student("Nokulunga", 22, "Biology");
let student2 = new Student("Thabo", 21, "Computer Science");
let student3 = new Student("Ayanda", 23, "Chemistry");

// Demonstrate their methods
console.log("\n=== Student Introductions ===");
student1.introduce();
student2.introduce();
student3.introduce();



// TODO: Create an object literal with nested properties
let university = {
  name: "University of Cape Town",
  location: "Cape Town",
  departments: {
    science: {
      head: "Dr. Mkhize",
      courses: ["Biology", "Chemistry", "Physics"],
    },
    arts: {
      head: "Prof. Dlamini",
      courses: ["History", "Philosophy", "Literature"],
    },
  },
  getInfo: function () {
    console.log(`Welcome to ${this.name}, located in ${this.location}.`);
  },
};

// Display object information
console.log("\n=== University Info ===");
university.getInfo();
console.log("Science Department Head:", university.departments.science.head);
console.log("Arts Courses:", university.departments.arts.courses);

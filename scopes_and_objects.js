// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function showLocalScope() {
    let localCount = 5; // local variable

    console.log("Inside function:");
    console.log("Local Count:", localCount);
    console.log("Global Count:", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    let localCount = 10;

    globalCount += 1;
    localCount += 1;

    console.log("Modified Global Count:", globalCount);
    console.log("Modified Local Count:", localCount);
}

// Call the functions
showLocalScope();
modifyVariables();


// TODO: Create a Student constructor function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;

    this.introduce = function () {
        console.log(
            `Hi, my name is ${this.name}. I am ${this.age} years old and I study ${this.course}.`
        );
    };
}

// TODO: Create several student instances
const student1 = new Student("Khanya", 22, "JavaScript");
const student2 = new Student("Sarah", 20, "Web Development");
const student3 = new Student("John", 21, "Computer Science");

student1.introduce();
student2.introduce();
student3.introduce();


// TODO: Create an object literal with nested properties
const school = {
    name: "Code Academy",

    address: {
        city: "Cape Town",
        province: "Western Cape"
    },

    courses: {
        frontend: "HTML, CSS, JavaScript",
        backend: "Node.js"
    }
};

console.log(school);
console.log("City:", school.address.city);
console.log("Frontend Course:", school.courses.frontend);
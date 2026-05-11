class Employee {
    constructor(emp_id, name, age, department, salary, doj) {
        this.emp_id = emp_id;
        this.name = name;
        this.age = age;
        this.department = department;
        this.salary = salary;
        this.date_of_joining = doj;
    }
}

class EmployeeManager {
    constructor() {
        this.employees = [];
    }

    add_emp(id, name, age, dept, salary, doj) {
        if (this.employees.some(emp => emp.emp_id === id)) {
            return "Employee ID already exists";
        }

        this.employees.push(new Employee(id, name, age, dept, salary, doj));
        return "Employee added";
    }

    get_all_employees() {
        return this.employees;
    }

    search_emp(id = null, name = null) {
        return this.employees.find(emp =>
            (id && emp.emp_id === id) ||
            (name && emp.name.toLowerCase() === name.toLowerCase())
        );
    }

    delete_emp(id) {
        let index = this.employees.findIndex(emp => emp.emp_id === id);
        if (index === -1) return "Employee not found";

        this.employees.splice(index, 1);
        return "Deleted";
    }

    update_emp(id, name, age, dept, salary) {
        let emp = this.employees.find(e => e.emp_id === id);
        if (!emp) return "Employee not found";

        if (name) emp.name = name;
        if (age) emp.age = age;
        if (dept) emp.department = dept;
        if (salary) emp.salary = salary;

        return "Updated";
    }
}

let manager = new EmployeeManager();


function login() {
    let key = document.getElementById("managerKey").value;
    if (key === "admin123") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
    } else {
        document.getElementById("loginMsg").textContent = "Wrong key";
    }
}


function openModal(id) {
    document.getElementById(id).style.display = "block";
}
function closeModal() {
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
}


function addEmployee() {
    let id = document.getElementById("emp_id").value.trim();
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let dept = document.getElementById("department").value.trim();
    let salary = document.getElementById("salary").value.trim();
    let doj = document.getElementById("doj").value.trim();

    if (!id || !name || !age || !dept || !salary || !doj) {
        alert("All fields required");
        return;
    }

    id = parseInt(id);
    age = parseInt(age);
    salary = parseInt(salary);

    if (isNaN(id) || isNaN(age) || isNaN(salary)) {
        alert("Invalid numbers");
        return;
    }

    alert(manager.add_emp(id, name, age, dept, salary, doj));
    closeModal();
    displayEmployees();
}

/* Display */
function displayEmployees() {
    let list = document.getElementById("employeeList");
    list.innerHTML = "";

    manager.get_all_employees().forEach(emp => {
        list.innerHTML += `
        <div class="card">
            <h3>${emp.name}</h3>
            <p>ID: ${emp.emp_id}</p>
            <p>Age: ${emp.age}</p>
            <p>Dept: ${emp.department}</p>
            <p>Salary: ${emp.salary}</p>
            <button onclick="deleteEmployee(${emp.emp_id})">Delete</button>
        </div>`;
    });
}


function searchEmployee() {
    let input = document.getElementById("search_input").value.trim();

    let result = manager.search_emp(
        isNaN(input) ? null : parseInt(input),
        isNaN(input) ? input : null
    );

    let list = document.getElementById("employeeList");
    list.innerHTML = result
        ? `<div class="card"><h3>${result.name}</h3><p>ID: ${result.emp_id}</p></div>`
        : "Not found";

    closeModal();
}

/* 🔷 Delete */
function deleteEmployee(id) {
    alert(manager.delete_emp(id));
    displayEmployees();
}

function deleteEmployeeByInput() {
    let id = parseInt(document.getElementById("delete_id").value);
    alert(manager.delete_emp(id));
    closeModal();
    displayEmployees();
}

/* 🔷 Update */
function updateEmployee() {
    let id = parseInt(document.getElementById("u_id").value);
    let name = document.getElementById("u_name").value;
    let age = document.getElementById("u_age").value;
    let dept = document.getElementById("u_department").value;
    let salary = document.getElementById("u_salary").value;

   

    closeModal();
    displayEmployees();
}
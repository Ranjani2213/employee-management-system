const apiUrl = "https://6a428e3e7602860e6521a5a5.mockapi.io/api/employees";

let editId = null;


window.onload = function () {
    loadEmployees();
};


function saveEmployee() {

    const employee = {

        name: document.getElementById("name").value,

        age: document.getElementById("age").value,

        email: document.getElementById("email").value,

        department: document.getElementById("department").value

    };

    let method = "POST";
    let url = apiUrl;

    if (editId != null) {
        method = "PUT";
        url = apiUrl + "/" + editId;
    }

    fetch(url, {

        method: method,

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(employee)

    })

    .then(response => response.json())

    .then(data => {

        alert(editId ? "Employee Updated Successfully" : "Employee Added Successfully");

        refreshForm();

        editId = null;

        loadEmployees();

    })

    .catch(error => {

        console.log(error);

    });

}


function loadEmployees() {

    fetch(apiUrl)

    .then(response => response.json())

    .then(data => {

        let rows = "";

        data.forEach(employee => {

            rows += `
<tr>

<td>${employee.name}</td>

<td>${employee.age}</td>

<td>${employee.email}</td>

<td>${employee.department}</td>

<td>

<button class="edit-btn" onclick="editEmployee('${employee.id}')">Edit</button>

<button class="delete-btn" onclick="deleteEmployee('${employee.id}')">Delete</button>

</td>

</tr>
`;

        });

        document.getElementById("tableBody").innerHTML = rows;

    });

}

function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        fetch(apiUrl + "/" + id, {

            method: "DELETE"

        })

        .then(() => {

            alert("Employee Deleted Successfully");

            loadEmployees();

        });

    }

}


function editEmployee(id) {

    fetch(apiUrl + "/" + id)

    .then(response => response.json())

    .then(employee => {

        document.getElementById("name").value = employee.name;

        document.getElementById("age").value = employee.age;

        document.getElementById("email").value = employee.email;

        document.getElementById("department").value = employee.department;

        editId = id;

    });

}

function refreshForm() {

    document.getElementById("name").value = "";

    document.getElementById("age").value = "";

    document.getElementById("email").value = "";

    document.getElementById("department").value = "";

    editId = null;

}
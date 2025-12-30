async function loadEmployees() {
    const response = await fetch('http://localhost:7070/emp');
    const employees = await response.json();

    const tableBody = document.getElementById("employeeTable");
    if (tableBody) {
        tableBody.innerHTML = "";
        employees.forEach(emp => {
            tableBody.innerHTML += `
            <tr>
                <td>${emp.empId}</td>
                <td>${emp.empName}</td>
                <td>${emp.deptno}</td>
                <td>${emp.sal}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editEmployee('${emp.empId}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteEmployee('${emp.empId}')">Delete</button>
                </td>
            </tr>`;
        });
    }
}

// Add
async function addEmployee() {
    const emp = {
        empId: document.getElementById("id").value,
        empName: document.getElementById("name").value,
        deptno: Number(document.getElementById("dept").value),
        sal: Number(document.getElementById("salary").value)
    };

    await fetch("http://localhost:7070/empPost", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(emp)
    });

    alert("Employee Added");
    window.location.href = "view-employees.html";
}

// Edit
function editEmployee(id) {
    window.location.href = `edit-employee.html?id=${id}`;
}

// Delete
async function deleteEmployee(id) {
    await fetch(`http://localhost:7070/empDelete/${id}`, { method: "DELETE" });
    alert("Deleted");
    loadEmployees();
}

document.addEventListener("DOMContentLoaded", loadEmployees);

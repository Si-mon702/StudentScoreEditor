function getGrade(total) {
    if (total >= 80) {
        return "A";
    } else if (total >= 70) {
        return "B";
    } else if (total >= 60) {
        return "C";
    } else if (total >= 50) {
        return "D";
    } else {
        return "F";
    }
}


function displayStudents() {
    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        const row = document.createElement("tr");

        let total = student.midterm + student.final;

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td onclick="editScore(this, ${index}, 'midterm')">
                ${student.midterm}
            </td>
            <td onclick="editScore(this, ${index}, 'final')">
                ${student.final}
            </td>
            <td>${total}</td>
            <td>${getGrade(total)}</td>
        `;

        table.appendChild(row);
    });
}


function editScore(cell, index, field) {

    let oldValue = students[index][field];

    let input = document.createElement("input");

    input.type = "number";
    input.value = oldValue;
    input.min = 0;
    input.max = 50;

    cell.innerHTML = "";
    cell.appendChild(input);

    input.focus();

    input.addEventListener("keydown", function(e) {

        if (e.key === "Enter") {

            let value = Number(input.value);

            if (input.value === "" || value < 0 || value > 50) {
                alert("Score must be between 0 and 50");
                return;
            }

            students[index][field] = value;

            displayStudents();
        }

        if (e.key === "Escape") {
            cell.innerHTML = oldValue;
        }

    });
}


displayStudents();
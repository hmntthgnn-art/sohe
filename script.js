// Load students from browser storage
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let attendance = JSON.parse(
    localStorage.getItem("attendance")
) || {};

let currentStatus = {};


// Set today's date
document.getElementById("attendanceDate").value =
    new Date().toISOString().split("T")[0];


// Add Student
function addStudent() {

    let name = document.getElementById("studentName").value.trim();

    let roll = document.getElementById("studentRoll").value.trim();

    if (name === "" || roll === "") {
        alert("Please enter student name and roll number.");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll number already exists.");
        return;
    }

    students.push({
        name: name,
        roll: roll
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    document.getElementById("studentName").value = "";
    document.getElementById("studentRoll").value = "";

    displayStudents();

}


// Display Students
function displayStudents() {

    let table = document.getElementById("studentTable");

    let search = document.getElementById("searchStudent")
        .value.toLowerCase();

    let date = document.getElementById("attendanceDate").value;

    table.innerHTML = "";

    let savedToday = attendance[date] || {};

    students.forEach(student => {

        if (
            !student.name.toLowerCase().includes(search) &&
            !student.roll.toLowerCase().includes(search)
        ) {
            return;
        }

        let status =
            currentStatus[student.roll] ||
            savedToday[student.roll] ||
            "";

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(student.roll)}</td>
            <td>${escapeHTML(student.name)}</td>

            <td>
                ${status || "Not marked"}
            </td>

            <td>
                <button class="present"
                    onclick="markAttendance('${escapeJS(student.roll)}','Present')">
                    Present
                </button>

                <button class="absent"
                    onclick="markAttendance('${escapeJS(student.roll)}','Absent')">
                    Absent
                </button>
            </td>
        `;

        table.appendChild(row);

    });

    updateDashboard();

}


// Safely display student information
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}

function escapeJS(value) {
    return String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}


// Mark Attendance
function markAttendance(roll, status) {

    currentStatus[roll] = status;

    displayStudents();

}


// Save Attendance
function saveAttendance() {

    let date = document.getElementById("attendanceDate").value;

    if (!date) {
        alert("Please select a date.");
        return;
    }

    if (!attendance[date]) {
        attendance[date] = {};
    }

    Object.assign(attendance[date], currentStatus);

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    currentStatus = {};

    alert("Attendance saved successfully!");

    displayStudents();

}


// Dashboard
function updateDashboard() {

    let date = document.getElementById("attendanceDate").value;

    let today = {
        ...(attendance[date] || {}),
        ...currentStatus
    };

    let present = Object.values(today)
        .filter(s => s === "Present").length;

    let absent = Object.values(today)
        .filter(s => s === "Absent").length;

    let total = students.length;

    let marked = present + absent;

    let percentage = marked > 0
        ? Math.round((present / marked) * 100)
        : 0;

    document.getElementById("totalStudents").innerText = total;

    document.getElementById("presentCount").innerText = present;

    document.getElementById("absentCount").innerText = absent;

    document.getElementById("attendancePercentage").innerText =
        percentage + "%";

}


// Attendance History
function showHistory() {

    let history = document.getElementById("history");

    history.innerHTML = "<h3>Attendance History</h3>";

    let dates = Object.keys(attendance).sort().reverse();

    if (dates.length === 0) {
        history.innerHTML += "<p>No attendance records found.</p>";
        return;
    }

    dates.forEach(date => {

        let records = attendance[date];

        let present = Object.values(records)
            .filter(s => s === "Present").length;

        let absent = Object.values(records)
            .filter(s => s === "Absent").length;

        history.innerHTML += `
            <p>
                <strong>${escapeHTML(date)}</strong>:
                Present: ${present},
                Absent: ${absent}
            </p>
        `;

    });

}


// Download CSV Report
function downloadReport() {

    let rows = [
        ["Date", "Roll Number", "Student Name", "Status"]
    ];

    Object.keys(attendance).sort().forEach(date => {

        students.forEach(student => {

            let status = attendance[date][student.roll] || "Not marked";

            rows.push([
                date,
                student.roll,
                student.name,
                status
            ]);

        });

    });

    if (rows.length === 1) {
        alert("No attendance records to download.");
        return;
    }

    let csv = rows.map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\n");

    let blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "attendance-report.csv";

    link.click();

    URL.revokeObjectURL(link.href);

}


// Change date
document.getElementById("attendanceDate")
    .addEventListener("change", () => {

        currentStatus = {};

        displayStudents();

    });


// Initial display
displayStudents();

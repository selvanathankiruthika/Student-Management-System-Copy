
// ==========================================
// STUDENT MANAGEMENT SYSTEM
// ==========================================

// Load saved student records
let students = JSON.parse(localStorage.getItem("students")) || [];

let selectedDepartment = "ALL";
let editingIndex = -1;


// ==========================================
// SAVE STUDENTS
// ==========================================

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// ==========================================
// GET FORM VALUES
// ==========================================

function getStudentDetails() {

    return {
        id: document.getElementById("studentId").value.trim(),
        name: document.getElementById("studentName").value.trim(),
        age: document.getElementById("studentAge").value,
        dob: document.getElementById("studentDOB").value,
        gender: document.getElementById("studentGender").value,
        bloodGroup: document.getElementById("bloodGroup").value,

        registerNumber: document.getElementById("registerNumber").value.trim(),
        department: document.getElementById("studentDepartment").value,
        academicYear: document.getElementById("academicYear").value,
        semester: document.getElementById("semester").value,
        section: document.getElementById("section").value.trim(),
        cgpa: document.getElementById("cgpa").value,

        email: document.getElementById("studentEmail").value.trim(),
        phone: document.getElementById("studentPhone").value.trim(),
        address: document.getElementById("studentAddress").value.trim(),

        guardianName: document.getElementById("guardianName").value.trim(),
        guardianPhone: document.getElementById("guardianPhone").value.trim()
    };
}


// ==========================================
// FILL FORM FOR EDITING
// ==========================================

function fillStudentForm(student) {

    document.getElementById("studentId").value = student.id || "";
    document.getElementById("studentName").value = student.name || "";
    document.getElementById("studentAge").value = student.age || "";
    document.getElementById("studentDOB").value = student.dob || "";
    document.getElementById("studentGender").value = student.gender || "";
    document.getElementById("bloodGroup").value = student.bloodGroup || "";

    document.getElementById("registerNumber").value = student.registerNumber || "";
    document.getElementById("studentDepartment").value = student.department || "";
    document.getElementById("academicYear").value = student.academicYear || "";
    document.getElementById("semester").value = student.semester || "";
    document.getElementById("section").value = student.section || "";
    document.getElementById("cgpa").value = student.cgpa || "";

    document.getElementById("studentEmail").value = student.email || "";
    document.getElementById("studentPhone").value = student.phone || "";
    document.getElementById("studentAddress").value = student.address || "";

    document.getElementById("guardianName").value = student.guardianName || "";
    document.getElementById("guardianPhone").value = student.guardianPhone || "";
}


// ==========================================
// ADD / UPDATE STUDENT
// ==========================================

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = getStudentDetails();

    // Duplicate ID validation
    const duplicate = students.some((existingStudent, index) =>
        String(existingStudent.id).toLowerCase() === student.id.toLowerCase()
        && index !== editingIndex
    );

    if (duplicate) {
        alert("Student ID already exists!");
        return;
    }

    if (editingIndex === -1) {

        students.push(student);
        alert("Student registered successfully!");

    } else {

        students[editingIndex] = student;
        alert("Student details updated successfully!");

        editingIndex = -1;
    }

    saveStudents();

    studentForm.reset();

    document.getElementById("studentId").readOnly = false;

    document.getElementById("submitStudent").textContent = "Add Student";

    displayStudents();
});


// ==========================================
// DISPLAY STUDENTS
// ==========================================

function displayStudents() {

    const table = document.getElementById("studentTable");
    const searchInput = document.getElementById("searchInput");

    const searchText = searchInput.value.toLowerCase().trim();

    table.innerHTML = "";

    students.forEach((student, index) => {

        const matchesDepartment =
            selectedDepartment === "ALL" ||
            student.department === selectedDepartment;

        const matchesSearch =
            (student.name || "").toLowerCase().includes(searchText) ||
            (String(student.id || "")).toLowerCase().includes(searchText);

        if (matchesDepartment && matchesSearch) {

            const row = document.createElement("tr");

            const values = [
                student.id,
                student.name,
                student.age,
                student.department,
                student.email
            ];

            values.forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value || "-";

                row.appendChild(cell);
            });

            // Actions column
            const actionCell = document.createElement("td");

            // Edit button
            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.className = "edit-btn";

            editButton.onclick = () => editStudent(index);

            // Delete button
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.onclick = () => deleteStudent(index);

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            table.appendChild(row);
        }
    });

    // No students found
    if (table.children.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No students found.";
        cell.style.textAlign = "center";

        row.appendChild(cell);
        table.appendChild(row);
    }

    updateDashboardStats();
}


// ==========================================
// EDIT STUDENT
// ==========================================

function editStudent(index) {

    editingIndex = index;

    const student = students[index];

    // Fill all existing details in the registration form
    fillStudentForm(student);

    // Prevent changing Student ID
    document.getElementById("studentId").readOnly = true;

    // Change button text
    document.getElementById("submitStudent").textContent =
        "Update Student";

    // Scroll to registration form
    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// DELETE STUDENT
// ==========================================

function deleteStudent(index) {

    const confirmation = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmation) {

        students.splice(index, 1);

        if (editingIndex === index) {

            editingIndex = -1;

            studentForm.reset();

            document.getElementById("studentId").readOnly = false;

            document.getElementById("submitStudent").textContent = "Add Student";

        } else if (editingIndex > index) {

            editingIndex--;
        }

        saveStudents();

        displayStudents();

        alert("Student deleted successfully!");
    }
}


// ==========================================
// SEARCH STUDENTS
// ==========================================

document.getElementById("searchInput").addEventListener("input", function() {

    displayStudents();

});


// ==========================================
// DEPARTMENT FILTER
// ==========================================

document.querySelectorAll(".department-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".department-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedDepartment = this.dataset.department;

        displayStudents();
    });
});


// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateDashboardStats() {

    // Total students
    document.getElementById("totalStudents").textContent =
        students.length;

    // Department counts
    document.querySelectorAll(".department-btn").forEach(button => {

        const department = button.dataset.department;

        let count = 0;

        if (department === "ALL") {

            count = students.length;

        } else {

            count = students.filter(student =>
                student.department === department
            ).length;
        }

        let countElement = button.querySelector(".department-count");

        if (!countElement) {

            countElement = document.createElement("span");
            countElement.className = "department-count";

            button.appendChild(countElement);
        }

        countElement.textContent = count + " Students";
    });
}


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

displayStudents();

updateDashboardStats();

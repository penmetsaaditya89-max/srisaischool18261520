let students = JSON.parse(localStorage.getItem("students")) || [];
let staff = JSON.parse(localStorage.getItem("staff")) || [];

let editStudentIndex = -1;
let editStaffIndex = -1;

/* MODE */
function setMode(type, text) {
    const box = document.getElementById("modeBox");

    if (type === "edit") {
        box.className = "mode edit";
        box.innerText = "✏️ EDIT MODE - " + text;
    } else {
        box.className = "mode add";
        box.innerText = "➕ ADD MODE";
    }
}

/* ================= STUDENTS ================= */

function saveStudent() {

    const s = {
        name: studentName.value,
        className: studentClass.value,
        section: studentSection.value,

        schoolPaid: +schoolPaid.value,
        schoolTotal: +schoolTotal.value,

        busPaid: +busPaid.value,
        busTotal: +busTotal.value
    };

    if (editStudentIndex !== -1) {
        students[editStudentIndex] = s;
        editStudentIndex = -1;
        setMode("add");
    } else {
        students.push(s);
    }

    localStorage.setItem("students", JSON.stringify(students));
    clearStudent();
    renderStudents();
}

/* RENDER STUDENTS */
function renderStudents() {

    studentTable.innerHTML = "";

    students.forEach((s,i) => {

        let schoolBal = s.schoolTotal - s.schoolPaid;
        let busBal = s.busTotal - s.busPaid;
        let totalBal = schoolBal + busBal;

        studentTable.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.className}</td>

            <td>${s.schoolPaid}</td>
            <td>${schoolBal}</td>

            <td>${s.busPaid}</td>
            <td>${busBal}</td>

            <td><b>${totalBal}</b></td>

            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

/* EDIT STUDENT */
function editStudent(i) {

    let s = students[i];

    studentName.value = s.name;
    studentClass.value = s.className;
    studentSection.value = s.section;

    schoolPaid.value = s.schoolPaid;
    schoolTotal.value = s.schoolTotal;

    busPaid.value = s.busPaid;
    busTotal.value = s.busTotal;

    editStudentIndex = i;
    setMode("edit", "Student");
}

/* DELETE */
function deleteStudent(i) {
    students.splice(i,1);
    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
}

/* CLEAR */
function clearStudent() {
    studentName.value = "";
    schoolPaid.value = "";
    schoolTotal.value = "";
    busPaid.value = "";
    busTotal.value = "";
}

/* ================= STAFF ================= */

function saveStaff() {

    const s = {
        name: staffName.value,
        paid: +salaryPaid.value,
        total: +salaryTotal.value
    };

    if (editStaffIndex !== -1) {
        staff[editStaffIndex] = s;
        editStaffIndex = -1;
        setMode("add");
    } else {
        staff.push(s);
    }

    localStorage.setItem("staff", JSON.stringify(staff));
    clearStaff();
    renderStaff();
}

/* RENDER STAFF */
function renderStaff() {

    staffTable.innerHTML = "";

    staff.forEach((s,i) => {

        let balance = s.total - s.paid;

        staffTable.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.paid}</td>
            <td>${balance}</td>
            <td>
                <button onclick="editStaff(${i})">Edit</button>
                <button onclick="deleteStaff(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

/* EDIT STAFF */
function editStaff(i) {

    let s = staff[i];

    staffName.value = s.name;
    salaryPaid.value = s.paid;
    salaryTotal.value = s.total;

    editStaffIndex = i;
    setMode("edit", "Staff");
}

/* DELETE STAFF */
function deleteStaff(i) {
    staff.splice(i,1);
    localStorage.setItem("staff", JSON.stringify(staff));
    renderStaff();
}

/* CLEAR STAFF */
function clearStaff() {
    staffName.value = "";
    salaryPaid.value = "";
    salaryTotal.value = "";
}

/* INIT */
renderStudents();
renderStaff();
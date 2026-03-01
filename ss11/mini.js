let students = [
  { id: 1, name: "Nguyễn Văn An", age: 19, gpa: 9.0, status: "active" },
  { id: 2, name: "Nguyễn Văn Bằng", age: 22, gpa: 5.0, status: "active" },
  { id: 3, name: "Nguyễn Văn Công", age: 39, gpa: 2.0, status: "inactive" },
  { id: 4, name: "Lê Thành Đạt", age: 29, gpa: 5.0, status: "inactive" },
];

let nextId = 5;

const createStudent = () => {
  let name = prompt("Mời nhập tên");
  if (name.trim() === "" || !name) {
    alert("Tên không hợp lệ");
  }

  let age = +prompt("Mời nhập tuổi");
  if (age <= 0 || isNaN(age)) {
    alert("Tuổi không hợp lệ");
  }

  let gpa = +prompt("Nhập điểm trung bình");
  if ((gpa < 0 && gpa > 10) || isNaN(gpa)) {
    alert("Điểm trung bình không hợp lệ");
  }

  let status = prompt("Nhập vào trạng thái");
  if (status.trim() === "" || (status !== "active" && status !== "inactive")) {
    alert("Trạng thái không hợp lệ");
  }
  let newStudent = {
    id: nextId++,
    name,
    age,
    gpa,
    status,
  };
  students.push(newStudent);
  console.table(students);
};

const readAllStudents = () => {
  let output = "Danh sach sinh viên: \n";
  students.forEach((student) => {
    output += `id: ${student.id} | name: ${student.name} | age: ${student.age} | gpa: ${student.gpa} | status: ${student.status} \n`;
  });
  alert(output);
};

const filterScholarshipCandidates = () => {
  const listScholarship = students.filter((student) => student.gpa > 8.0);
  let output = "Danh sach sinh viên đạt học bổng: \n";
  listScholarship.forEach((student) => {
    output += `id: ${student.id} | name: ${student.name} | age: ${student.age} | gpa: ${student.gpa} | status: ${student.status} \n`;
  });
  alert(output);
};

const updateStudentProfile = (findId) => {
  const studentUpdate = students.find((student) => student.id === findId);
  if (!studentUpdate) alert("Không tìm thấy sinh viên");
  let newName = prompt(`Nhập tên mới cho sinh viên (${studentUpdate.name}):`);
  if (newName.trim() === "") alert("Tên không hợp lệ");
  let newGpa = +prompt("Nhập điểm trung bình mới:");
  if ((newGpa < 0 && newGpa > 10) || isNaN(newGpa))
    alert("Điểm trung bình không hợp lệ");

  studentUpdate.name = newName;
  studentUpdate.gpa = newGpa;
};

const deleteRecord = (findId2) => {
  const id = +prompt("Nhập id muốn xoá");
  const toDelete = students.find((s) => s.id === id);

  if (!toDelete) {
    alert("Không tìm thấy id");
    return;
  }

  students = students.filter((s) => s.id !== id);
  alert("Đã xoá thành công");
  console.table(students);
};

const complianceVerification = () => {
  let under18 = students.some((student) => student.age < 18);
  let allActive = students.every((student) => student.status === "active");
  alert(`
        Có sinh viên nào dưới 18 hay không: ${under18 ? "Có" : "Không"}
        Tất cả sinh viên có active không: ${allActive ? "Có" : "Không"}
        `);
};

const academicStatistics = () => {
  const averageGPA =
    students.reduce((total, student) => total + student.gpa, 0) /
    students.length;
  alert(`Trung bình cộng GPA danh sách sinh viên: ${averageGPA.toFixed(2)}`);
};

const dataNormalization = () => {
  students.map((student) => {
    student.name = student.name.toUpperCase();
  });
};

let choice;
while (choice !== 9) {
  choice = +prompt(`
        1. Create Student
        2. Read All Students
        3. Filter Scholarship Candidates
        4. Update Student Profile
        5. Delete Record
        6.Compliance Verification
        7. Academic Statistics
        8. Data Normalization
        9. Exit
        ==================================
        Nhập lựa cọn của bạn:
        `);

  switch (choice) {
    case 1:
      createStudent();
      break;
    case 2:
      readAllStudents(students);
      break;
    case 3:
      filterScholarshipCandidates();
      break;
    case 4:
      const findId = +prompt("Nhập id muốn cập nhập:");
      updateStudentProfile(findId);
      break;
    case 5:
      const findId2 = +prompt("Nhập id muốn xoá:");
      deleteRecord(findId2);
      break;
    case 6:
      complianceVerification();
      break;
    case 7:
      academicStatistics();
      break;
    case 8:
      dataNormalization();
      break;
    case 9:
      alert("Đang thoát chương trình");
      break;

    default:
      alert("Lựa chọn không hợp lệ");
      break;
  }
}

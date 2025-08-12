import Student from "./student.js";

let studentList = initData();

// Chạy chương trình
main();

// ------------------- Hàm Main -------------------
function main() {
  let choose;
  do {
    choose = Number(
      prompt(
        "----- Quản Lý Sinh Viên -----\n" +
          "1. Hiển thị danh sách sinh viên\n" +
          "2. Thêm sinh viên\n" +
          "3. Chỉnh sửa thông tin sinh viên\n" +
          "4. Xóa sinh viên theo mã\n" +
          "5. Tìm kiếm sinh viên theo tên\n" +
          "6. Sắp xếp sinh viên theo độ tuổi\n" +
          "0. Thoát\n" +
          "Chọn chức năng: "
      )
    );

    switch (choose) {
      case 1:
        displayList(studentList);
        break;
      case 2:
        addStudent();
        break;
      case 3:
        editStudent();
        break;
      case 4:
        deleteStudent();
        break;
      case 5:
        searchStudentByName();
        break;
      case 6:
        sortStudentsByAge();
        break;
      case 0:
        alert("Cảm ơn bạn đã sử dụng chương trình!");
        break;
      default:
        alert("Lựa chọn không hợp lệ.");
    }
  } while (choose != 0);
}

// ------------------- Dữ liệu ban đầu -------------------
function initData() {
  return [
    new Student("Nguyen Van A", 20, 6.7),
    new Student("Tran Thi B", 22, 8.5),
    new Student("Le Van C", 21, 7.0),
  ];
}

// ------------------- Hiển thị danh sách -------------------
function displayList(students) {
  if (students.length === 0) {
    alert("Danh sách trống!");
    return;
  }
  let result = "Danh sách sinh viên:\n";
  students.forEach((student, index) => {
    result += `${index + 1}. Name: ${student.name}, Age: ${student.age}, Score: ${student.score}\n`;
  });
  alert(result);
}

// ------------------- Thêm sinh viên -------------------
function addStudent() {
  let name = prompt("Nhập tên sinh viên:");
  let age = Number(prompt("Nhập tuổi:"));
  let score = Number(prompt("Nhập điểm:"));
  studentList.push(new Student(name, age, score));
  alert("Thêm sinh viên thành công!");
  displayList(studentList);
}

// ------------------- Sửa thông tin sinh viên -------------------
function editStudent() {
  displayList(studentList);
  let index = Number(prompt("Nhập số thứ tự sinh viên muốn sửa:")) - 1;
  if (index < 0 || index >= studentList.length) {
    alert("Không tìm thấy sinh viên!");
    return;
  }
  let student = studentList[index];
  student.name = prompt("Nhập tên mới:", student.name);
  student.age = Number(prompt("Nhập tuổi mới:", student.age));
  student.score = Number(prompt("Nhập điểm mới:", student.score));
  alert("Cập nhật thông tin thành công!");
  displayList(studentList);
}

// ------------------- Xóa sinh viên -------------------
function deleteStudent() {
  displayList(studentList);
  let index = Number(prompt("Nhập số thứ tự sinh viên muốn xóa:")) - 1;
  if (index < 0 || index >= studentList.length) {
    alert("Không tìm thấy sinh viên!");
    return;
  }
  studentList.splice(index, 1);
  alert("Xóa sinh viên thành công!");
  displayList(studentList);
}

// ------------------- Tìm kiếm theo tên -------------------
function searchStudentByName() {
  let keyword = prompt("Nhập tên cần tìm:").toLowerCase();
  let results = studentList.filter(student =>
    student.name.toLowerCase().includes(keyword)
  );
  displayList(results);
}

// ------------------- Sắp xếp theo tuổi -------------------
function sortStudentsByAge() {
  studentList.sort((a, b) => a.age - b.age);
  alert("Đã sắp xếp sinh viên theo độ tuổi!");
  displayList(studentList);
}

main();
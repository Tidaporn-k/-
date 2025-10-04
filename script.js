const taskForm = document.getElementById("taskForm");
const taskTable = document.querySelector("#taskTable tbody");

taskForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const subject = document.getElementById("subject").value;
  const assignment = document.getElementById("assignment").value;
  const assignedDate = document.getElementById("assignedDate").value;
  const dueDate = document.getElementById("dueDate").value;

  // สร้างแถวใหม่
  const row = taskTable.insertRow();
  row.innerHTML = `
    <td>${subject}</td>
    <td>${assignment}</td>
    <td>${assignedDate}</td>
    <td>${dueDate}</td>
    <td><button class="deleteBtn">✅ เสร็จแล้ว</button></td>
  `;

  // ปุ่มลบ
  row.querySelector(".deleteBtn").addEventListener("click", () => {
    row.remove();
  });

  // แจ้งเตือน (ถ้าใกล้ถึงวันส่ง)
  const due = new Date(dueDate);
  const now = new Date();
  const diff = (due - now) / (1000 * 60 * 60 * 24);

  if (diff <= 2) { // เหลือ <= 2 วัน
    alert(`⚠️ วิชา ${subject} งาน "${assignment}" กำลังจะถึงกำหนดส่งแล้ว!`);
  }

  taskForm.reset();
});

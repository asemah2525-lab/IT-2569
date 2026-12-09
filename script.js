const actionBtn = document.getElementById("actionBtn");
const message = document.getElementById("message");

if (actionBtn && message) {
  actionBtn.addEventListener("click", () => {
    message.textContent = "เชื่อมต่อ JavaScript กับ HTML สำเร็จแล้ว!";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("当前为原型演示站点，表单暂未接入真实提交系统。");
    });
  }
});
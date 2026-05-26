// ========== 按钮平滑滚动 ==========

// "立即报名" -> 滚动到表单
document.getElementById("btn-signup").addEventListener("click", function () {
  document.getElementById("signup").scrollIntoView({ behavior: "smooth" });
});

// "查看岗位要求" -> 滚动到岗位介绍
document.getElementById("btn-requirements").addEventListener("click", function () {
  document.getElementById("requirements").scrollIntoView({ behavior: "smooth" });
});

// ========== 表单校验与提交 ==========

var form = document.getElementById("signupForm");
var modal = document.getElementById("modal");
var modalClose = document.getElementById("modalClose");

// 校验规则：字段 id -> 提示文案
var rules = {
  name: "请输入姓名",
  phone: "请输入手机号",
  wechat: "请输入微信号",
  direction: "请选择擅长方向"
};

// 清除单个字段的错误状态
function clearError(fieldId) {
  var input = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + "-error");
  input.classList.remove("error");
  error.textContent = "";
}

// 为所有输入框绑定 focus 时清除错误
Object.keys(rules).forEach(function (fieldId) {
  document.getElementById(fieldId).addEventListener("focus", function () {
    clearError(fieldId);
  });
});

// 表单提交
form.addEventListener("submit", function (e) {
  e.preventDefault();

  var valid = true;

  // 逐项校验
  Object.keys(rules).forEach(function (fieldId) {
    var input = document.getElementById(fieldId);
    var error = document.getElementById(fieldId + "-error");
    var value = input.value.trim();

    if (!value) {
      input.classList.add("error");
      error.textContent = rules[fieldId];
      valid = false;
    } else {
      input.classList.remove("error");
      error.textContent = "";
    }
  });

  if (!valid) return;

  // 收集表单数据
  var data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    wechat: form.wechat.value.trim(),
    direction: form.direction.value,
    intro: form.intro.value.trim(),
    time: new Date().toISOString()
  };

  // 存入 localStorage
  try {
    var list = JSON.parse(localStorage.getItem("yanchuang_signups") || "[]");
    list.push(data);
    localStorage.setItem("yanchuang_signups", JSON.stringify(list));
  } catch (err) {
    // localStorage 不可用时静默跳过
  }

  // 清空表单
  form.reset();

  // 显示成功弹窗
  modal.classList.add("active");
});

// ========== 弹窗关闭 ==========

// 关闭按钮
modalClose.addEventListener("click", function () {
  modal.classList.remove("active");
});

// 点击遮罩层关闭
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

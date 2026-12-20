// ===== ส่วนที่ใช้ทุกหน้า =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== หน้าประวัติส่วนตัว =====
const greetingEl = document.getElementById("greeting");
if (greetingEl) {
  const hour = new Date().getHours();
  let text = "สวัสดีดี";
  if (hour < 12) text = "สวัสดีดีดี";
  else if (hour < 17) text = "สวัสดีดีดีดี";
  greetingEl.textContent = text + " ผมคือ";
}

// คลิกที่รูปโปรไฟล์ เพื่อเปลี่ยนสีกรอบ
const avatar = document.getElementById("avatar");
if (avatar) {
  const colors = ["#6c5ce7", "#00b894", "#e17055", "#0984e3"];
  let i = 0;
  avatar.addEventListener("click", function () {
    i = (i + 1) % colors.length;
    avatar.style.borderColor = colors[i];
  });
}

// ===== หน้าติดต่อ: ตรวจสอบฟอร์ม =====
const form = document.getElementById("contactForm");

if (form) {
  const fields = {
    name: {
      el: document.getElementById("name"),
      err: document.getElementById("nameError"),
      check: function (v) {
        if (v === "") return "กรุณากรอกชื่อ-นามสกุล";
        return "";
      }
    },
    email: {
      el: document.getElementById("email"),
      err: document.getElementById("emailError"),
      check: function (v) {
        if (v === "") return "กรุณากรอกอีเมล";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "รูปแบบอีเมลไม่ถูกต้อง";
        return "";
      }
    },
    phone: {
      el: document.getElementById("phone"),
      err: document.getElementById("phoneError"),
      check: function (v) {
        if (v === "") return "กรุณากรอกเบอร์โทรศัพท์";
        if (!/^0\d{8,9}$/.test(v)) return "เบอร์โทรต้องเป็นตัวเลข 9-10 หลัก และขึ้นต้นด้วย 0";
        return "";
      }
    },
    subject: {
      el: document.getElementById("subject"),
      err: document.getElementById("subjectError"),
      check: function (v) {
        if (v === "") return "กรุณากรอกหัวข้อ";
        return "";
      }
    },
    message: {
      el: document.getElementById("message"),
      err: document.getElementById("messageError"),
      check: function (v) {
        if (v === "") return "กรุณากรอกข้อความ";
        if (v.length < 10) return "ข้อความต้องยาวอย่างน้อย 10 ตัวอักษร";
        return "";
      }
    }
  };

  // ตรวจสอบช่องเดียว คืนค่า true ถ้าผ่าน
  function validateField(f) {
    const msg = f.check(f.el.value.trim());
    f.err.textContent = msg;
    f.el.classList.toggle("invalid", msg !== "");
    f.el.classList.toggle("valid", msg === "");
    return msg === "";
  }

  // ตรวจสอบทันทีขณะพิมพ์ / ออกจากช่อง
  Object.values(fields).forEach(function (f) {
    f.el.addEventListener("blur", function () { validateField(f); });
    f.el.addEventListener("input", function () {
      if (f.el.classList.contains("invalid")) validateField(f);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    Object.values(fields).forEach(function (f) {
      if (!validateField(f)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = f.el;
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    // กรอกครบถ้วน
    alert("ส่งข้อความเสร็จสิ้น");
    form.reset();
    Object.values(fields).forEach(function (f) {
      f.el.classList.remove("valid", "invalid");
      f.err.textContent = "";
    });
  });
}

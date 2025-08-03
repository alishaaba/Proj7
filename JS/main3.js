
function filterRooms() {
  const selectedType = document.getElementById("roomFilter").value;
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const roomType = card.getAttribute("data-type");

    if (selectedType === "all" || roomType === selectedType) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const bookButtons = document.querySelectorAll(".btn");

  bookButtons.forEach(button => {
    button.addEventListener("click", (event) => {
      const card = button.closest(".card");

      if (card.classList.contains("booked")) {
        alert("this room is done ");
      } else {
        alert("Done booking susses");
        card.classList.add("booked"); 
      }
    });
  });
});
/*
document.addEventListener("DOMContentLoaded", () => {
  const bookButtons = document.querySelectorAll(".btn");

  bookButtons.forEach(button => {
    const card = button.closest(".card");

    // إعداد رسالة على حسب حالة الحجز
    if (card.classList.contains("booked")) {
      button.setAttribute("title", "❌ هذه الغرفة محجوزة بالفعل");
    } else {
      button.setAttribute("title", "✅ الغرفة متاحة للحجز مرة واحدة فقط");
    }

    // عند الضغط على الزر
    button.addEventListener("click", () => {
      if (card.classList.contains("booked")) {
        alert("بالفعل الغرفة محجوزة");
      } else {
        alert("تم حجز الغرفة بنجاح!");
        card.classList.add("booked");
        button.setAttribute("title", "❌ هذه الغرفة محجوزة بالفعل"); // تحديث الرسالة
      }
    });
  });
});
*/

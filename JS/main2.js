var inputs = document.querySelectorAll("input");
var select = document.querySelector("select");  
var textarea = document.querySelector("textarea");
function saveData() {
    const newData = {
        firstName: inputs[0].value.trim(),
        lastName: inputs[1].value.trim(),
        email: inputs[2].value.trim(),
        num: inputs[3].value.trim(),
        rdate: inputs[4].value.trim(),
        rtime: inputs[5].value.trim(),
        ddate: inputs[6].value.trim(),
        ok: inputs[7].value.trim(),
        select: select.value,
        text: textarea.value.trim() 
    };

    const requiredFields = [
        newData.firstName,
        newData.lastName,
        newData.email,
        newData.num,
        newData.rdate,
        newData.rtime,
        newData.ddate,
        newData.ok,
        newData.select
    ];

    const isValid = requiredFields.every(value => value !== "");
    if (!isValid) {
        alert("Please fill in all required fields before submitting.");
        return;
    }

    let allData = JSON.parse(localStorage.getItem("formDataArray")) || [];
    allData.push(newData);
    localStorage.setItem("formDataArray", JSON.stringify(allData));
}

function deleteData() {
  localStorage.clear();
}

function loadCards() {
  const allData = JSON.parse(localStorage.getItem("formDataArray")) || [];

  allData.forEach((data, index) => {
    const card = document.createElement('div');
    card.className = 'card';

    const details = [
      ["First Name", data.firstName],
      ["Last Name", data.lastName],
      ["Email", data.email],
      ["Number of Guests", data.num],
      ["Arrival Date", data.rdate],
      ["Arrival Time", data.rtime],
      ["Departure Date", data.ddate],
      ["Room Type", data.select],
      ["Special Requests", data.text]
    ];

    for (const [label, value] of details) {
      const p = document.createElement('p');
      p.textContent = `${label}: ${value}`;
      card.appendChild(p);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    
    deleteBtn.addEventListener("click", function () {
      deleteCard(index);
      card.remove();
    });

    card.appendChild(deleteBtn);
    document.getElementById("list").appendChild(card);
  });
}

function deleteCard(index) {
  let allData = JSON.parse(localStorage.getItem("formDataArray")) || [];
  allData.splice(index, 1);
  localStorage.setItem("formDataArray", JSON.stringify(allData));
}
window.onload = loadCards;


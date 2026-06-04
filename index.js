const form = document.getElementById("form");
const listPesan = document.getElementById("listPesan");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const message = document.getElementById("message").value;


    const li = document.createElement("li");
    li.textContent = `${nama}: ${message}`;
    listPesan.appendChild(li);

document.getElementById("nama").value = "";
document.getElementById("message").value = "";

});

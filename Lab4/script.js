document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const first = document.getElementById("first").value.trim();
  const last = document.getElementById("last").value.trim();
  const email = document.getElementById("email").value.trim();
  const programme = document.getElementById("programme").value.trim();
  const year = document.querySelector("input[name='year']:checked");
  const interests = document.getElementById("interests").value.split(",");
  const photo = document.getElementById("photo").value.trim();

  let valid = true;
  if (!first) { document.getElementById("err-first").textContent = "First name required"; valid = false; }
  else { document.getElementById("err-first").textContent = ""; }

  if (!last) { document.getElementById("err-last").textContent = "Last name required"; valid = false; }
  else { document.getElementById("err-last").textContent = ""; }

  const emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  if (!emailOk) { document.getElementById("err-email").textContent = "Invalid email"; valid = false; }
  else { document.getElementById("err-email").textContent = ""; }

  if (!programme) { document.getElementById("err-prog").textContent = "Programme required"; valid = false; }
  else { document.getElementById("err-prog").textContent = ""; }

  if (!year) { document.getElementById("err-year").textContent = "Select year"; valid = false; }
  else { document.getElementById("err-year").textContent = ""; }

  if (!valid) {
    document.getElementById("live").textContent = "Fix errors before submitting.";
    return;
  }

  const data = {
    first, last, email, programme,
    year: year.value,
    interests: interests.map(i => i.trim()).filter(i => i),
    photo: photo || "https://placehold.co/100x100"
  };

  addEntry(data);
  this.reset();
});

function addEntry(data) {
  const card = document.createElement("div");
  card.className = "card-person";
  card.innerHTML = `
    <img src="${data.photo}" alt="Profile photo of ${data.first}">
    <h3>${data.first} ${data.last}</h3>
    <p><span class="badge">${data.programme}</span> <span class="badge">Year ${data.year}</span></p>
    <p>${data.interests.join(", ")}</p>
    <button class="remove-btn">Remove</button>
  `;
  document.getElementById("cards").prepend(card);

  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${data.first} ${data.last}</td>
    <td>${data.programme}</td>
    <td>${data.year}</td>
    <td>${data.interests.join(", ")}</td>
    <td><button class="remove-btn">Remove</button></td>
  `;
  document.querySelector("#summary tbody").prepend(tr);

  card.querySelector(".remove-btn").addEventListener("click", () => {
    card.remove();
    tr.remove();
  });
  tr.querySelector(".remove-btn").addEventListener("click", () => {
    card.remove();
    tr.remove();
  });
}

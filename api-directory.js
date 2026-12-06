const API_URL = "https://jsonplaceholder.typicode.com/users";
const MIN_CARDS = 6;

const cardsContainer = document.getElementById("cards-container");
const statusMessage = document.getElementById("status-message");

function createDetailRow(labelText, valueText) {
  const paragraph = document.createElement("p");
  paragraph.className = "user-card__detail";

  const label = document.createElement("span");
  label.className = "user-card__label";
  label.textContent = `${labelText}: `;

  const value = document.createElement("span");
  value.textContent = valueText || "-";

  paragraph.appendChild(label);
  paragraph.appendChild(value);
  return paragraph;
}

function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  // Informasi 1: Nama
  const nameHeading = document.createElement("h2");
  nameHeading.className = "user-card__name";
  nameHeading.textContent = user.name || "Nama tidak tersedia";

  // Informasi 2: Email
  const emailRow = createDetailRow("Email", user.email);

  // Informasi 3: Nama Perusahaan
  const companyName = user.company && user.company.name ? user.company.name : "-";
  const companyRow = createDetailRow("Perusahaan", companyName);

  card.appendChild(nameHeading);
  card.appendChild(emailRow);
  card.appendChild(companyRow);

  return card;
}

function showErrorMessage() {
  cardsContainer.textContent = "";
  statusMessage.textContent = "Maaf, data gagal dimuat";
  statusMessage.classList.add("status-message--error");
  statusMessage.hidden = false;
}

function renderUsers(users) {
  if (!Array.isArray(users) || users.length < MIN_CARDS) {
    showErrorMessage();
    return;
  }

  const selectedUsers = users.slice(0, MIN_CARDS);
  cardsContainer.textContent = "";

  selectedUsers.forEach((user) => {
    const cardElement = createUserCard(user);
    cardsContainer.appendChild(cardElement);
  });

  statusMessage.textContent = `Menampilkan ${selectedUsers.length} data pengguna dari API.`;
  statusMessage.classList.remove("status-message--error");
}

async function fetchUsers() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    renderUsers(data);
  } catch (error) {
    console.error("Gagal mengambil data API:", error);
    showErrorMessage();
  }
}

fetchUsers();

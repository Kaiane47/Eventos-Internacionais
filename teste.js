// --- Carrossel ---
const carousel = document.querySelector(".carousel");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;

next.addEventListener("click", () => {
  if (index < carousel.children.length - 3) index++;
  carousel.style.transform = `translateX(${-index * 280}px)`;
});

prev.addEventListener("click", () => {
  if (index > 0) index--;
  carousel.style.transform = `translateX(${-index * 280}px)`;
});

// --- Calendário com imagens ---
const events = {
  "12/11/2025": { nome: "Chase Atlantic", img: "chase atlantic.png" },
  "25/11/2025": { nome: "The Weeknd", img: "weeknd.png" },
  "05/12/2025": { nome: "Coldplay", img: "codplay.png" },
  "15/12/2025": { nome: "Imagine Dragons", img: "imagine dragons.png" },
  "22/12/2025": { nome: "Billie Eilish", img: "billie.png" },
  "10/01/2026": { nome: "Ariana Grande", img: "ariana grande.png" },
  "20/01/2026": { nome: "Harry Styles", img: "harry style.webp" },
  
};

let currentMonth = 10; // Novembro (0 = Jan, 11 = Dez)
let currentYear = 2025;

function generateCalendar(month, year) {
  const calendar = document.getElementById("calendar");
  const monthYear = document.getElementById("monthYear");
  const date = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
    "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
  ];

  monthYear.textContent = `${monthNames[month]} ${year}`;

  let table = `<table><tr>
    <th>Dom</th><th>Seg</th><th>Ter</th><th>Qua</th>
    <th>Qui</th><th>Sex</th><th>Sáb</th>
  </tr><tr>`;

  for (let i = 0; i < date.getDay(); i++) {
    table += "<td></td>";
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = `${String(day).padStart(2,"0")}/${String(month+1).padStart(2,"0")}/${year}`;
    if (events[currentDate]) {
      table += `<td class="event-day" title="${events[currentDate].nome}">
        ${day}<br><img src="${events[currentDate].img}" alt="${events[currentDate].nome}">
      </td>`;
    } else {
      table += `<td>${day}</td>`;
    }
    if ((day + date.getDay()) % 7 === 0) table += "</tr><tr>";
  }

  table += "</tr></table>";
  calendar.innerHTML = table;
}

document.getElementById("prevMonth").addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  generateCalendar(currentMonth, currentYear);
});

document.getElementById("nextMonth").addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  generateCalendar(currentMonth, currentYear);
});

// inicia em Novembro 2025
generateCalendar(currentMonth, currentYear);

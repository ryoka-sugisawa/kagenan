(() => {
  "use strict";
  const form = document.getElementById("booking-form");
  if (!form) return;
  const checkin = document.getElementById("checkin");
  const checkout = document.getElementById("checkout");
  const guests = document.getElementById("guests");
  const room = document.getElementById("room");
  const result = document.getElementById("booking-result");
  const rooms = {
    hana: { label: "花 — HANA", min: 1, max: 2 },
    tsuki: { label: "月 — TSUKI", min: 2, max: 4 },
    mori: { label: "森 — MORI", min: 1, max: 8 }
  };
  function localDate(date) {
    return [date.getFullYear(), String(date.getMonth()+1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  }
  function nextDate(value) {
    const d = new Date(value + "T12:00:00");
    d.setDate(d.getDate() + 1);
    return localDate(d);
  }
  function formatDate(value) {
    return new Intl.DateTimeFormat("ja-JP", {year:"numeric", month:"long", day:"numeric", weekday:"short"}).format(new Date(value + "T12:00:00"));
  }
  checkin.min = localDate(new Date());
  checkin.value = checkin.min;
  checkout.min = nextDate(checkin.value);
  checkout.value = checkout.min;
  const requested = new URLSearchParams(location.search).get("room");
  if (Object.hasOwn(rooms, requested)) room.value = requested;

  function updateDates() {
    if (!checkin.value) return;
    checkout.min = nextDate(checkin.value);
    if (!checkout.value || checkout.value < checkout.min) checkout.value = checkout.min;
  }
  function validateRoom() {
    const selected = rooms[room.value];
    const count = Number(guests.value);
    const valid = count >= selected.min && count <= selected.max;
    guests.setCustomValidity(valid ? "" : selected.label + "は" + selected.min + "〜" + selected.max + "名でご選択ください。");
  }
  checkin.addEventListener("change", updateDates);
  guests.addEventListener("change", validateRoom);
  room.addEventListener("change", validateRoom);
  validateRoom();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    validateRoom();
    if (!form.reportValidity()) return;
    const nights = Math.round((Date.parse(checkout.value) - Date.parse(checkin.value)) / 86400000);
    if (nights < 1) return;
    document.getElementById("result-in").textContent = formatDate(checkin.value);
    document.getElementById("result-out").textContent = formatDate(checkout.value);
    document.getElementById("result-guests").textContent = guests.value + "名";
    document.getElementById("result-room").textContent = rooms[room.value].label;
    document.getElementById("result-nights").textContent = nights + "泊";
    form.hidden = true;
    result.hidden = false;
    result.focus();
  });
  document.getElementById("booking-edit").addEventListener("click", () => {
    result.hidden = true;
    form.hidden = false;
    checkin.focus();
  });
})();

const CLINIC_STORAGE_KEY = "clinicTokens";
let clinicLoadError = "";
let clinicSaveError = "";

function loadClinicTokens() {
  try {
    const saved = localStorage.getItem(CLINIC_STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const tokens = JSON.parse(saved);
    const validStatuses = ["waiting", "called", "cancelled"];
    const validTokens =
      Array.isArray(tokens) &&
      tokens.every(token =>
        token &&
        Number.isInteger(token.token) &&
        typeof token.name === "string" &&
        typeof token.phone === "string" &&
        validStatuses.includes(token.status)
      );

    if (!validTokens) {
      clinicLoadError = "Saved clinic data is invalid. Starting with an empty list.";
      return [];
    }

    return tokens;
  } catch (error) {
    clinicLoadError = "Saved clinic data could not be loaded. Starting with an empty list.";
    return [];
  }
}

function saveClinicTokens(tokens) {
  localStorage.setItem(CLINIC_STORAGE_KEY, JSON.stringify(tokens));
}

function showMessage(message, type) {
  const element = document.getElementById("message");
  element.textContent = message;
  element.className = `message message--${type}`;
}

function renderClinicTokens(tokens) {
  const list = document.getElementById("token-list");
  const count = document.getElementById("queue-count");
  const activeCount = tokens.filter(
    token => token.status === "waiting" || token.status === "called"
  ).length;

  count.textContent = `${activeCount} of 20 patients count toward today's limit`;
  list.replaceChildren();

  if (tokens.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No tokens yet. Book a patient to get started.";
    list.appendChild(empty);
    return;
  }

  for (const token of tokens) {
    const row = document.createElement("li");
    row.className = "token-row";

    const details = document.createElement("div");
    details.className = "token-details";

    const title = document.createElement("strong");
    title.textContent = `Token ${token.token} - ${token.name}`;

    const phone = document.createElement("span");
    phone.textContent = token.phone;

    details.append(title, phone);

    const actions = document.createElement("div");
    actions.className = "token-actions";

    const status = document.createElement("span");
    status.className = `status-badge status-badge--${token.status}`;
    status.textContent = token.status;
    actions.appendChild(status);

    if (token.status === "waiting") {
      const cancelButton = document.createElement("button");
      cancelButton.type = "button";
      cancelButton.className = "button button--secondary";
      cancelButton.textContent = "Cancel";
      cancelButton.setAttribute("aria-label", `Cancel token ${token.token}`);
      cancelButton.addEventListener("click", () => {
        const result = clinic.cancel(token.token);
        reportAction(result, `Token ${token.token} cancelled.`);
      });
      actions.appendChild(cancelButton);
    }

    row.append(details, actions);
    list.appendChild(row);
  }
}

const clinic = createClinic({ tokens: loadClinicTokens() });

for (const methodName of ["book", "cancel", "callNext"]) {
  const original = clinic[methodName].bind(clinic);
  clinic[methodName] = function (...args) {
    clinicSaveError = "";
    const result = original(...args);
    if (result.ok) {
      renderClinicTokens(clinic.getTokens());
      try {
        saveClinicTokens(clinic.getTokens());
      } catch (error) {
        clinicSaveError = "The change was made but could not be saved. It may not remain after refresh.";
      }
    }
    return result;
  };
}

function reportAction(result, successMessage) {
  if (!result.ok) {
    showMessage(result.error, "error");
  } else if (clinicSaveError) {
    showMessage(clinicSaveError, "error");
  } else {
    showMessage(successMessage, "success");
  }
}

document.getElementById("booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const phoneDigits = form.elements.phone.value;
  if (!/^[0-9]{10}$/.test(phoneDigits)) {
    showMessage("Enter exactly 10 digits after +92.", "error");
    return;
  }

  const result = clinic.book({
    name: form.elements.name.value,
    phone: `+92${phoneDigits}`
  });

  if (result.ok) {
    form.reset();
  }
  reportAction(result, `Booked token ${result.token}.`);
});

document.getElementById("call-next").addEventListener("click", () => {
  const result = clinic.callNext();
  reportAction(result, `Calling token ${result.token}.`);
});

renderClinicTokens(clinic.getTokens());
showMessage(clinicLoadError || "Ready. Book a patient or call next.", clinicLoadError ? "error" : "info");

window.clinic = clinic;
window.loadClinicTokens = loadClinicTokens;
window.saveClinicTokens = saveClinicTokens;

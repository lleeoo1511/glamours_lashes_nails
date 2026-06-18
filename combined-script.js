
/* ================= PHOTO STACK THUMB SLIDER FUNCTION ================= */

document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
  const cards = wrapper.querySelectorAll('.product-card');
  const nextBtn = wrapper.querySelector('.next');
  const prevBtn = wrapper.querySelector('.prev');
  let index = 0;

  function syncWrapperHeight() {
    const cssMinHeight = parseFloat(getComputedStyle(wrapper).minHeight) || 0;
    let tallestCard = 0;

    cards.forEach(card => {
      tallestCard = Math.max(tallestCard, card.offsetHeight);
    });

    wrapper.style.minHeight = `${Math.max(cssMinHeight, tallestCard + 8)}px`;
  }

  function applyCarouselState() {
    const prevIndex = (index - 1 + cards.length) % cards.length;
    const nextIndex = (index + 1) % cards.length;
    cards.forEach((card, i) => {
      card.classList.remove('active', 'prev', 'next', 'hidden');
      if (i === index) {
        card.classList.add('active');
      } else if (i === prevIndex) {
        card.classList.add('prev');
      } else if (i === nextIndex) {
        card.classList.add('next');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  applyCarouselState();
  syncWrapperHeight();

  nextBtn.addEventListener('click', () => {
    const nextIndex = (index + 1) % cards.length;
    index = nextIndex;
    applyCarouselState();
  });

  prevBtn.addEventListener('click', () => {
    const prevIndex = (index - 1 + cards.length) % cards.length;
    index = prevIndex;
    applyCarouselState();
  });

  /* Swipe Support */
  let startX = 0;

  wrapper.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  wrapper.addEventListener('touchend', e => {
    let endX = e.changedTouches[0].clientX;
    let diff = startX - endX;

    if (diff > 50) {
      const nextIndex = (index + 1) % cards.length;
      index = nextIndex;
      applyCarouselState();
    } else if (diff < -50) {
      const prevIndex = (index - 1 + cards.length) % cards.length;
      index = prevIndex;
      applyCarouselState();
    }
  });

  window.addEventListener('resize', syncWrapperHeight);
});

/* ================= Tilted card effect ================= */
(function enableTiltedCards() {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const cards = document.querySelectorAll(".product-card, .info-card");
  const maxTilt = 10; // degrees

  cards.forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      const xRatio = (e.clientX - rect.left) / rect.width;
      const yRatio = (e.clientY - rect.top) / rect.height;
      const rotY = (xRatio - 0.5) * maxTilt * 1.2;
      const rotX = (0.5 - yRatio) * maxTilt;

      card.style.setProperty("--card-rotX", `${rotX.toFixed(2)}deg`);
      card.style.setProperty("--card-rotY", `${rotY.toFixed(2)}deg`);
      card.style.setProperty("--card-translateY", "-6px");
      card.style.setProperty("--card-scale", "1.018");
      card.style.setProperty("--glow-x", `${Math.round(xRatio * 100)}%`);
      card.style.setProperty("--glow-y", `${Math.round(yRatio * 100)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-rotX", "0deg");
      card.style.setProperty("--card-rotY", "0deg");
      card.style.setProperty("--card-translateY", "0px");
      card.style.setProperty("--card-scale", "1");
    });
  });
})();

// ===== SIMPLE CART SYSTEM =====
let cart = [];
let suppressCartSave = false;
let toastTimeoutId = null;
const cartItemsEl = document.getElementById("cart-items");
const cartCountBadgeEl = document.getElementById("cart-count-badge");
const cartTotalEl = document.getElementById("cart-total");
const cartItemsTotalEl = document.getElementById("cart-items-total");
const cartDeliveryChargeEl = document.getElementById("cart-delivery-charge");
const cartDeliveryLabelEl = document.getElementById("cart-delivery-label");
const cartToggleBtnEl = document.getElementById("cart-toggle-btn");
const cartToggleCountEl = document.getElementById("cart-toggle-count");
const customerPhoneEl = document.getElementById("customer-phone");
const serviceTypeEl = document.getElementById("service-type");
const bookingDayEl = document.getElementById("booking-day");
const bookingMonthEl = document.getElementById("booking-month");
const bookingYearEl = document.getElementById("booking-year");
const calendarGridEl = document.getElementById("booking-calendar-grid");
const calendarMonthLabelEl = document.getElementById("calendar-month-label");
const calendarPrevEl = document.getElementById("calendar-prev");
const calendarNextEl = document.getElementById("calendar-next");
const bookingTimeEl = document.getElementById("booking-time");
const bookingTimePeriodEl = document.getElementById("booking-time-period");
const slotStatusEl = document.getElementById("slot-status");
const cartPanelEl = document.getElementById("cart-panel");
const adminSettingsToggleEl = document.getElementById("admin-settings-toggle");
const adminSettingsPanelEl = document.getElementById("admin-settings-panel");
const adminOpenTimeEl = document.getElementById("admin-open-time");
const adminCloseTimeEl = document.getElementById("admin-close-time");
const adminSlotCapacityEl = document.getElementById("admin-slot-capacity");
const adminLeadMinutesEl = document.getElementById("admin-lead-minutes");
const adminBlockDateEl = document.getElementById("admin-block-date");
const adminSettingsSaveEl = document.getElementById("admin-settings-save");
const adminResetSlotsEl = document.getElementById("admin-reset-slots");
const adminToggleDateAvailabilityEl = document.getElementById("admin-toggle-date-availability");
const CART_STORAGE_KEY = "glamours_lashes_booking_state_v1";
const SLOT_STORAGE_KEY = "glamours_lashes_slot_counts_v1";
const AVAILABILITY_SETTINGS_KEY = "glamours_lashes_availability_settings_v2";
const BLOCKED_DATES_KEY = "glamours_lashes_blocked_dates_v1";
const DEFAULT_AVAILABILITY_SETTINGS = {
  slotCapacityPerSlot: 3,
  openMinutes: 9 * 60,
  closeMinutes: 17 * 60,
  minLeadMinutes: 60
};
const ADMIN_SETTINGS_PASSWORD = "leo@2007";
const BOOKING_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwuFqyk0HTf1W5qwCPeM2X3ITvnjzWFWG87zKnQZp7YX1CCEM72IRSLr5u3E3pnlk4R/exec";
let bookingStatusTimeoutId = null;
let availabilitySettings = { ...DEFAULT_AVAILABILITY_SETTINGS };
let blockedDates = [];
let isAdminSettingsUnlocked = false;
let adminPasswordModalEl = null;
let adminPasswordInputEl = null;
let adminPasswordErrorEl = null;
let calendarViewYear = new Date().getFullYear();
let calendarViewMonth = new Date().getMonth();

function ensureAdminPasswordModal() {
  if (adminPasswordModalEl) return;

  adminPasswordModalEl = document.createElement("div");
  adminPasswordModalEl.className = "admin-password-modal hidden";
  adminPasswordModalEl.innerHTML = `
    <div class="admin-password-card" role="dialog" aria-modal="true" aria-label="Admin password">
      <h4>Admin Access</h4>
      <p>Enter password to edit availability settings.</p>
      <input id="admin-password-input" type="password" placeholder="Password" autocomplete="off">
      <div id="admin-password-error" class="admin-password-error">Incorrect password</div>
      <div class="admin-password-actions">
        <button id="admin-password-cancel" type="button">Cancel</button>
        <button id="admin-password-submit" type="button">Unlock</button>
      </div>
    </div>
  `;

  document.body.appendChild(adminPasswordModalEl);
  adminPasswordInputEl = adminPasswordModalEl.querySelector("#admin-password-input");
  adminPasswordErrorEl = adminPasswordModalEl.querySelector("#admin-password-error");

  const cancelBtn = adminPasswordModalEl.querySelector("#admin-password-cancel");
  const submitBtn = adminPasswordModalEl.querySelector("#admin-password-submit");

  cancelBtn?.addEventListener("click", function() {
    adminPasswordModalEl.classList.add("hidden");
  });

  submitBtn?.addEventListener("click", function() {
    const entered = String(adminPasswordInputEl?.value || "");
    if (entered === ADMIN_SETTINGS_PASSWORD) {
      isAdminSettingsUnlocked = true;
      adminPasswordModalEl.classList.add("hidden");
      adminPasswordErrorEl?.classList.remove("show");
      if (adminPasswordInputEl) adminPasswordInputEl.value = "";
      adminSettingsPanelEl?.classList.toggle("hidden");
      return;
    }
    adminPasswordErrorEl?.classList.add("show");
  });

  adminPasswordInputEl?.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      submitBtn?.click();
    } else if (e.key === "Escape") {
      cancelBtn?.click();
    }
  });
}

function openAdminPasswordModal() {
  ensureAdminPasswordModal();
  if (!adminPasswordModalEl) return;

  adminPasswordModalEl.classList.remove("hidden");
  adminPasswordErrorEl?.classList.remove("show");
  if (adminPasswordInputEl) {
    adminPasswordInputEl.value = "";
    adminPasswordInputEl.focus();
  }
}

function hideBookingStatus() {
  const existingOverlay = document.querySelector(".booking-status-overlay");
  if (existingOverlay) {
    existingOverlay.remove();
  }
  if (bookingStatusTimeoutId) {
    clearTimeout(bookingStatusTimeoutId);
    bookingStatusTimeoutId = null;
  }
}

function showBookingStatus(message, variant = "loading", durationMs = 0) {
  if (!cartPanelEl) return;

  hideBookingStatus();

  const overlay = document.createElement("div");
  overlay.className = `booking-status-overlay ${variant}`;
  const iconMarkup = variant === "success"
    ? '<div class="booking-status-icon" aria-hidden="true"><span class="booking-checkmark"></span></div>'
    : '<div class="booking-status-icon" aria-hidden="true"><span class="booking-clock"></span></div>';
  overlay.innerHTML = `
    <div class="booking-status-card">
      ${iconMarkup}
      <p class="booking-status-text">${message}</p>
    </div>
  `;
  cartPanelEl.appendChild(overlay);

  if (durationMs > 0) {
    bookingStatusTimeoutId = setTimeout(() => {
      hideBookingStatus();
    }, durationMs);
  }
}

function showPageToast(message) {
  let container = document.querySelector(".page-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "page-toast-container";
    document.body.appendChild(container);
  }

  const existingToast = container.querySelector(".page-toast");
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");
  toast.className = "page-toast";
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 250);
  }, 2200);
}

function toNumber(value) {
  return Number(value) || 0;
}

function parsePrice(priceText) {
  const numericParts = String(priceText).match(/\d+(\.\d+)?/g);
  if (!numericParts || numericParts.length === 0) return 0;
  return Number(numericParts[0]) || 0;
}

function formatRupees(amount) {
  return `\u20B9${Math.round(amount)}`;
}

function normalizePhoneNumber(value) {
  return String(value || "").replace(/[^\d]/g, "");
}

function normalizeManualTime(value) {
  const raw = String(value || "").trim();
  const match = raw.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return "";

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return "";

  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function formatTimeInputValue(value) {
  const digits = String(value || "").replace(/[^\d]/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

function parseHmToMinutes(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

function minutesToHm(total) {
  const safe = Math.max(0, Math.min(23 * 60 + 59, Number(total) || 0));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function minutesToDisplayHm(total) {
  const safe = Math.max(0, Math.min(23 * 60 + 59, Number(total) || 0));
  const hour24 = Math.floor(safe / 60);
  const minute = safe % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = (hour24 % 12) || 12;
  return `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
}

function loadAvailabilitySettings() {
  try {
    const raw = localStorage.getItem(AVAILABILITY_SETTINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    availabilitySettings = {
      slotCapacityPerSlot: Math.max(1, Number(parsed.slotCapacityPerSlot) || DEFAULT_AVAILABILITY_SETTINGS.slotCapacityPerSlot),
      openMinutes: Number.isFinite(Number(parsed.openMinutes)) ? Number(parsed.openMinutes) : DEFAULT_AVAILABILITY_SETTINGS.openMinutes,
      closeMinutes: Number.isFinite(Number(parsed.closeMinutes)) ? Number(parsed.closeMinutes) : DEFAULT_AVAILABILITY_SETTINGS.closeMinutes,
      minLeadMinutes: Math.max(0, Number(parsed.minLeadMinutes) || DEFAULT_AVAILABILITY_SETTINGS.minLeadMinutes)
    };
  } catch (err) {
    availabilitySettings = { ...DEFAULT_AVAILABILITY_SETTINGS };
  }

  if (availabilitySettings.closeMinutes <= availabilitySettings.openMinutes) {
    availabilitySettings.closeMinutes = availabilitySettings.openMinutes + 60;
  }
}

function saveAvailabilitySettings() {
  try {
    localStorage.setItem(AVAILABILITY_SETTINGS_KEY, JSON.stringify(availabilitySettings));
  } catch (err) {
    // Ignore storage failures
  }
}

function syncAvailabilityInputs() {
  if (adminOpenTimeEl) adminOpenTimeEl.value = minutesToHm(availabilitySettings.openMinutes);
  if (adminCloseTimeEl) adminCloseTimeEl.value = minutesToHm(availabilitySettings.closeMinutes);
  if (adminSlotCapacityEl) adminSlotCapacityEl.value = String(availabilitySettings.slotCapacityPerSlot);
  if (adminLeadMinutesEl) adminLeadMinutesEl.value = String(availabilitySettings.minLeadMinutes);
}

function dateToKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getDateKeyFromParts(day, monthName, year) {
  const monthIndex = getMonthIndex(monthName);
  const dayNumber = Number(day);
  const fullYear = Number(year);
  if (monthIndex < 0 || !dayNumber || !fullYear) return "";
  return `${fullYear}-${String(monthIndex + 1).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;
}

function loadBlockedDates() {
  try {
    const raw = localStorage.getItem(BLOCKED_DATES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    blockedDates = Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    blockedDates = [];
  }
}

function saveBlockedDates() {
  try {
    localStorage.setItem(BLOCKED_DATES_KEY, JSON.stringify(blockedDates));
  } catch (err) {
    // Ignore storage failures
  }
}

function isDateBlockedByKey(dateKey) {
  return blockedDates.includes(dateKey);
}

function isDayUnavailable(date) {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dateStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  if (dateStart < todayStart) return true;
  return isDateBlockedByKey(dateToKey(date));
}

function updateSelectedDateInputs(date) {
  if (!bookingDayEl || !bookingMonthEl || !bookingYearEl) return;
  const monthName = getMonthName(date.getMonth());
  bookingDayEl.value = String(date.getDate());
  bookingMonthEl.value = monthName;
  bookingYearEl.value = String(date.getFullYear());
}

function getMonthName(monthIndex) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return months[monthIndex] || "";
}

function renderBookingCalendar() {
  if (!calendarGridEl || !calendarMonthLabelEl) return;

  const firstDay = new Date(calendarViewYear, calendarViewMonth, 1);
  const startWeekDay = firstDay.getDay();
  const daysInMonth = new Date(calendarViewYear, calendarViewMonth + 1, 0).getDate();
  const selectedKey = getDateKeyFromParts(
    bookingDayEl?.value,
    bookingMonthEl?.value,
    bookingYearEl?.value
  );

  calendarMonthLabelEl.textContent = `${getMonthName(calendarViewMonth)} ${calendarViewYear}`;
  calendarGridEl.innerHTML = "";

  for (let i = 0; i < startWeekDay; i += 1) {
    const blank = document.createElement("button");
    blank.className = "calendar-day blank";
    blank.type = "button";
    blank.disabled = true;
    calendarGridEl.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(calendarViewYear, calendarViewMonth, day);
    const dateKey = dateToKey(date);
    const unavailable = isDayUnavailable(date);

    const dayBtn = document.createElement("button");
    dayBtn.type = "button";
    dayBtn.className = `calendar-day ${unavailable ? "unavailable" : "available"}`;
    dayBtn.textContent = String(day);
    dayBtn.dataset.dateKey = dateKey;
    if (dateKey === selectedKey) {
      dayBtn.classList.add("selected");
    }

    if (unavailable) {
      dayBtn.disabled = true;
    } else {
      dayBtn.addEventListener("click", function() {
        updateSelectedDateInputs(date);
        renderBookingCalendar();
        updateSlotStatus();
      });
    }

    calendarGridEl.appendChild(dayBtn);
  }
}

function getMonthIndex(monthName) {
  return [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ].indexOf(String(monthName || "").trim());
}

function getSelectedDate(day, monthName, year) {
  const dayNumber = Number(day);
  const monthIndex = getMonthIndex(monthName);
  const yearNumber = Number(year);
  if (!dayNumber || monthIndex < 0 || !yearNumber) return null;

  const date = new Date(yearNumber, monthIndex, dayNumber);
  if (
    Number.isNaN(date.getTime()) ||
    date.getMonth() !== monthIndex ||
    date.getDate() !== dayNumber
  ) {
    return null;
  }
  return date;
}

function to24Hour(timeValue, period) {
  const [hourText, minuteText] = String(timeValue || "").split(":");
  const hour12 = Number(hourText);
  const minute = Number(minuteText);
  if (
    Number.isNaN(hour12) ||
    Number.isNaN(minute) ||
    hour12 < 1 ||
    hour12 > 12 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }

  const normalizedPeriod = String(period || "").toUpperCase();
  if (normalizedPeriod !== "AM" && normalizedPeriod !== "PM") return null;

  let hour24 = hour12 % 12;
  if (normalizedPeriod === "PM") hour24 += 12;
  return { hour24, minute };
}

function getSlotStorage() {
  try {
    const raw = localStorage.getItem(SLOT_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (err) {
    return {};
  }
}

function setSlotStorage(slotState) {
  try {
    localStorage.setItem(SLOT_STORAGE_KEY, JSON.stringify(slotState || {}));
  } catch (err) {
    // Ignore storage failures
  }
}

function getSlotKey(day, monthName, year, timeValue, period) {
  return `${String(day).padStart(2, "0")} ${monthName} ${year}|${timeValue} ${period}`;
}

function evaluateSlotSelection(day, monthName, year, timeValue, period) {
  if (!day || !monthName || !year || !timeValue || !period) {
    return {
      ok: false,
      tone: "neutral",
      message: "Select date and time to check availability.",
      slotKey: null
    };
  }

  const selectedDate = getSelectedDate(day, monthName, year);
  if (!selectedDate) {
    return {
      ok: false,
      tone: "unavailable",
      message: "Please choose a valid date.",
      slotKey: null
    };
  }

  if (isDateBlockedByKey(dateToKey(selectedDate))) {
    return {
      ok: false,
      tone: "unavailable",
      message: "This date is marked unavailable by admin.",
      slotKey: null
    };
  }

  const hourMinute = to24Hour(timeValue, period);
  if (!hourMinute) {
    return {
      ok: false,
      tone: "unavailable",
      message: "Enter a valid time in hh:mm and select AM/PM.",
      slotKey: null
    };
  }

  const totalMinutes = hourMinute.hour24 * 60 + hourMinute.minute;
  if (totalMinutes < availabilitySettings.openMinutes || totalMinutes > availabilitySettings.closeMinutes) {
    return {
      ok: false,
      tone: "unavailable",
      message: `Available hours are ${minutesToDisplayHm(availabilitySettings.openMinutes)} to ${minutesToDisplayHm(availabilitySettings.closeMinutes)}.`,
      slotKey: null
    };
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const selectedStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());

  if (selectedStart < todayStart) {
    return {
      ok: false,
      tone: "unavailable",
      message: "Past dates are not available.",
      slotKey: null
    };
  }

  const selectedDateTime = new Date(selectedDate);
  selectedDateTime.setHours(hourMinute.hour24, hourMinute.minute, 0, 0);

  const minAllowed = new Date(now.getTime() + availabilitySettings.minLeadMinutes * 60 * 1000);
  if (selectedStart.getTime() === todayStart.getTime() && selectedDateTime < minAllowed) {
    const leadText = availabilitySettings.minLeadMinutes === 60
      ? "1 hour"
      : `${availabilitySettings.minLeadMinutes} minutes`;
    return {
      ok: false,
      tone: "unavailable",
      message: `For today, choose a slot at least ${leadText} ahead.`,
      slotKey: null
    };
  }

  const slotKey = getSlotKey(day, monthName, year, timeValue, period);
  const slotState = getSlotStorage();
  const bookedCount = Number(slotState[slotKey] || 0);

  if (bookedCount >= availabilitySettings.slotCapacityPerSlot) {
    return {
      ok: false,
      tone: "unavailable",
      message: "This slot is full. Please choose another time.",
      slotKey
    };
  }

  if (bookedCount === availabilitySettings.slotCapacityPerSlot - 1) {
    return {
      ok: true,
      tone: "limited",
      message: "Limited availability: only 1 spot left for this slot.",
      slotKey
    };
  }

  return {
    ok: true,
    tone: "available",
    message: "Slot available.",
    slotKey
  };
}

function updateSlotStatus() {
  if (!slotStatusEl) return;

  const day = String(bookingDayEl?.value || "").trim();
  const month = String(bookingMonthEl?.value || "").trim();
  const year = String(bookingYearEl?.value || "").trim();
  const timeValue = normalizeManualTime(bookingTimeEl?.value || "");
  const period = String(bookingTimePeriodEl?.value || "").trim();
  const result = evaluateSlotSelection(day, month, year, timeValue, period);

  slotStatusEl.className = `slot-status ${result.tone}`;
  slotStatusEl.textContent = result.message;
}

function reserveSlot(day, monthName, year, timeValue, period) {
  const slotKey = getSlotKey(day, monthName, year, timeValue, period);
  const slotState = getSlotStorage();
  const currentCount = Number(slotState[slotKey] || 0);
  slotState[slotKey] = currentCount + 1;
  setSlotStorage(slotState);
}

function loadCartState() {
  cart = [];
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return;

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed.cart)) {
      cart = parsed.cart;
    }
  } catch (err) {
    // Ignore invalid storage entries
  }
}

function saveCartState() {
  try {
    const payload = {
      cart
    };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    // Ignore storage failures
  }
}

function saveCartStateIfAllowed() {
  if (!suppressCartSave) {
    saveCartState();
  }
}

function clearCustomerDetails() {
  if (customerPhoneEl) customerPhoneEl.value = "";
  if (serviceTypeEl) serviceTypeEl.selectedIndex = 0;
  if (bookingDayEl) bookingDayEl.value = "";
  if (bookingMonthEl) bookingMonthEl.value = "";
  if (bookingYearEl) bookingYearEl.value = "";
  if (bookingTimeEl) bookingTimeEl.value = "";
  if (bookingTimePeriodEl) bookingTimePeriodEl.selectedIndex = 0;
  const now = new Date();
  calendarViewYear = now.getFullYear();
  calendarViewMonth = now.getMonth();
  renderBookingCalendar();
  updateSlotStatus();
}

function isReloadNavigation() {
  const navEntries = performance.getEntriesByType("navigation");
  if (navEntries && navEntries.length > 0) {
    return navEntries[0].type === "reload";
  }
  if (performance.navigation) {
    return performance.navigation.type === 1;
  }
  return false;
}

function renderCart() {
  const validEntries = cart
    .map((item, index) => ({ item, index }))
    .filter(entry => toNumber(entry.item.quantity) > 0);

  const totalItems = validEntries.reduce((sum, entry) => sum + toNumber(entry.item.quantity), 0);
  const itemsTotal = validEntries.reduce(
    (sum, entry) => sum + parsePrice(entry.item.price) * toNumber(entry.item.quantity),
    0
  );
  const deliveryCharge = 50;
  const grandTotal = itemsTotal + deliveryCharge;
  const deliverySummary = { label: "Booking fee", charge: 50 };

  if (cartToggleCountEl) {
    cartToggleCountEl.textContent = String(totalItems);
  }

  if (!cartItemsEl || !cartCountBadgeEl || !cartTotalEl || !cartItemsTotalEl || !cartDeliveryChargeEl || !cartDeliveryLabelEl) {
    saveCartStateIfAllowed();
    return;
  }

  cartCountBadgeEl.textContent = `${totalItems} service${totalItems === 1 ? "" : "s"}`;
  if (cartItemsTotalEl) {
    cartItemsTotalEl.textContent = formatRupees(itemsTotal);
  }
  if (cartDeliveryChargeEl) {
    cartDeliveryChargeEl.textContent = formatRupees(deliverySummary.charge);
  }
  if (cartDeliveryLabelEl) {
    cartDeliveryLabelEl.textContent = deliverySummary.label;
  }
  cartTotalEl.textContent = formatRupees(grandTotal);

  if (validEntries.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty-text">No service selected yet.</p>';
    saveCartStateIfAllowed();
    return;
  }

  cartItemsEl.innerHTML = validEntries.map(entry => `
    <div class="cart-item">
      <div class="cart-item-top">
        <div class="cart-item-text">
          <div class="cart-item-name">${entry.item.name}</div>
          <div class="cart-item-size">${entry.item.size}</div>
        </div>
        <button class="cart-remove-btn" data-index="${entry.index}" type="button">Remove</button>
      </div>
      <div class="cart-item-meta">
        <span>Qty: ${entry.item.quantity}</span>
        <span>${entry.item.price}</span>
      </div>
    </div>
  `).join("");

  saveCartStateIfAllowed();
}

function syncCartFromStorage() {
  suppressCartSave = true;
  loadCartState();
  renderCart();
  suppressCartSave = false;
}

window.addEventListener("storage", function(event) {
  if (event.key === CART_STORAGE_KEY) {
    syncCartFromStorage();
  }
});

window.addEventListener("focus", function() {
  syncCartFromStorage();
});

document.addEventListener("click", function(e) {

  const addBtn = e.target.closest(".add-to-cart-btn");
  if (addBtn) {

    const product = addBtn.closest(".product-card");

    const name = product.querySelector(".product-name").textContent;
    const size = product.querySelector(".product-size").textContent;
    const price = product.querySelector(".price").textContent;
    const quantity = 1;

    cart.push({
      name,
      size,
      price,
      quantity
    });

    showPageToast(`${name} added to booking`);
    renderCart();
  }

});

document.addEventListener("click", function(e) {
  const removeBtn = e.target.closest(".cart-remove-btn");
  if (!removeBtn) return;

  const index = Number(removeBtn.dataset.index);
  if (Number.isNaN(index) || !cart[index]) return;

  const removedItem = cart[index];
  cart.splice(index, 1);
  renderCart();
  showPageToast(`${removedItem.name} removed from booking`);
});

const orderAllBtnEl = document.getElementById("order-all-btn");
if (orderAllBtnEl) {
orderAllBtnEl.addEventListener("click", async function() {

  const validItems = cart.filter(item => Number(item.quantity) > 0);
  const totalQuantity = validItems.reduce((sum, item) => sum + Number(item.quantity), 0);
  const customerPhoneRaw = String(customerPhoneEl.value || "").trim();
  const serviceType = String(serviceTypeEl.value || "").trim();
  const preferredDay = String(bookingDayEl?.value || "").trim();
  const preferredMonth = String(bookingMonthEl?.value || "").trim();
  const preferredYear = String(bookingYearEl?.value || "").trim();
  const preferredDate = preferredDay && preferredMonth && preferredYear ? `${preferredDay} ${preferredMonth} ${preferredYear}` : "";
  const preferredTimeValue = normalizeManualTime(bookingTimeEl?.value || "");
  const preferredTimePeriod = String(bookingTimePeriodEl?.value || "").trim();
  const preferredTime = preferredTimeValue && preferredTimePeriod ? `${preferredTimeValue} ${preferredTimePeriod}` : "";
  const customerPhone = normalizePhoneNumber(customerPhoneRaw);
  const deliveryCharge = 50;

  if (totalQuantity === 0) {
    showPageToast("No services in your booking yet");
    return;
  }

  if (!customerPhone || customerPhone.length < 10) {
    showPageToast("Please enter a valid phone number");
    customerPhoneEl.focus();
    return;
  }

  if (!serviceType) {
    showPageToast("Please select appointment type");
    serviceTypeEl.focus();
    return;
  }

  if (!preferredDay || !preferredMonth || !preferredYear) {
    showPageToast("Please choose your preferred date from calendar");
    calendarGridEl?.focus();
    return;
  }

  if (!preferredTimeValue) {
    showPageToast("Please enter time in hh:mm format");
    bookingTimeEl?.focus();
    return;
  }

  if (!preferredTimePeriod) {
    showPageToast("Please choose AM or PM");
    bookingTimePeriodEl?.focus();
    return;
  }

  const slotCheck = evaluateSlotSelection(
    preferredDay,
    preferredMonth,
    preferredYear,
    preferredTimeValue,
    preferredTimePeriod
  );
  if (!slotCheck.ok) {
    showPageToast(slotCheck.message);
    updateSlotStatus();
    bookingTimeEl?.focus();
    return;
  }

  const webhookUrl = String(BOOKING_WEBHOOK_URL || "").trim();
  if (!webhookUrl) {
    showPageToast("Paste your Apps Script Web App URL in combined-script.js");
    return;
  }

  const itemsTotal = validItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * Number(item.quantity),
    0
  );
  const grandTotal = itemsTotal + deliveryCharge;

  const payload = {
    bookingId: `BKG-${Date.now()}`,
    bookedAt: new Date().toISOString(),
    customer: {
      phone: customerPhone,
      appointmentType: serviceType,
      preferredDate,
      preferredTime,
      location: "In studio"
    },
    items: validItems.map(item => ({
      name: item.name,
      size: item.size,
      quantity: Number(item.quantity),
      unitPrice: parsePrice(item.price),
      lineTotal: parsePrice(item.price) * Number(item.quantity)
    })),
    totals: {
      itemsTotal,
      deliveryCharge,
      grandTotal
    }
  };

  const originalLabel = orderAllBtnEl.textContent;
  orderAllBtnEl.disabled = true;
  orderAllBtnEl.textContent = "Booking...";
  showBookingStatus("Please wait while we confirm your booking...", "loading");

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let responseData = null;
    try {
      responseData = responseText ? JSON.parse(responseText) : null;
    } catch (parseErr) {
      responseData = null;
    }

    if (!response.ok) {
      throw new Error(`Booking request failed with status ${response.status}`);
    }

    if (responseData && responseData.ok === false) {
      throw new Error(responseData.error || "Apps Script returned an error");
    }

    cart = [];
    reserveSlot(preferredDay, preferredMonth, preferredYear, preferredTimeValue, preferredTimePeriod);
    clearCustomerDetails();
    renderCart();
    showBookingStatus("Booking confirmed successfully.", "success", 2200);
  } catch (err) {
    hideBookingStatus();
    showPageToast(`Booking failed: ${err.message || "Unknown error"}`);
  } finally {
    orderAllBtnEl.disabled = false;
    orderAllBtnEl.textContent = originalLabel;
  }
});
}

if (serviceTypeEl) {
  serviceTypeEl.addEventListener("change", function() {
    renderCart();
  });
}

if (calendarPrevEl) {
  calendarPrevEl.addEventListener("click", function() {
    calendarViewMonth -= 1;
    if (calendarViewMonth < 0) {
      calendarViewMonth = 11;
      calendarViewYear -= 1;
    }
    renderBookingCalendar();
  });
}

if (calendarNextEl) {
  calendarNextEl.addEventListener("click", function() {
    calendarViewMonth += 1;
    if (calendarViewMonth > 11) {
      calendarViewMonth = 0;
      calendarViewYear += 1;
    }
    renderBookingCalendar();
  });
}

if (bookingTimeEl) {
  bookingTimeEl.addEventListener("input", function() {
    const formatted = formatTimeInputValue(bookingTimeEl.value);
    if (bookingTimeEl.value !== formatted) {
      bookingTimeEl.value = formatted;
    }
    updateSlotStatus();
  });
}

if (bookingTimePeriodEl) {
  bookingTimePeriodEl.addEventListener("change", updateSlotStatus);
}

if (adminSettingsToggleEl && adminSettingsPanelEl) {
  adminSettingsToggleEl.addEventListener("click", function() {
    if (!isAdminSettingsUnlocked) {
      openAdminPasswordModal();
      return;
    }
    adminSettingsPanelEl.classList.toggle("hidden");
  });
}

if (adminSettingsSaveEl) {
  adminSettingsSaveEl.addEventListener("click", function() {
    const openMinutes = parseHmToMinutes(adminOpenTimeEl?.value || "");
    const closeMinutes = parseHmToMinutes(adminCloseTimeEl?.value || "");
    const slotCapacity = Number(adminSlotCapacityEl?.value || "");
    const leadMinutes = Number(adminLeadMinutesEl?.value || "");

    if (openMinutes === null || closeMinutes === null) {
      showPageToast("Enter valid open and close time");
      return;
    }
    if (closeMinutes <= openMinutes) {
      showPageToast("Close time must be after open time");
      return;
    }
    if (!slotCapacity || slotCapacity < 1) {
      showPageToast("Capacity must be at least 1");
      return;
    }
    if (leadMinutes < 0) {
      showPageToast("Lead minutes cannot be negative");
      return;
    }

    availabilitySettings = {
      slotCapacityPerSlot: Math.floor(slotCapacity),
      openMinutes,
      closeMinutes,
      minLeadMinutes: Math.floor(leadMinutes)
    };
    saveAvailabilitySettings();
    syncAvailabilityInputs();
    updateSlotStatus();
    showPageToast("Availability settings saved");
  });
}

if (adminToggleDateAvailabilityEl) {
  adminToggleDateAvailabilityEl.addEventListener("click", function() {
    const raw = String(adminBlockDateEl?.value || "").trim();
    if (!raw) {
      showPageToast("Choose a date to toggle");
      return;
    }

    if (blockedDates.includes(raw)) {
      blockedDates = blockedDates.filter(dateKey => dateKey !== raw);
      showPageToast("Date set to available");
    } else {
      blockedDates.push(raw);
      showPageToast("Date set to unavailable");
    }

    saveBlockedDates();
    renderBookingCalendar();
    updateSlotStatus();
  });
}

if (adminResetSlotsEl) {
  adminResetSlotsEl.addEventListener("click", function() {
    localStorage.removeItem(SLOT_STORAGE_KEY);
    updateSlotStatus();
    showPageToast("Slot usage reset");
  });
}
if (cartToggleBtnEl) {
  cartToggleBtnEl.addEventListener("click", function() {
    saveCartState();
    const onCartPage = document.body.classList.contains("cart-page");
    if (onCartPage) {
      if (window.opener && !window.opener.closed) {
        window.opener.focus();
      } else {
        window.location.href = "index.html";
      }
      return;
    }

    const cartWindow = window.open("cart.html", "glamours_lashes_booking");
    if (cartWindow) {
      cartWindow.focus();
    }
  });
}

const returnBtnEl = document.getElementById("return-btn");
if (returnBtnEl) {
  returnBtnEl.addEventListener("click", function() {
    if (window.opener && !window.opener.closed) {
      window.opener.focus();
      window.close();
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  });
}

if (isReloadNavigation()) {
  localStorage.removeItem(CART_STORAGE_KEY);
  cart = [];
}

loadCartState();
loadAvailabilitySettings();
loadBlockedDates();
syncAvailabilityInputs();
clearCustomerDetails();
renderCart();

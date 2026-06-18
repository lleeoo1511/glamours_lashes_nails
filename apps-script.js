const SHEET_NAME = "Glamour";
const BOOKING_HEADERS = [
  "Booking ID",
  "Booked At",
  "Customer Phone",
  "Preferred Date",
  "Preferred Time",
  "Lashes",
  "Nails",
  "Items",
  "Total Price"
];

function doPost(e) {
  try {
    const rawBody = e && e.postData ? e.postData.contents : "";
    if (!rawBody) return jsonResponse({ ok: false, error: "Empty request body" });

    const payload = JSON.parse(rawBody);
    validateBookingPayload(payload);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    ensureHeaderRow(sheet);

    const customer = payload.customer || {};
    const items = Array.isArray(payload.items) ? payload.items : [];

    const itemSummary = items
      .map(function(item) {
        const qty = Number(item.quantity || 0);
        const safeQty = Number.isFinite(qty) ? qty : 0;
        const unitPrice = Number(item.unitPrice || 0);
        const safeUnitPrice = Number.isFinite(unitPrice) ? unitPrice : 0;
        return `${item.name || ""} (${item.size || ""}) x${safeQty} @ ${safeUnitPrice}`;
      })
      .join(" | ");

    const categorized = categorizeSelections(items);
    const computedTotal = items.reduce(function(sum, item) {
      const qty = Number(item.quantity || 0);
      const unitPrice = Number(item.unitPrice || 0);
      const lineTotal = Number(item.lineTotal || 0);

      if (Number.isFinite(lineTotal) && lineTotal > 0) {
        return sum + lineTotal;
      }
      if (Number.isFinite(qty) && Number.isFinite(unitPrice)) {
        return sum + qty * unitPrice;
      }
      return sum;
    }, 0);

    sheet.appendRow([
      String(payload.bookingId || ""),
      String(payload.bookedAt || ""),
      String(customer.phone || ""),
      String(customer.preferredDate || ""),
      String(customer.preferredTime || ""),
      categorized.lashes,
      categorized.nails,
      itemSummary,
      Math.round(Number.isFinite(computedTotal) ? computedTotal : 0)
    ]);

    return jsonResponse({ ok: true, message: "Booking saved to Glamour sheet" });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Unknown error" });
  }
}

function validateBookingPayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid payload");
  }

  const customer = payload.customer || {};
  const phone = String(customer.phone || "").replace(/[^\d]/g, "");
  const preferredDate = String(customer.preferredDate || "").trim();
  const preferredTime = String(customer.preferredTime || "").trim();

  if (!String(payload.bookingId || "").trim()) {
    throw new Error("Missing booking ID");
  }
  if (!String(payload.bookedAt || "").trim()) {
    throw new Error("Missing booking timestamp");
  }
  if (phone.length < 10) {
    throw new Error("Invalid customer phone");
  }
  if (!preferredDate) {
    throw new Error("Missing preferred date");
  }
  if (!preferredTime) {
    throw new Error("Missing preferred time");
  }

  const items = Array.isArray(payload.items) ? payload.items : [];
  if (!items.length) {
    throw new Error("No booking items");
  }

  items.forEach(function(item) {
    const qty = Number(item.quantity || 0);
    if (!String(item.name || "").trim() || qty <= 0) {
      throw new Error("Invalid item entry");
    }
  });
}

function ensureHeaderRow(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow === 0) {
    sheet.getRange(1, 1, 1, BOOKING_HEADERS.length).setValues([BOOKING_HEADERS]);
    return;
  }

  const firstRow = sheet
    .getRange(1, 1, 1, BOOKING_HEADERS.length)
    .getValues()[0]
    .map(function(value) {
      return String(value || "").trim();
    });

  const hasAnyHeaderValue = firstRow.some(function(value) {
    return value !== "";
  });

  const sameHeaders =
    firstRow.length === BOOKING_HEADERS.length &&
    firstRow.every(function(value, index) {
      return value === BOOKING_HEADERS[index];
    });

  if (!hasAnyHeaderValue || !sameHeaders) {
    sheet.getRange(1, 1, 1, BOOKING_HEADERS.length).setValues([BOOKING_HEADERS]);
  }
}

function categorizeSelections(items) {
  const lashNames = [];
  const nailNames = [];

  items.forEach(function(item) {
    const name = String(item.name || "").trim();
    if (!name) return;

    const lowered = name.toLowerCase();

    const isNail =
      lowered.includes("nail") ||
      lowered.includes("gel polish") ||
      lowered.includes("nails extension") ||
      lowered.includes("art");

    const isLash =
      lowered.includes("lash") ||
      lowered.includes("classic") ||
      lowered.includes("hybrid") ||
      lowered.includes("cat eye") ||
      lowered.includes("anime") ||
      lowered.includes("wispy") ||
      lowered.includes("volume") ||
      lowered.includes("lifting") ||
      lowered.includes("tint");

    if (isNail) nailNames.push(name);
    if (isLash) lashNames.push(name);
  });

  const uniqueLashes = Array.from(new Set(lashNames));
  const uniqueNails = Array.from(new Set(nailNames));

  return {
    lashes: uniqueLashes.length ? uniqueLashes.join(", ") : "Not selected",
    nails: uniqueNails.length ? uniqueNails.join(", ") : "Not selected"
  };
}

// Run once from Apps Script editor if your sheet still has old extra columns/data.
function cleanGlamourSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) return;

  ensureHeaderRow(sheet);

  const lastCol = sheet.getLastColumn();
  if (lastCol > BOOKING_HEADERS.length) {
    sheet
      .getRange(1, BOOKING_HEADERS.length + 1, sheet.getMaxRows(), lastCol - BOOKING_HEADERS.length)
      .clearContent();
  }
}

function jsonResponse(obj) {
  const output = ContentService.createTextOutput(JSON.stringify(obj));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}

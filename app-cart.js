(function () {
  const el = React.createElement;

  function AppCart() {
    return el(
      React.Fragment,
      null,
      el(
        "button",
        { id: "cart-toggle-btn", className: "cart-toggle-btn", "aria-label": "Back to services", "aria-expanded": "true", type: "button" },
        el("i", { className: "fas fa-calendar-check" }),
        el("span", { id: "cart-toggle-count", className: "cart-toggle-count" }, "0")
      ),
      el(
        "div",
        { className: "cart-page-header" },
        el("h1", null, "Your Booking"),
        el("p", null, "Review services and confirm your slot.")
      ),
      el(
        "div",
        { id: "cart-panel", className: "cart-panel open" },
        el(
          "div",
          { className: "cart-panel-header" },
          el("h3", null, "Your Booking"),
          el("span", { id: "cart-count-badge" }, "0 services")
        ),
        el(
          "div",
          { id: "cart-items", className: "cart-items" },
          el("p", { className: "cart-empty-text" }, "No service selected yet.")
        ),
        el(
          "div",
          { className: "customer-details" },
          el("h4", null, "Booking Details"),
          el("label", { htmlFor: "customer-phone" }, "Phone Number"),
          el("input", { id: "customer-phone", type: "tel", inputMode: "numeric", placeholder: "Enter your phone number" }),
          el("label", { htmlFor: "service-type" }, "Appointment Type"),
          el(
            "select",
            { id: "service-type" },
            el("option", { value: "Studio", defaultValue: true }, "In Studio")
          ),
          el("label", { htmlFor: "booking-day" }, "Preferred Date"),
          el(
            "div",
            { className: "booking-calendar" },
            el(
              "div",
              { className: "booking-calendar-header" },
              el("button", { id: "calendar-prev", className: "calendar-nav-btn", type: "button", "aria-label": "Previous month" }, "\u2039"),
              el("strong", { id: "calendar-month-label" }, "Month"),
              el("button", { id: "calendar-next", className: "calendar-nav-btn", type: "button", "aria-label": "Next month" }, "\u203a")
            ),
            el(
              "div",
              { className: "booking-calendar-weekdays" },
              el("span", null, "Sun"),
              el("span", null, "Mon"),
              el("span", null, "Tue"),
              el("span", null, "Wed"),
              el("span", null, "Thu"),
              el("span", null, "Fri"),
              el("span", null, "Sat")
            ),
            el("div", { id: "booking-calendar-grid", className: "booking-calendar-grid", tabIndex: "-1" }),
            el(
              "div",
              { className: "booking-calendar-legend" },
              el("span", null, el("i", { className: "legend-dot available" }), "Available"),
              el("span", null, el("i", { className: "legend-dot unavailable" }), "Unavailable")
            ),
            el("input", { id: "booking-day", type: "hidden" }),
            el("input", { id: "booking-month", type: "hidden" }),
            el("input", { id: "booking-year", type: "hidden" })
          ),
          el("label", { htmlFor: "booking-time" }, "Preferred Time"),
          el(
            "div",
            { className: "booking-time-row" },
            el("input", { id: "booking-time", type: "text", inputMode: "numeric", placeholder: "Time (hh:mm)" }),
            el(
              "select",
              { id: "booking-time-period" },
              el("option", { value: "", defaultValue: true }, "AM/PM"),
              el("option", { value: "AM" }, "AM"),
              el("option", { value: "PM" }, "PM")
            )
          ),
          el("div", { id: "slot-status", className: "slot-status neutral" }, "Select date and time to check availability.")
        ),
        el(
          "div",
          { className: "cart-panel-footer" },
          el(
            "div",
            { className: "cart-summary" },
            el("div", { className: "cart-summary-row" }, el("span", null, "Service total"), el("strong", { id: "cart-items-total" }, "\u20B90")),
            el("div", { className: "cart-summary-row" }, el("span", { id: "cart-delivery-label" }, "Booking fee"), el("strong", { id: "cart-delivery-charge" }, "\u20B950")),
            el("div", { className: "cart-summary-row cart-summary-row-grand" }, el("span", null, "Booking total"), el("strong", { id: "cart-total" }, "\u20B90"))
          )
        )
      ),
      el(
        "div",
        { id: "cart-bar", className: "cart-bar cart-bar-split open" },
        el("button", { id: "return-btn", className: "return-btn", type: "button" }, el("span", { className: "return-arrow" }, "\u2190"), "Return"),
        el("button", { id: "order-all-btn", type: "button" }, "Book Slot")
      ),
      el(
        "div",
        { className: "admin-settings-wrap" },
        el("button", { id: "admin-settings-toggle", className: "admin-settings-toggle", type: "button" }, "Admin availability settings"),
        el(
          "div",
          { id: "admin-settings-panel", className: "admin-settings-panel hidden" },
          el("div", { className: "admin-settings-row" }, el("label", { htmlFor: "admin-open-time" }, "Open"), el("input", { id: "admin-open-time", type: "time" })),
          el("div", { className: "admin-settings-row" }, el("label", { htmlFor: "admin-close-time" }, "Close"), el("input", { id: "admin-close-time", type: "time" })),
          el("div", { className: "admin-settings-row" }, el("label", { htmlFor: "admin-slot-capacity" }, "Capacity / slot"), el("input", { id: "admin-slot-capacity", type: "number", min: "1", step: "1" })),
          el("div", { className: "admin-settings-row" }, el("label", { htmlFor: "admin-lead-minutes" }, "Lead minutes"), el("input", { id: "admin-lead-minutes", type: "number", min: "0", step: "5" })),
          el("div", { className: "admin-settings-row" }, el("label", { htmlFor: "admin-block-date" }, "Toggle date"), el("input", { id: "admin-block-date", type: "date" })),
          el(
            "div",
            { className: "admin-settings-actions" },
            el("button", { id: "admin-settings-save", type: "button" }, "Save"),
            el("button", { id: "admin-reset-slots", type: "button" }, "Reset slot usage"),
            el("button", { id: "admin-toggle-date-availability", type: "button" }, "Toggle Date Availability")
          )
        )
      )
    );
  }

  const rootEl = document.getElementById("app-cart");
  const root = ReactDOM.createRoot(rootEl);
  ReactDOM.flushSync(function () {
    root.render(el(AppCart));
  });
})();

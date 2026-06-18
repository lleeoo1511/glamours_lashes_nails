(function () {
  const el = React.createElement;

  const { useEffect, useState, useRef } = React;

  const lashServices = [
    {
      name: "Classic",
      size: "Lash extension service",
      price: "Rs 500",
      badge: "Classic",
      image: "./classic.jpeg",
      alt: "Classic lashes sample",
      category: "polaroid",
      frame: "polaroid-mini",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./classic.jpeg", alt: "Classic lashes sample", position: "50% 50%", scale: 1 },
        { src: "./classic.jpeg", alt: "Classic lashes second sample", position: "50% 42%", scale: 1.12 },
        { src: "./classic.jpeg", alt: "Classic lashes third sample", position: "42% 50%", scale: 1.22 }
      ]
    },
    {
      name: "Hybrid",
      size: "Lash extension service",
      price: "Rs 700",
      badge: "Hybrid",
      image: "./Hybrid.jpg",
      alt: "Hybrid lashes sample",
      category: "polaroid",
      frame: "polaroid-standard",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./Hybrid.jpg", alt: "Hybrid lashes sample", position: "50% 50%", scale: 1 },
        { src: "./Hybrid.jpg", alt: "Hybrid lashes second sample", position: "48% 43%", scale: 1.12 },
        { src: "./Hybrid.jpg", alt: "Hybrid lashes third sample", position: "56% 54%", scale: 1.2 }
      ]
    },
    {
      name: "Cat Eye",
      size: "Lash extension service",
      price: "Rs 700",
      badge: "Cat Eye",
      image: "./cat.jpg",
      alt: "Cat eye lashes sample",
      category: "polaroid",
      frame: "polaroid-large",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./cat.jpg", alt: "Cat eye lashes sample", position: "50% 50%", scale: 1 },
        { src: "./cat.jpg", alt: "Cat eye lashes second sample", position: "62% 46%", scale: 1.12 },
        { src: "./cat.jpg", alt: "Cat eye lashes third sample", position: "38% 50%", scale: 1.18 }
      ]
    },
    {
      name: "Anime",
      size: "Lash extension service",
      price: "Rs 800",
      badge: "Anime",
      image: "./anime.jpeg",
      alt: "Anime lashes sample",
      category: "polaroid",
      frame: "polaroid-jumbo",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./anime.jpeg", alt: "Anime lashes sample", position: "50% 50%", scale: 1 },
        { src: "./anime.jpeg", alt: "Anime lashes second sample", position: "52% 40%", scale: 1.14 },
        { src: "./anime.jpeg", alt: "Anime lashes third sample", position: "44% 54%", scale: 1.22 }
      ]
    },
    {
      name: "Wispy",
      size: "Lash extension service",
      price: "Rs 800",
      badge: "Wispy",
      image: "./wispy.jpeg",
      alt: "Wispy lashes sample",
      category: "polaroid",
      frame: "polaroid-mini",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./wispy.jpeg", alt: "Wispy lashes sample", position: "50% 50%", scale: 1 },
        { src: "./wispy.jpeg", alt: "Wispy lashes second sample", position: "48% 42%", scale: 1.12 },
        { src: "./wispy.jpeg", alt: "Wispy lashes third sample", position: "58% 52%", scale: 1.18 }
      ]
    },
    {
      name: "Volume",
      size: "Lash extension service",
      price: "Rs 900",
      badge: "Volume",
      image: "./volume.jpeg",
      alt: "Volume lashes sample",
      category: "polaroid",
      frame: "polaroid-standard",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./volume.jpeg", alt: "Volume lashes sample", position: "50% 50%", scale: 1 },
        { src: "./volume.jpeg", alt: "Volume lashes second sample", position: "43% 48%", scale: 1.13 },
        { src: "./volume.jpeg", alt: "Volume lashes third sample", position: "63% 48%", scale: 1.13 }
      ]
    },
    {
      name: "Mega Volume",
      size: "Lash extension service",
      price: "Rs 1000",
      badge: "Mega",
      image: "./megavolume.png",
      alt: "Mega volume lashes sample",
      category: "polaroid",
      frame: "polaroid-large",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./megavolume.png", alt: "Mega volume lashes sample", position: "50% 50%", scale: 1 },
        { src: "./megavolume.png", alt: "Mega volume lashes second sample", position: "50% 42%", scale: 1.12 },
        { src: "./megavolume.png", alt: "Mega volume lashes third sample", position: "40% 52%", scale: 1.2 }
      ]
    },
    {
      name: "Lifting with Tint",
      size: "Lash lifting service with tint",
      price: "Rs 500",
      badge: "Lift + Tint",
      image: "./lifting.png",
      alt: "Lash lifting with tint sample",
      category: "polaroid",
      frame: "polaroid-jumbo",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./lifting.png", alt: "Lash lifting with tint sample", position: "50% 50%", scale: 1 },
        { src: "./lifting.png", alt: "Lash lifting with tint second sample", position: "50% 43%", scale: 1.14 },
        { src: "./lifting.png", alt: "Lash lifting with tint third sample", position: "58% 52%", scale: 1.2 }
      ]
    },
    {
      name: "Lifting without Tint",
      size: "Lash lifting service without tint",
      price: "Rs 500",
      badge: "Lift Only",
      image: "./lifting.png",
      alt: "Lash lifting without tint sample",
      category: "polaroid",
      frame: "polaroid-mini",
      icon: "fas fa-camera-retro",
      slides: [
        { src: "./lifting.png", alt: "Lash lifting without tint sample", position: "50% 50%", scale: 1 },
        { src: "./lifting.png", alt: "Lash lifting without tint second sample", position: "44% 46%", scale: 1.12 },
        { src: "./lifting.png", alt: "Lash lifting without tint third sample", position: "60% 48%", scale: 1.18 }
      ]
    }
  ];

  const nailServices = [
    { name: "Nails Extension - One Hand", size: "Extension service", price: "Rs 500", badge: "One Hand", image: "./nail.jpg", alt: "Nail extension one hand sample", category: "nails", frame: "frame-small", icon: "fas fa-hand-sparkles" },
    { name: "Nails Extension - Both Hands", size: "Extension service", price: "Rs 1000", badge: "Both Hands", image: "./nail.jpg", alt: "Nail extension both hands sample", category: "nails", frame: "frame-medium", icon: "fas fa-hand-sparkles" },
    { name: "Gel Polish - One Hand", size: "Gel polish service", price: "Rs 250", badge: "Gel - One", image: "./classic.jpeg", alt: "Gel polish one hand sample", category: "nails", frame: "frame-large", icon: "fas fa-hand-sparkles" },
    { name: "Gel Polish - Both Hands", size: "Gel polish service", price: "Rs 500", badge: "Gel - Both", image: "./Hybrid.jpg", alt: "Gel polish both hands sample", category: "nails", frame: "frame-xlarge", icon: "fas fa-hand-sparkles" },
    { name: "Details Art (Extra Charges)", size: "Based on design complexity", price: "Rs 100 - Rs 500", badge: "Art", image: "./anime.jpeg", alt: "Details art sample", category: "nails", frame: "frame-medium", icon: "fas fa-paintbrush" }
  ];

  function BorderGlow(props) {
    const { children, className, radius } = props;
    const wrapperRef = useRef(null);

    useEffect(() => {
      const node = wrapperRef.current;
      if (!node) return undefined;

      const setCenter = () => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--glow-x", `${rect.width / 2}px`);
        node.style.setProperty("--glow-y", `${rect.height / 2}px`);
      };

      const handlePointerMove = (event) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
        node.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
        node.dataset.glowReady = "true";
      };

      const handlePointerLeave = () => {
        node.dataset.glowReady = "false";
        setCenter();
      };

      const handleFocus = () => {
        node.dataset.glowReady = "true";
        setCenter();
      };

      const handleBlur = () => {
        node.dataset.glowReady = "false";
      };

      setCenter();
      node.dataset.glowReady = "false";

      node.addEventListener("pointermove", handlePointerMove);
      node.addEventListener("pointerleave", handlePointerLeave);
      node.addEventListener("focusin", handleFocus);
      node.addEventListener("focusout", handleBlur);
      window.addEventListener("resize", setCenter);

      return () => {
        node.removeEventListener("pointermove", handlePointerMove);
        node.removeEventListener("pointerleave", handlePointerLeave);
        node.removeEventListener("focusin", handleFocus);
        node.removeEventListener("focusout", handleBlur);
        window.removeEventListener("resize", setCenter);
      };
    }, []);

    const mergedClass = ["border-glow", className].filter(Boolean).join(" ");
    const style = radius ? { "--glow-radius": `${radius}px` } : undefined;

    return el("div", { ref: wrapperRef, className: mergedClass, style }, children);
  }

  function ProductImageSlider({ item }) {
    const slides = item.slides && item.slides.length
      ? item.slides
      : [{ src: item.image, alt: item.alt, position: "center", scale: 1 }];
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
      setActiveSlide(0);
    }, [item.name]);

    useEffect(() => {
      if (slides.length < 2 || isPaused) return undefined;
      const id = window.setInterval(() => {
        setActiveSlide(current => (current + 1) % slides.length);
      }, 3600);
      return () => window.clearInterval(id);
    }, [slides.length, isPaused]);

    const goToSlide = (delta) => {
      setActiveSlide(current => (current + delta + slides.length) % slides.length);
    };

    const pause = () => setIsPaused(true);
    const resume = () => setIsPaused(false);

    return el(
      "div",
      {
        className: "lash-image-slider",
        "aria-roledescription": "carousel",
        onMouseEnter: pause,
        onMouseLeave: resume,
        onFocus: pause,
        onBlur: resume
      },
      slides.map((slide, slideIndex) =>
        el("img", {
          key: `${slide.src}-${slideIndex}`,
          className: ["product-photo", "lash-slide", slideIndex === activeSlide ? "is-active" : ""].join(" ").trim(),
          src: slide.src,
          alt: slide.alt,
          style: {
            objectPosition: slide.position || "center",
            "--slide-scale": String(slide.scale || 1)
          }
        })
      ),
      slides.length > 1 &&
        el(
          React.Fragment,
          null,
          el(
            "button",
            { className: "lash-gallery-control prev", type: "button", "aria-label": `Previous ${item.name} photo`, onClick: () => goToSlide(-1) },
            el("i", { className: "fas fa-chevron-left", "aria-hidden": "true" })
          ),
          el(
            "button",
            { className: "lash-gallery-control next", type: "button", "aria-label": `Next ${item.name} photo`, onClick: () => goToSlide(1) },
            el("i", { className: "fas fa-chevron-right", "aria-hidden": "true" })
          ),
          el(
            "div",
            { className: "lash-gallery-dots", "aria-hidden": "true" },
            slides.map((slide, slideIndex) =>
              el("span", {
                key: `${slide.src}-dot-${slideIndex}`,
                className: ["lash-gallery-dot", slideIndex === activeSlide ? "is-active" : ""].join(" ").trim()
              })
            )
          )
        )
    );
  }

  function serviceCard(item, idx, revealReady) {
    const cardClasses = ["product-card", "reveal-card"];
    if (revealReady) {
      cardClasses.push("is-visible");
    }

    return el(
      "div",
      {
        className: cardClasses.join(" "),
        "data-category": item.category,
        style: revealReady ? { transitionDelay: `${idx * 80}ms` } : undefined
      },
      el(
        "div",
        { className: "product-image" },
        el(
          "div",
          { className: "image-placeholder has-gallery " + item.frame },
          el(ProductImageSlider, { item }),
          el("i", { className: `${item.icon} placeholder-icon`, "aria-hidden": "true" }),
          el("span", { className: "size-badge" }, item.badge)
        )
      ),
      el(
        "div",
        { className: "product-info" },
        el("h3", { className: "product-name" }, item.name),
        el("p", { className: "product-size" }, item.size),
        el(
          "div",
          { className: "price-tag" },
          el("span", { className: "price" }, item.price),
          el("span", { className: "per-unit" }, "per session"),
          el("button", { className: "add-to-cart-btn", type: "button" }, "Add to Booking")
        )
      )
    );
  }

  function productSection(title, items, key, revealReady) {
    return el(
      "section",
      { className: "product-section", key: key },
      el(
        "div",
        { className: "section-header" },
        el("h2", null, title),
        el("div", { className: "header-line" })
      ),
      el(
        "div",
        { className: "products-grid product-list" },
        items.map((item, idx) =>
          el(
            BorderGlow,
            { key: item.name, className: "glow-card-shell", radius: 16 },
            serviceCard(item, idx, revealReady)
          )
        )
      )
    );
  }

  function App() {
    const [revealReady, setRevealReady] = useState(false);
    const [activeCategory, setActiveCategory] = useState(null); // 'lashes' | 'nails'
    const categories = [
      {
        key: "lashes",
        title: "Lashes",
        image: "./eye.jpg",
        tagline: "Classic • Hybrid • Volume"
      },
      {
        key: "nails",
        title: "Nails",
        image: "./nail.jpg",
        tagline: "Extensions • Gel Polish • Art"
      }
    ];

    useEffect(() => {
      setRevealReady(false);
      if (!activeCategory) return;
      const id = window.requestAnimationFrame(() => setRevealReady(true));
      return () => window.cancelAnimationFrame(id);
    }, [activeCategory]);

    const renderCategoryCards = () =>
      el(
        "div",
        { className: "category-picker" },
        el("h3", { className: "picker-title" }, "Choose a service"),
        el("p", { className: "picker-sub" }, "Tap a category to see the looks."),
        el(
          "div",
          { className: "category-cards" },
          categories.map(cat => {
            const isActive = activeCategory === cat.key;
            const classNames = ["category-card", isActive ? "is-active" : ""].join(" ").trim();
            return el(
              BorderGlow,
              { key: cat.key, className: "glow-category", radius: 14 },
              el(
                "button",
                {
                  type: "button",
                  className: classNames,
                  "aria-pressed": isActive,
                  onClick: () => setActiveCategory(cat.key)
                },
                el(
                  "div",
                  { className: "category-media" },
                  el("img", { src: cat.image, alt: `${cat.title} preview`, className: "category-cover" })
                ),
                el(
                  "div",
                  { className: "category-content" },
                  el("span", { className: "category-pill" }, cat.title),
                  el("p", { className: "category-tagline" }, cat.tagline),
                  el("span", { className: "category-cta" }, isActive ? "Selected" : "View styles →")
                )
              )
            );
          })
        )
      );

    return el(
      React.Fragment,
      null,
      el(
        "main",
        { className: "react-shell" },
        el(
          "div",
          { className: "hero-section" },
          el("div", { className: "hero-orb hero-orb-left", "aria-hidden": "true" }),
          el("div", { className: "hero-orb hero-orb-right", "aria-hidden": "true" }),
          el(
            "div",
            { className: "brand-logo", "aria-label": "Glamour Lashes and Nail logo" },
            el(
              "div",
              { className: "brand-logo-mark" },
              el("img", { src: "./eye.jpg", alt: "Eye logo", className: "brand-logo-image brand-logo-eye" }),
              el("img", { src: "./nail.jpg", alt: "Nail logo", className: "brand-logo-image brand-logo-nail" })
            )
          ),
          el(
            "div",
            { className: "hero-content" },
            el("p", { className: "hero-kicker" }, "By appointment only"),
            el("h1", { className: "store-title" }, "Glamour Lashes and Nail"),
            el("p", { className: "tagline" }, "Luxury lashes and nail artistry crafted for your style.")
          )
        ),
        el(
          "div",
          { className: "container" },
          el(
            "div",
            { className: "product-sections-wrapper" },
            renderCategoryCards(),
            activeCategory === "lashes" && productSection("Lashes", lashServices, "lashes", revealReady),
            activeCategory === "nails" && productSection("Nails", nailServices, "nails", revealReady),
            !activeCategory &&
              el(
                "div",
                { className: "empty-prompt" },
                el("p", null, "Tap a category to see the looks.")
              )
          ),
          el(
            "div",
            { className: "info-section" },
            el(
              BorderGlow,
              { className: "glow-info", radius: 12 },
              el("div", { className: "info-card" }, el("i", { className: "fas fa-gem" }), el("h4", null, "Premium Products"), el("p", null, "Safe, high quality lash and nail essentials."))
            ),
            el(
              BorderGlow,
              { className: "glow-info", radius: 12 },
              el("div", { className: "info-card" }, el("i", { className: "fas fa-pump-soap" }), el("h4", null, "Hygiene First"), el("p", null, "Sanitized tools and fresh setup for every appointment."))
            ),
            el(
              BorderGlow,
              { className: "glow-info", radius: 12 },
              el("div", { className: "info-card" }, el("i", { className: "fas fa-wand-magic-sparkles" }), el("h4", null, "Custom Styling"), el("p", null, "Designs tailored to your eye shape and nail goals."))
            )
          ),
          el("div", { className: "contact" }, "For bookings and questions, contact us:"),
          el(
            "div",
            { className: "contact-vertical" },
            el("a", { className: "ig", href: "https://www.instagram.com/glamours_lashes_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", target: "_blank", rel: "noreferrer", "aria-label": "Instagram" }, el("i", { className: "fab fa-instagram" })),
            el("a", { className: "wa", href: "https://wa.me/918787845906", target: "_blank", rel: "noreferrer", "aria-label": "WhatsApp" }, el("i", { className: "fab fa-whatsapp" })),
            el("a", { className: "fb", href: "https://www.facebook.com/share/1bXghNvWDu/?mibextid=wwXIfr", target: "_blank", rel: "noreferrer", "aria-label": "Facebook" }, el("i", { className: "fab fa-facebook-f" }))
          ),
          el(
            "section",
            { className: "video-preview" },
            el(
              "div",
              { className: "video-copy" },
              el("span", { className: "eyebrow" }, "See the artistry"),
              el("h3", null, "Nails & Lashes in Motion"),
              el("p", null, "A quick look at recent sets, finishes, and lash styles.")
            ),
            el(
              BorderGlow,
              { className: "glow-video", radius: 18 },
              el(
                "div",
                { className: "video-frame" },
                el(
                  "video",
                  {
                    className: "promo-video",
                    controls: true,
                    playsInline: true,
                    preload: "metadata",
                    poster: "./eye.jpg"
                  },
                  el("source", { src: "./nails-lashes-preview.mp4", type: "video/mp4" }),
                  "Your browser does not support the video tag."
                )
              )
            )
          )
        )
      ),
      el(
        "button",
        { id: "cart-toggle-btn", className: "cart-toggle-btn", "aria-label": "Open booking panel", "aria-expanded": "false", type: "button" },
        el("i", { className: "fas fa-calendar-check" }),
        el("span", { id: "cart-toggle-count", className: "cart-toggle-count" }, "0")
      )
    );
  }

  const rootEl = document.getElementById("app");
  const root = ReactDOM.createRoot(rootEl);
  ReactDOM.flushSync(function () {
    root.render(el(App));
  });
})();

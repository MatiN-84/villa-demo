/* ==========================================================================
   منطق تعاملی وب‌سایت معرفی ویلا (جاوااسکریپت ساده بدون فریم‌ورک)
   ========================================================================== */

(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {
    brandName: "نام برند",
    brandTagline: "مشاوره تخصصی خرید و فروش ویلا",
    phoneNumber: "09120000000",
    whatsappNumber: "989120000000",
    hotelName: "هتل کیانا",
    serviceRegion: "شمال کشور",
    workingHours: "همه‌روزه"
  };

  var VILLAS = Array.isArray(window.VILLAS_DATA) ? window.VILLAS_DATA : [];

  /* ------------------------------------------------------------------------
     توابع کمکی تبدیل اعداد و قالب‌بندی متن فارسی
     ------------------------------------------------------------------------ */
  var PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  function toPersianDigits(input) {
    return String(input).replace(/\d/g, function (d) {
      return PERSIAN_DIGITS[Number(d)];
    });
  }

  function toEnglishDigits(input) {
    return String(input)
      .replace(/[۰-۹]/g, function (d) {
        return String("۰۱۲۳۴۵۶۷۸۹".indexOf(d));
      })
      .replace(/[٠-٩]/g, function (d) {
        return String("٠١٢٣٤٥٦٧٨٩".indexOf(d));
      });
  }

  function formatNumberFa(num) {
    if (typeof num !== "number" || isNaN(num)) return "";
    try {
      return num.toLocaleString("fa-IR");
    } catch (e) {
      return toPersianDigits(num);
    }
  }

  function formatPhoneDisplay(phone) {
    var clean = toEnglishDigits(phone).replace(/\D/g, "");
    if (clean.length === 11) {
      return toPersianDigits(
        clean.slice(0, 4) + "-" + clean.slice(4, 7) + "-" + clean.slice(7)
      );
    }
    return toPersianDigits(phone);
  }

  function buildWhatsappUrl(message) {
    var cleanWa = toEnglishDigits(CONFIG.whatsappNumber).replace(/\D/g, "");
    var base = "https://wa.me/" + cleanWa;
    if (message) {
      return base + "?text=" + encodeURIComponent(message);
    }
    return base;
  }

  function buildTelUrl() {
    var cleanPhone = toEnglishDigits(CONFIG.phoneNumber).replace(/[^\d+]/g, "");
    return "tel:" + cleanPhone;
  }

  /* مدیریت خطای بارگذاری تصویر و نمایش جایگزین خاکستری */
  function attachImageFallback(img) {
    if (!img) return;
    var box = img.closest(".media-box");
    if (!box) return;

    function markError() {
      box.classList.add("is-error");
    }

    function markLoaded() {
      box.classList.remove("is-error");
    }

    img.addEventListener("error", markError);
    img.addEventListener("load", function () {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markError();
      }
    });

    if (img.complete && img.getAttribute("src")) {
      if (img.naturalWidth === 0) {
        markError();
      } else {
        markLoaded();
      }
    }
  }

  /* آیکون‌های انشعابات */
  var UTILITY_ICONS = {
    "آب":
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    "برق":
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    "گاز":
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    "تلفن":
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  /* ------------------------------------------------------------------------
     اعمال تنظیمات config.js در سراسر صفحه
     ------------------------------------------------------------------------ */
  function applySiteConfig() {
    document.querySelectorAll("[data-brand-name]").forEach(function (el) {
      el.textContent = CONFIG.brandName;
    });

    document.querySelectorAll("[data-brand-tagline]").forEach(function (el) {
      el.textContent = CONFIG.brandTagline;
    });

    document.querySelectorAll("[data-hotel-name]").forEach(function (el) {
      el.textContent = CONFIG.hotelName;
    });

    document.querySelectorAll("[data-service-region]").forEach(function (el) {
      el.textContent = CONFIG.serviceRegion;
    });

    document.querySelectorAll("[data-working-hours]").forEach(function (el) {
      el.textContent = CONFIG.workingHours;
    });

    document.querySelectorAll("[data-phone-display]").forEach(function (el) {
      el.textContent = formatPhoneDisplay(CONFIG.phoneNumber);
    });

    var telUrl = buildTelUrl();
    document.querySelectorAll("[data-phone-link]").forEach(function (el) {
      el.setAttribute("href", telUrl);
    });

    var waGeneralUrl = buildWhatsappUrl(
      "سلام، درباره‌ی ویلاها و شرایط بازدید و اقامت در " +
        CONFIG.hotelName +
        " سوال داشتم."
    );
    document.querySelectorAll("[data-whatsapp-link]").forEach(function (el) {
      el.setAttribute("href", waGeneralUrl);
    });

    document
      .querySelectorAll("[data-whatsapp-inquiry-general]")
      .forEach(function (el) {
        el.setAttribute(
          "href",
          buildWhatsappUrl(
            "سلام، مایل هستم برای بازدید ویلاها، اقساط بدون بهره و اقامت رایگان در " +
              CONFIG.hotelName +
              " هماهنگ کنم."
          )
        );
      });

    // اعمال بررسی تصویر جایگزین روی تصاویر ثابت صفحه
    document.querySelectorAll("img").forEach(attachImageFallback);
  }

  /* ------------------------------------------------------------------------
     ساخت کارت ویلا (مشترک بین صفحه اصلی و ویلاهای مشابه)
     ------------------------------------------------------------------------ */
  function createVillaCardElement(villa) {
    var isSold = villa.status === "فروخته‌شده";
    var card = document.createElement("article");
    card.className = "villa-card" + (isSold ? " is-sold" : "");

    var detailUrl = "villa.html?code=" + encodeURIComponent(villa.code);
    var mainImgSrc =
      Array.isArray(villa.images) && villa.images.length > 0
        ? villa.images[0]
        : "";

    var tagsHtml = "";
    if (isSold) {
      tagsHtml += '<span class="feature-tag feature-tag-sold">فروخته شد</span>';
    }
    if (villa.gated) {
      tagsHtml += '<span class="feature-tag feature-tag-gated">نگهبان‌دار</span>';
    }
    if (villa.interestFreeInstallments) {
      tagsHtml +=
        '<span class="feature-tag feature-tag-installment">اقساط بدون بهره</span>';
    }

    card.innerHTML =
      '<a href="' +
      detailUrl +
      '" class="media-box villa-card-media" aria-label="مشاهده تصویر ' +
      villa.title +
      '">' +
      '<img src="' +
      mainImgSrc +
      '" alt="' +
      villa.title +
      '" loading="lazy" referrerpolicy="no-referrer" />' +
      '<div class="media-fallback" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z"/></svg>' +
      "<span>تصویر در دسترس نیست</span>" +
      "</div>" +
      (isSold ? '<span class="card-sold-overlay">فروخته شد</span>' : "") +
      "</a>" +
      '<div class="villa-card-body">' +
      '<div class="villa-card-location">' +
      "<span>" +
      villa.city +
      "</span>" +
      '<span aria-hidden="true">·</span>' +
      "<span>" +
      villa.complex +
      "</span>" +
      '<span aria-hidden="true">·</span>' +
      '<span class="tabular-nums">کد ' +
      toPersianDigits(villa.code) +
      "</span>" +
      "</div>" +
      '<h3 class="villa-card-title">' +
      '<a href="' +
      detailUrl +
      '">' +
      villa.title +
      "</a>" +
      "</h3>" +
      '<div class="villa-card-specs tabular-nums">' +
      "<span>" +
      formatNumberFa(villa.landArea) +
      " متر زمین</span>" +
      '<span class="spec-sep" aria-hidden="true">|</span>' +
      "<span>" +
      toPersianDigits(villa.rooms) +
      " خواب</span>" +
      '<span class="spec-sep" aria-hidden="true">|</span>' +
      "<span>" +
      villa.documentType +
      "</span>" +
      "</div>" +
      '<div class="villa-card-tags">' +
      tagsHtml +
      "</div>" +
      '<div class="villa-card-action">' +
      '<a href="' +
      detailUrl +
      '" class="btn btn-primary btn-block">مشاهده‌ی جزئیات</a>' +
      "</div>" +
      "</div>";

    var img = card.querySelector("img");
    attachImageFallback(img);

    return card;
  }

  /* ------------------------------------------------------------------------
     منطق صفحه اصلی (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    document.title = CONFIG.brandName + " | معرفی و استعلام ویلاهای شمال";

    var minAreaInput = document.getElementById("filter-min-area");
    var maxAreaInput = document.getElementById("filter-max-area");
    var roomsSelect = document.getElementById("filter-rooms");
    var docSelect = document.getElementById("filter-document");
    var utilityCheckboxes = Array.prototype.slice.call(
      document.querySelectorAll('input[name="utility"]')
    );
    var gatedCheckbox = document.getElementById("filter-gated");
    var installmentsCheckbox = document.getElementById("filter-installments");
    var clearBtn = document.getElementById("clear-filters-btn");
    var emptyClearBtn = document.getElementById("empty-clear-btn");

    var filterToggleBtn = document.getElementById("filter-toggle-btn");
    var filterPanel = document.getElementById("filter-panel");
    var activeFilterDot = document.getElementById("active-filter-count");

    var grid = document.getElementById("villas-grid");
    var emptyState = document.getElementById("empty-state");
    var resultsCountEl = document.getElementById("results-count");

    // باز و بسته کردن پنل فیلتر در گوشی
    if (filterToggleBtn && filterPanel) {
      filterToggleBtn.addEventListener("click", function () {
        var isOpen = filterPanel.classList.toggle("is-open");
        filterToggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    function parseNumericInput(value) {
      var cleaned = toEnglishDigits(value).replace(/[^\d]/g, "");
      if (!cleaned) return null;
      return Number(cleaned);
    }

    function getActiveFilters() {
      var minArea = parseNumericInput(minAreaInput.value);
      var maxArea = parseNumericInput(maxAreaInput.value);
      var rooms = roomsSelect.value ? Number(roomsSelect.value) : null;
      var documentType = docSelect.value;
      var utilities = utilityCheckboxes
        .filter(function (cb) {
          return cb.checked;
        })
        .map(function (cb) {
          return cb.value;
        });
      var gatedOnly = gatedCheckbox.checked;
      var installmentsOnly = installmentsCheckbox.checked;

      return {
        minArea: minArea,
        maxArea: maxArea,
        rooms: rooms,
        documentType: documentType,
        utilities: utilities,
        gatedOnly: gatedOnly,
        installmentsOnly: installmentsOnly
      };
    }

    function countActiveFilters(f) {
      var count = 0;
      if (f.minArea !== null) count++;
      if (f.maxArea !== null) count++;
      if (f.rooms !== null) count++;
      if (f.documentType) count++;
      if (f.utilities.length > 0) count += f.utilities.length;
      if (f.gatedOnly) count++;
      if (f.installmentsOnly) count++;
      return count;
    }

    function applyFilters() {
      var filters = getActiveFilters();
      var activeCount = countActiveFilters(filters);

      if (activeFilterDot) {
        if (activeCount > 0) {
          activeFilterDot.textContent = toPersianDigits(activeCount);
          activeFilterDot.hidden = false;
        } else {
          activeFilterDot.hidden = true;
        }
      }

      var matched = VILLAS.filter(function (villa) {
        if (filters.minArea !== null && villa.landArea < filters.minArea) {
          return false;
        }
        if (filters.maxArea !== null && villa.landArea > filters.maxArea) {
          return false;
        }
        if (filters.rooms !== null && villa.rooms !== filters.rooms) {
          return false;
        }
        if (
          filters.documentType &&
          villa.documentType !== filters.documentType
        ) {
          return false;
        }
        if (filters.utilities.length > 0) {
          var hasAllUtilities = filters.utilities.every(function (util) {
            return (
              Array.isArray(villa.utilities) &&
              villa.utilities.indexOf(util) !== -1
            );
          });
          if (!hasAllUtilities) return false;
        }
        if (filters.gatedOnly && !villa.gated) {
          return false;
        }
        if (filters.installmentsOnly && !villa.interestFreeInstallments) {
          return false;
        }
        return true;
      });

      renderResults(matched);
    }

    function renderResults(list) {
      grid.innerHTML = "";

      if (resultsCountEl) {
        resultsCountEl.textContent =
          "نمایش " +
          toPersianDigits(list.length) +
          " ویلا از " +
          toPersianDigits(VILLAS.length) +
          " مورد";
      }

      if (list.length === 0) {
        grid.hidden = true;
        emptyState.hidden = false;
        return;
      }

      grid.hidden = false;
      emptyState.hidden = true;

      var fragment = document.createDocumentFragment();
      list.forEach(function (villa) {
        fragment.appendChild(createVillaCardElement(villa));
      });
      grid.appendChild(fragment);
    }

    function clearAllFilters() {
      minAreaInput.value = "";
      maxAreaInput.value = "";
      roomsSelect.value = "";
      docSelect.value = "";
      utilityCheckboxes.forEach(function (cb) {
        cb.checked = false;
      });
      gatedCheckbox.checked = false;
      installmentsCheckbox.checked = false;
      applyFilters();
    }

    // رویدادهای به‌روزرسانی لحظه‌ای فیلترها
    [minAreaInput, maxAreaInput].forEach(function (input) {
      input.addEventListener("input", applyFilters);
    });
    [roomsSelect, docSelect, gatedCheckbox, installmentsCheckbox].forEach(
      function (el) {
        el.addEventListener("change", applyFilters);
      }
    );
    utilityCheckboxes.forEach(function (cb) {
      cb.addEventListener("change", applyFilters);
    });

    if (clearBtn) clearBtn.addEventListener("click", clearAllFilters);
    if (emptyClearBtn) emptyClearBtn.addEventListener("click", clearAllFilters);

    // اجرای اولیه
    applyFilters();
  }

  /* ------------------------------------------------------------------------
     منطق صفحه جزئیات ویلا (villa.html)
     ------------------------------------------------------------------------ */
  function initDetailPage() {
    var params = new URLSearchParams(window.location.search);
    var rawCode = params.get("code") || "";
    var normalizedParam = toEnglishDigits(rawCode).trim().toUpperCase();

    var villa = VILLAS.find(function (item) {
      return toEnglishDigits(item.code).trim().toUpperCase() === normalizedParam;
    });

    var notFoundEl = document.getElementById("villa-not-found");
    var contentEl = document.getElementById("villa-content");
    var stickyBarEl = document.getElementById("mobile-sticky-bar");

    if (!villa) {
      document.title = "ویلا پیدا نشد | " + CONFIG.brandName;
      notFoundEl.hidden = false;
      contentEl.hidden = true;
      if (stickyBarEl) stickyBarEl.hidden = true;
      document.body.classList.remove("has-mobile-sticky-bar");
      return;
    }

    notFoundEl.hidden = true;
    contentEl.hidden = false;
    if (stickyBarEl) stickyBarEl.hidden = false;

    document.title =
      villa.title + " (" + toPersianDigits(villa.code) + ") | " + CONFIG.brandName;

    // اطلاعات بالای صفحه
    document.getElementById("detail-code").textContent =
      "کد آگهی: " + toPersianDigits(villa.code);
    document.getElementById("detail-location").textContent =
      villa.city + "، " + villa.complex;
    document.getElementById("detail-title").textContent = villa.title;

    var soldTag = document.getElementById("detail-sold-tag");
    if (soldTag) {
      soldTag.hidden = villa.status !== "فروخته‌شده";
    }

    // شبکه مشخصات ملک
    var specsGrid = document.getElementById("specs-grid");
    var specRows = [
      {
        label: "متراژ زمین",
        value: formatNumberFa(villa.landArea) + " متر مربع"
      },
      {
        label: "متراژ بنا",
        value: formatNumberFa(villa.buildingArea) + " متر مربع"
      },
      {
        label: "تعداد اتاق",
        value: toPersianDigits(villa.rooms) + " خواب"
      },
      {
        label: "نوع سند",
        value: villa.documentType
      },
      {
        label: "وضعیت نگهبان",
        value: villa.gated ? "شهرک نگهبان‌دار" : "بدون نگهبان شهرکی"
      },
      {
        label: "شرایط پرداخت",
        value: villa.interestFreeInstallments ? "اقساط بدون بهره" : "نقدی (استعلامی)"
      }
    ];

    specsGrid.innerHTML = specRows
      .map(function (row) {
        return (
          '<div class="spec-item">' +
          '<span class="spec-label">' +
          row.label +
          "</span>" +
          '<span class="spec-value tabular-nums">' +
          row.value +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    // انشعابات با آیکون
    var utilitiesGrid = document.getElementById("utilities-grid");
    var allUtilities = ["آب", "برق", "گاز", "تلفن"];
    var villaUtils = Array.isArray(villa.utilities) ? villa.utilities : [];

    utilitiesGrid.innerHTML = allUtilities
      .map(function (utilName) {
        var hasUtil = villaUtils.indexOf(utilName) !== -1;
        return (
          '<div class="utility-item ' +
          (hasUtil ? "is-available" : "is-unavailable") +
          '">' +
          (UTILITY_ICONS[utilName] || "") +
          "<span>" +
          utilName +
          "</span>" +
          '<span class="utility-status-text">' +
          (hasUtil ? "متصل" : "ندارد") +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    // توضیحات
    document.getElementById("detail-description").textContent =
      villa.description;

    // باکس اقساط بدون بهره و هتل کیانا
    var installmentBox = document.getElementById("detail-installments-box");
    if (installmentBox) {
      installmentBox.hidden = !villa.interestFreeInstallments;
    }

    // لینک‌های استعلام قیمت واتساپ و تماس تلفنی
    var waMessage =
      "سلام، درباره‌ی ویلای کد " +
      villa.code +
      " (" +
      villa.title +
      ") می‌خواهم استعلام قیمت بگیرم.";
    var waUrl = buildWhatsappUrl(waMessage);
    var telUrl = buildTelUrl();

    ["desktop-whatsapp-btn", "mobile-whatsapp-btn"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.setAttribute("href", waUrl);
    });

    ["desktop-phone-btn", "mobile-phone-btn"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.setAttribute("href", telUrl);
    });

    // راه‌اندازی گالری و لایت‌باکس
    initGalleryAndLightbox(villa);

    // ویلاهای مشابه
    renderSimilarVillas(villa);
  }

  /* ------------------------------------------------------------------------
     گالری تصاویر و لایت‌باکس تمام‌صفحه
     ------------------------------------------------------------------------ */
  function initGalleryAndLightbox(villa) {
    var images =
      Array.isArray(villa.images) && villa.images.length > 0
        ? villa.images
        : [""];
    var currentIndex = 0;

    var mainImg = document.getElementById("gallery-main-img");
    var mainBtn = document.getElementById("gallery-main-btn");
    var thumbsContainer = document.getElementById("gallery-thumbs");

    var lightboxModal = document.getElementById("lightbox-modal");
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCounter = document.getElementById("lightbox-counter");
    var lightboxClose = document.getElementById("lightbox-close");
    var lightboxPrev = document.getElementById("lightbox-prev");
    var lightboxNext = document.getElementById("lightbox-next");

    function updateMainImage(index, animate) {
      currentIndex = (index + images.length) % images.length;
      var src = images[currentIndex];
      var altText =
        villa.title + " - تصویر " + toPersianDigits(currentIndex + 1);

      if (animate) {
        mainImg.classList.add("is-swapping");
        setTimeout(function () {
          mainImg.src = src;
          mainImg.alt = altText;
          attachImageFallback(mainImg);
          mainImg.classList.remove("is-swapping");
        }, 110);
      } else {
        mainImg.src = src;
        mainImg.alt = altText;
        attachImageFallback(mainImg);
      }

      var thumbButtons = thumbsContainer.querySelectorAll(".thumb-btn");
      thumbButtons.forEach(function (btn, idx) {
        var isActive = idx === currentIndex;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-current", isActive ? "true" : "false");
      });
    }

    // ساخت بندانگشتی‌ها
    thumbsContainer.innerHTML = "";
    images.forEach(function (src, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "نمایش تصویر " + toPersianDigits(idx + 1));

      btn.innerHTML =
        '<div class="media-box">' +
        '<img src="' +
        src +
        '" alt="' +
        villa.title +
        " - نمای " +
        toPersianDigits(idx + 1) +
        '" loading="lazy" referrerpolicy="no-referrer" />' +
        '<div class="media-fallback" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M21 15l-5-5L5 19"/></svg>' +
        "</div>" +
        "</div>";

      var thumbImg = btn.querySelector("img");
      attachImageFallback(thumbImg);

      btn.addEventListener("click", function () {
        if (idx !== currentIndex) {
          updateMainImage(idx, true);
        }
      });

      thumbsContainer.appendChild(btn);
    });

    updateMainImage(0, false);

    // توابع لایت‌باکس
    function renderLightboxImage() {
      var src = images[currentIndex];
      lightboxImg.src = src;
      lightboxImg.alt =
        villa.title + " - تصویر " + toPersianDigits(currentIndex + 1);
      attachImageFallback(lightboxImg);
      lightboxCounter.textContent =
        toPersianDigits(currentIndex + 1) +
        " از " +
        toPersianDigits(images.length);
    }

    function openLightbox() {
      renderLightboxImage();
      lightboxModal.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightboxModal.hidden = true;
      document.body.style.overflow = "";
      mainBtn.focus();
    }

    function showPrevLightbox() {
      updateMainImage(currentIndex - 1, false);
      renderLightboxImage();
    }

    function showNextLightbox() {
      updateMainImage(currentIndex + 1, false);
      renderLightboxImage();
    }

    mainBtn.addEventListener("click", openLightbox);
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", showPrevLightbox);
    lightboxNext.addEventListener("click", showNextLightbox);

    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal || e.target.classList.contains("lightbox-stage")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (lightboxModal.hidden) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        // در چیدمان راست‌به‌چپ فلش چپ به سمت تصویر بعدی (چپ) می‌رود
        showNextLightbox();
      } else if (e.key === "ArrowRight") {
        showPrevLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     ویلاهای مشابه در پایین صفحه جزئیات
     ------------------------------------------------------------------------ */
  function renderSimilarVillas(currentVilla) {
    var section = document.getElementById("similar-villas-section");
    var grid = document.getElementById("similar-villas-grid");
    if (!section || !grid) return;

    var candidates = VILLAS.filter(function (v) {
      return v.code !== currentVilla.code && v.status === "فعال";
    });

    // اولویت‌بندی بر اساس شباهت تعداد اتاق، نگهبانی و متراژ
    candidates.sort(function (a, b) {
      var scoreA = 0;
      var scoreB = 0;
      if (a.rooms === currentVilla.rooms) scoreA += 3;
      if (b.rooms === currentVilla.rooms) scoreB += 3;
      if (a.gated === currentVilla.gated) scoreA += 2;
      if (b.gated === currentVilla.gated) scoreB += 2;
      if (a.documentType === currentVilla.documentType) scoreA += 1;
      if (b.documentType === currentVilla.documentType) scoreB += 1;

      if (scoreB !== scoreA) return scoreB - scoreA;
      return (
        Math.abs(a.landArea - currentVilla.landArea) -
        Math.abs(b.landArea - currentVilla.landArea)
      );
    });

    var similar = candidates.slice(0, 3);
    if (similar.length === 0) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    grid.innerHTML = "";
    var fragment = document.createDocumentFragment();
    similar.forEach(function (v) {
      fragment.appendChild(createVillaCardElement(v));
    });
    grid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     شروع اجرای برنامه
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    applySiteConfig();
    var page = document.body.getAttribute("data-page");
    if (page === "home") {
      initHomePage();
    } else if (page === "detail") {
      initDetailPage();
    }
  });
})();

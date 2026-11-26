/* ==========================================================================
 * Carl Jerome Abalos — Portfolio Client Script
 * Zero-backend static interactivity:
 *   1. Centralized asset & placeholder configuration (PORTFOLIO_CONFIG)
 *   2. Desktop & mobile navigation + IntersectionObserver active state
 *   3. Full-color-preserving certificate & media preview modal
 *   4. Resume download status + email copy + placeholder link & form handlers
 * ========================================================================== */

/**
 * Replace empty string values ("") below with your real asset paths or URLs.
 * All images added to certificates, screenshots, and labs automatically render
 * in their original full colors (no grayscale or monochrome filters applied).
 */
const PORTFOLIO_CONFIG = {
  resume: {
    filePath: "assets/resume/MyResume.pdf",
    isPlaceholder: false,
  },
  certificates: {
    "cert-01": {
      title: "System Administration and IT Infrastructure Services",
      issuer: "Google / Coursera",
      completion: "October 9, 2026",
      thumbnailUrl: "assets/certificates/google-sysadmin-it-infra.jpg",
      verifyUrl: "https://coursera.org/verify/3YDGNJML93ER",
    },
    "cert-02": {
      title: "Operating Systems and You: Becoming a Power User",
      issuer: "Google / Coursera",
      completion: "October 4, 2026",
      thumbnailUrl: "assets/certificates/google-operating-systems-power-user.jpg",
      verifyUrl: "https://coursera.org/verify/S5MRBFEQ6ZAT",
    },
    "cert-03": {
      title: "The Bits and Bytes of Computer Networking",
      issuer: "Google / Coursera",
      completion: "September 18, 2026",
      thumbnailUrl: "assets/certificates/google-bits-and-bytes-networking.jpg",
      verifyUrl: "https://coursera.org/verify/D6NKTUU1OLMH",
    },
    "cert-04": {
      title: "Technical Support Fundamentals",
      issuer: "Google / Coursera",
      completion: "September 11, 2026",
      thumbnailUrl: "assets/certificates/google-technical-support-fundamentals.jpg",
      verifyUrl: "https://coursera.org/verify/VVQKNQSOSDLW",
    },
    "cert-05": {
      title: "Legacy Responsive Web Design V8",
      issuer: "freeCodeCamp",
      completion: "July 1, 2025",
      thumbnailUrl: "assets/certificates/freecodecamp-responsive-web-design.jpg",
      verifyUrl: "https://freecodecamp.org/certification/carljerome/responsive-web-design",
    },
    "cert-06": {
      title: "Networking Devices and Initial Configuration",
      issuer: "Cisco",
      completion: "December 10, 2023",
      thumbnailUrl: "assets/certificates/cisco-networking-devices-initial-config.png",
      verifyUrl: "https://www.credly.com/badges/b4ce092b-0378-4ab7-b16a-c89646adfecd/linked_in_profile",
    },
    "cert-07": {
      title: "Networking Basics",
      issuer: "Cisco",
      completion: "December 13, 2023",
      thumbnailUrl: "assets/certificates/cisco-networking-basics.png",
      verifyUrl: "https://www.credly.com/badges/315d5fc5-fcba-4c85-b4b9-0061bdd86c1c/linked_in_profile",
    },
    "cert-08": {
      title: "Computer Hardware Basics",
      issuer: "Cisco",
      completion: "December 7, 2023",
      thumbnailUrl: "assets/certificates/cisco-computer-hardware-basics.png",
      verifyUrl: "https://www.credly.com/badges/f3a56e0b-9442-4fb0-a672-97585bb303b9/linked_in_profile",
    },
    "cert-09": {
      title: "Microsoft Office Specialist: Word Associate (Office 2019)",
      issuer: "Microsoft",
      completion: "February 14, 2025",
      thumbnailUrl: "assets/certificates/mos-word-associate-2019.png",
      verifyUrl: "https://www.credly.com/badges/4b5ee46f-b1e0-4ce3-85e4-dc6da903ad64/linked_in_profile",
    },
    "cert-10": {
      title: "Microsoft Office Specialist: Excel Associate (Office 2019)",
      issuer: "Microsoft",
      completion: "December 20, 2023",
      thumbnailUrl: "assets/certificates/mos-excel-associate-2019.png",
      verifyUrl: "https://www.credly.com/badges/8029c9ea-db56-4737-ad56-102d038d9e9b/linked_in_profile",
    },
  },
  josync: {
    demoUrl: "", // Set a real URL to display the "Watch Demo" button
    screenshots: [
      {
        imageUrl: "assets/screenshots/josync-home-dashboard.jpg",
        caption: "Home Dashboard",
      },
      {
        imageUrl: "assets/screenshots/josync-inventory-categories.jpg",
        caption: "Inventory",
      },
      {
        imageUrl: "assets/screenshots/josync-shopping-list.jpg",
        caption: "Shopping List",
      },
      {
        imageUrl: "assets/screenshots/josync-store-checklist.jpg",
        caption: "Store Checklist",
      },
      {
        imageUrl: "assets/screenshots/josync-ledger.jpg",
        caption: "Ledger",
      },
      {
        imageUrl: "assets/screenshots/josync-borrower-details.jpg",
        caption: "Borrower Details",
      },
      {
        imageUrl: "assets/screenshots/josync-transaction-history.jpg",
        caption: "Transaction History",
      },
      {
        imageUrl: "assets/screenshots/josync-data-protection-recovery.jpg",
        caption: "Data Protection & Recovery",
        description:
          "Protects store records through offline backup and restoration, database integrity checks, and relational data safeguards.",
      },
    ],
  },
  // Add real lab objects here when ready. When non-empty, #labs-grid replaces #labs-coming-soon.
  // Each lab supports: { title, description, tools, imageUrl (optional), linkUrl (optional) }
  labs: [],
};

document.addEventListener("DOMContentLoaded", () => {
  initToast();
  initMobileMenu();
  initActiveSectionNav();
  hydrateConfiguredMedia();
  initCertificateModal();
  initResumeDownload();
  initCopyEmail();
  initPlaceholderLinks();
});

/* --------------------------------------------------------------------------
 * 1. Terminal Toast Notification
 * -------------------------------------------------------------------------- */
let toastTimeoutId = null;

function initToast() {
  const closeBtn = document.getElementById("toast-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", hideToast);
  }
}

function showToast(title, message) {
  const toast = document.getElementById("terminal-toast");
  const titleEl = document.getElementById("toast-title");
  const messageEl = document.getElementById("toast-message");
  if (!toast || !titleEl || !messageEl) return;

  titleEl.textContent = title;
  messageEl.textContent = message;
  toast.classList.add("is-visible");

  if (toastTimeoutId) clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(hideToast, 4500);
}

function hideToast() {
  const toast = document.getElementById("terminal-toast");
  if (toast) toast.classList.remove("is-visible");
}

/* --------------------------------------------------------------------------
 * 2. Mobile Navigation Drawer
 * -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  const icon = document.getElementById("mobile-menu-icon");
  if (!toggleBtn || !drawer || !icon) return;

  const setOpen = (open) => {
    drawer.classList.toggle("hidden", !open);
    toggleBtn.setAttribute("aria-expanded", String(open));
    icon.textContent = open ? "close" : "menu";
  };

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = !drawer.classList.contains("hidden");
    setOpen(!isCurrentlyOpen);
  });

  drawer.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.classList.contains("hidden")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && !drawer.classList.contains("hidden")) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
 * 3. Active Section Navigation Tracking
 * -------------------------------------------------------------------------- */
function initActiveSectionNav() {
  const sectionIds = ["intro", "certifications", "josync", "networking-labs", "resume-contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const desktopLinks = document.querySelectorAll("nav a[data-nav-link]");
  const mobileLinks = document.querySelectorAll("a[data-mobile-nav-link]");

  const setActive = (activeId) => {
    desktopLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-nav-link") === activeId;
      link.classList.toggle("nav-link-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    mobileLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-mobile-nav-link") === activeId;
      link.classList.toggle("mobile-nav-link-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateFromScroll = () => {
    const scrollPos = window.scrollY + 140;
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (nearBottom) {
      setActive("resume-contact");
      return;
    }

    let currentId = sectionIds[0];
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }
    setActive(currentId);
  };

  window.addEventListener("scroll", updateFromScroll, { passive: true });
  updateFromScroll();
}

/* --------------------------------------------------------------------------
 * 4. Hydrate Real Images (Original Colors Preserved)
 * -------------------------------------------------------------------------- */
function hydrateConfiguredMedia() {
  // Certificates thumbnails, metadata, and preview button state
  Object.entries(PORTFOLIO_CONFIG.certificates).forEach(([id, cert]) => {
    const thumb = document.querySelector(`[data-cert-thumb="${id}"]`);
    const titleEl = document.querySelector(`[data-cert-title="${id}"]`);
    const issuerEl = document.querySelector(`[data-cert-issuer="${id}"]`);
    const dateEl = document.querySelector(`[data-cert-date="${id}"]`);
    const btn = document.querySelector(`[data-open-cert="${id}"]`);

    if (titleEl && cert.title) titleEl.textContent = cert.title;
    if (issuerEl && cert.issuer) issuerEl.textContent = cert.issuer;
    if (dateEl && cert.completion) dateEl.textContent = cert.completion;

    if (!cert.fileUrl) {
      if (btn) {
        btn.disabled = true;
        btn.setAttribute("aria-disabled", "true");
      }
      return;
    }

    if (btn) {
      btn.disabled = false;
      btn.removeAttribute("aria-disabled");
    }

    const isPdf = cert.fileUrl.toLowerCase().endsWith(".pdf");
    if (thumb && !isPdf) {
      thumb.classList.remove("p-space-sm");
      thumb.classList.add("p-0", "bg-[#0a0a0a]");
      thumb.innerHTML = `<img src="${cert.fileUrl}" alt="${cert.title}" class="media-original-color w-full h-full object-contain" loading="lazy" />`;
    }
  });

  // JoSync optional demo link
  const demoLink = document.getElementById("josync-demo-link");
  if (demoLink && PORTFOLIO_CONFIG.josync && PORTFOLIO_CONFIG.josync.demoUrl) {
    demoLink.href = PORTFOLIO_CONFIG.josync.demoUrl;
    demoLink.classList.remove("hidden");
    demoLink.classList.add("inline-flex");
  }

  // Networking lab cards (renders #labs-grid and hides #labs-coming-soon once labs are added)
  const labsGrid = document.getElementById("labs-grid");
  const labsComingSoon = document.getElementById("labs-coming-soon");
  const configuredLabs = Array.isArray(PORTFOLIO_CONFIG.labs)
    ? PORTFOLIO_CONFIG.labs.filter((lab) => lab && lab.title)
    : [];

  if (labsGrid && configuredLabs.length > 0) {
    labsGrid.innerHTML = configuredLabs
      .map(
        (lab) => `
          <article class="bg-surface-container-lowest border border-outline-variant/40 p-space-md flex flex-col justify-between gap-space-md">
            <div class="flex flex-col gap-space-md">
              ${
                lab.imageUrl
                  ? `<div class="media-original-color w-full h-48 flex items-center justify-center overflow-hidden">
                      <img src="${lab.imageUrl}" alt="${lab.title}" class="media-original-color w-full h-full object-contain" loading="lazy" />
                    </div>`
                  : ""
              }
              <div class="flex flex-col gap-1">
                <h3 class="font-headline-sm text-headline-sm text-primary">${lab.title}</h3>
                ${
                  lab.description
                    ? `<p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">${lab.description}</p>`
                    : ""
                }
                ${
                  lab.tools
                    ? `<p class="font-body-sm text-body-sm text-outline pt-1">${lab.tools}</p>`
                    : ""
                }
              </div>
            </div>
            ${
              lab.linkUrl
                ? `<a
                    href="${lab.linkUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full py-space-xs px-space-sm bg-surface-container border border-outline-variant/60 hover:border-primary hover:text-primary text-secondary font-body-sm text-body-sm font-medium flex items-center justify-center transition-colors"
                  >
                    View Lab
                  </a>`
                : ""
            }
          </article>
        `
      )
      .join("");
    labsGrid.classList.remove("hidden");
    if (labsComingSoon) labsComingSoon.classList.add("hidden");
  }
}

/* --------------------------------------------------------------------------
 * 5. Integrated Resume PDF & Screenshot Preview Modal
 * -------------------------------------------------------------------------- */
function initCertificateModal() {
  const modal = document.getElementById("certificate-modal");
  const dialogBox = document.getElementById("modal-dialog-box");
  const closeBtn = document.getElementById("modal-close-btn");
  const titleEl = document.getElementById("modal-cert-title");
  const metaEl = document.getElementById("modal-cert-meta");
  const viewportEl = document.getElementById("modal-cert-viewport");
  const openFileLink = document.getElementById("modal-open-file");
  const openFileLabel = document.getElementById("modal-open-label");

  if (!modal) return;
  let lastTrigger = null;
  let savedScrollY = 0;

  const lockPageScroll = () => {
    savedScrollY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };

  const unlockPageScroll = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.scrollTo({ top: savedScrollY, behavior: "instant" });
  };

  const showModalWithContent = (
    { title, metaHtml, fileUrl, downloadName },
    triggerEl
  ) => {
    if (!fileUrl) return;

    lastTrigger = triggerEl || null;
    titleEl.textContent = title || "Preview";

    if (metaHtml) {
      metaEl.innerHTML = metaHtml;
      metaEl.classList.remove("hidden");
    } else {
      metaEl.innerHTML = "";
      metaEl.classList.add("hidden");
    }

    const isPdf = fileUrl.toLowerCase().endsWith(".pdf");

    if (dialogBox) {
      dialogBox.classList.toggle("max-w-5xl", isPdf);
      dialogBox.classList.toggle("max-w-3xl", !isPdf);
    }

    if (isPdf) {
      const pdfViewerUrl = `${fileUrl}#view=FitH&toolbar=1&navpanes=0`;
      const canEmbedPdf =
        typeof navigator.pdfViewerEnabled === "boolean"
          ? navigator.pdfViewerEnabled
          : !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      viewportEl.className =
        "media-original-color w-full bg-[#1a1a1a] flex flex-col items-center justify-center overflow-hidden";

      if (canEmbedPdf) {
        viewportEl.innerHTML = `
          <iframe
            src="${pdfViewerUrl}"
            title="${title}"
            class="media-original-color w-full h-[78vh] sm:h-[82vh] border-0 bg-[#1a1a1a]"
          ></iframe>
        `;
      } else {
        viewportEl.innerHTML = `
          <div class="p-space-xl flex flex-col items-center justify-center text-center gap-space-md max-w-md mx-auto">
            <p class="font-body-md text-body-md text-on-surface">
              Your mobile browser does not support inline PDF embedding. Use the buttons below to download or view the resume PDF.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-space-sm">
              <a
                href="${fileUrl}"
                download="${downloadName || "Carl_Jerome_Abalos_Resume.pdf"}"
                class="px-space-lg py-space-sm bg-primary text-surface font-label-md text-label-md uppercase tracking-wider font-semibold border border-primary hover:bg-surface hover:text-primary transition-colors inline-flex items-center gap-space-xs"
              >
                <span class="material-symbols-outlined text-[18px]">download</span>
                <span>Download Resume</span>
              </a>
              <a
                href="${fileUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="px-space-lg py-space-sm bg-surface text-primary font-label-md text-label-md uppercase tracking-wider font-semibold border border-outline-variant/60 hover:border-primary transition-colors inline-flex items-center gap-space-xs"
              >
                <span class="material-symbols-outlined text-[18px]">open_in_new</span>
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          </div>
        `;
      }

      if (openFileLink) {
        openFileLink.classList.add("hidden");
        openFileLink.classList.remove("inline-flex");
      }
    } else {
      viewportEl.className =
        "media-original-color w-full p-space-sm sm:p-space-md bg-black flex flex-col items-center justify-center overflow-auto";
      viewportEl.innerHTML = `
        <img
          src="${fileUrl}"
          alt="${title}"
          class="media-original-color max-h-[78vh] w-auto max-w-full object-contain"
        />
      `;

      if (openFileLabel) openFileLabel.textContent = "Open Image";
      if (openFileLink) {
        openFileLink.href = fileUrl;
        openFileLink.classList.remove("hidden");
        openFileLink.classList.add("inline-flex");
      }
    }

    modal.classList.add("is-open");
    lockPageScroll();
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    viewportEl.innerHTML = "";
    unlockPageScroll();
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    }
  };

  // Hero "View Resume" button -> opens integrated PDF viewer modal
  const viewResumeBtn = document.getElementById("view-resume-btn");
  if (viewResumeBtn) {
    viewResumeBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const resumePath =
        (PORTFOLIO_CONFIG.resume && PORTFOLIO_CONFIG.resume.filePath) ||
        viewResumeBtn.getAttribute("data-resume-src") ||
        "assets/resume/MyResume.pdf";
      showModalWithContent(
        {
          title: "Carl Jerome Abalos — Resume",
          metaHtml: "",
          fileUrl: resumePath,
          downloadName: "Carl_Jerome_Abalos_Resume.pdf",
        },
        viewResumeBtn
      );
    });
  }

  document.querySelectorAll("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      const certId = btn.getAttribute("data-open-cert");
      const cert = PORTFOLIO_CONFIG.certificates[certId];
      const fileUrl = cert && (cert.fileUrl || cert.thumbnailUrl);
      if (!cert || !fileUrl) return;
      showModalWithContent(
        {
          title: cert.title,
          metaHtml: `${cert.issuer} · ${cert.completion}`,
          fileUrl,
        },
        btn
      );
    });
  });

  // Enlargeable screenshot previews (JoSync gallery)
  document.querySelectorAll("[data-preview-image]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const imageUrl = btn.getAttribute("data-preview-image");
      const title = btn.getAttribute("data-preview-title") || "Screenshot Preview";
      const description = btn.getAttribute("data-preview-description") || "";
      if (!imageUrl) return;

      showModalWithContent(
        {
          title,
          metaHtml: description,
          fileUrl: imageUrl,
        },
        btn
      );
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
 * 6. Resume Download Handler
 * -------------------------------------------------------------------------- */
function initResumeDownload() {
  const btn = document.getElementById("resume-download-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (PORTFOLIO_CONFIG.resume.isPlaceholder) {
      showToast(
        "RESUME_DOWNLOAD [PLACEHOLDER]",
        "Downloading placeholder PDF. Replace assets/resume/Carl_Jerome_Abalos_Resume_Placeholder.pdf with your final resume."
      );
    } else {
      showToast("RESUME_DOWNLOAD", "Starting PDF resume download.");
    }
  });
}

/* --------------------------------------------------------------------------
 * 7. Copy Email to Clipboard
 * -------------------------------------------------------------------------- */
function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const emailEl = document.getElementById("email-text");
  if (!btn || !emailEl) return;

  btn.addEventListener("click", async () => {
    const emailValue = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(emailValue);
      showToast("CLIPBOARD_COPY", `Copied "${emailValue}" to clipboard.`);
    } catch {
      showToast("CLIPBOARD_NOTICE", `Email value: ${emailValue}`);
    }
  });
}

/* --------------------------------------------------------------------------
 * 8. Placeholder Link Feedback
 * -------------------------------------------------------------------------- */
function initPlaceholderLinks() {
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const label = link.getAttribute("data-placeholder-link");
      event.preventDefault();
      showToast(
        "PLACEHOLDER_LINK",
        `${label} is not set yet. Update its href in index.html and remove data-placeholder-link when ready.`
      );
    });
  });
}

/* --------------------------------------------------------------------------
 * 9. Static Contact Form Handler (No Backend)
 * -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    feedback.classList.remove("hidden");

    if (!name || !email || !message) {
      feedback.classList.remove("border-primary");
      feedback.classList.add("border-outline-variant/60");
      feedback.textContent =
        "> ERROR: Please complete all required fields (Name, Email Address, and Message Payload).";
      return;
    }

    feedback.classList.remove("border-outline-variant/60");
    feedback.classList.add("border-primary");
    feedback.textContent = `> STATIC_PREVIEW_ONLY: Message draft validated for ${name} (${email}). No backend is connected—update the contact email or connect a static form service (e.g., Formspree) when publishing.`;
    form.reset();
    showToast("MESSAGE_DRAFT_CAPTURED", "Static placeholder form validated (no backend connected).");
  });
}

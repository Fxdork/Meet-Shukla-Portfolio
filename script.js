document.addEventListener("DOMContentLoaded", () => {
  // 1. Footer year
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Scrollspy & Back-to-top button
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const backToTopBtn = document.getElementById("backToTopBtn");

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 500;
    }

    let currentId = "#top";
    observedSections.forEach((sec) => {
      if (sec.id !== "top" && scrollY >= sec.offsetTop - 140) {
        currentId = `#${sec.id}`;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active-link", link.getAttribute("href") === currentId);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Interactive Competency & Skill Explorer (51 Resume Skills)
  const competencyData = [
    {
      group: "Practice Areas",
      category: "practice",
      appliedIn: "High Court & District Courts of Gujarat, Empanelments & PhD Research",
      need: "Litigation, Legal Notices or Indian Law Advisory",
      items: [
        "Constitutional Law",
        "Environmental Law",
        "Land & Property Law",
        "Criminal Law",
        "Corporate Law",
        "Banking & Finance Law",
        "Contract Law",
        "Insolvency & Bankruptcy Law"
      ]
    },
    {
      group: "Panel Advocate Services",
      category: "panel",
      appliedIn: "Geo Dynamics Limited (Vadodara), Concept Culture (Ahmedabad) & Banking Chambers",
      need: "IBC, Debt Recovery or Property Due Diligence",
      items: [
        "Title Search & Title Report Preparation",
        "Search Report (Revenue Records, Sub-Registrar, Court)",
        "Mortgage Documentation (Equitable & Registered Mortgage)",
        "Loan Documentation & Vetting",
        "Property Due Diligence",
        "Encumbrance Certificate Verification",
        "Chain of Title Examination",
        "Legal Opinion on Property",
        "NOC Vetting"
      ]
    },
    {
      group: "Legal Drafting & Documentation",
      category: "drafting",
      appliedIn: "District/High Court Matters, Concept Culture & Geo Dynamics Limited",
      need: "India Remote Hiring & Contractor Agreements",
      items: [
        "Petitions",
        "Plaints",
        "Written Statements",
        "Legal Notices",
        "Contracts",
        "MoUs",
        "NDAs",
        "Sale Deeds",
        "Power of Attorney",
        "Affidavits",
        "Indemnity Bonds"
      ]
    },
    {
      group: "Litigation & Advisory",
      category: "drafting",
      appliedIn: "Chambers of Adv. S. H. Trivedi & Corporate Empanelments (SARFAESI / DRT)",
      need: "Litigation, Legal Notices or Indian Law Advisory",
      items: [
        "Courtroom Representation",
        "Legal Research & Briefing",
        "Client Advisory",
        "Corporate Compliance",
        "Regulatory Due Diligence"
      ]
    },
    {
      group: "Business & Finance",
      category: "finance",
      appliedIn: "MBA in Finance (SGVU), Concept Culture & Lending Due Diligence",
      need: "IBC, Debt Recovery or Property Due Diligence",
      items: [
        "Financial Analysis",
        "Investment Strategy",
        "Corporate Finance",
        "Revenue Management",
        "Business Development"
      ]
    },
    {
      group: "Leadership & Governance",
      category: "finance",
      appliedIn: "Founder & Director at SPAF NGO, UPG Geneva & Global Fellowships",
      need: "ESG, Sustainability or CSR Compliance (India)",
      items: [
        "NGO Governance",
        "Stakeholder Engagement",
        "Project Management",
        "Strategic Planning",
        "CSR Partnerships"
      ]
    },
    {
      group: "Technical & Languages",
      category: "finance",
      appliedIn: "200+ Sample Market Research Study & Multilingual Client Delivery",
      need: "Remote Contract Review / Legal Ops Support",
      items: [
        "Data Analysis",
        "Market Research",
        "Digital Marketing",
        "MS Office Suite",
        "CRM Systems",
        "English (Fluent)",
        "Hindi (Fluent)",
        "Gujarati (Native)"
      ]
    }
  ];

  const skillDetailsMap = {
    "Title Search & Title Report Preparation": "End-to-end verification of revenue records, Sub-Registrar entries, and court records to issue actionable title reports for lenders and buyers.",
    "Search Report (Revenue Records, Sub-Registrar, Court)": "Multi-registry search covering 7/12 extracts, property cards, index-II records, and pending litigation checks across Gujarat.",
    "Mortgage Documentation (Equitable & Registered Mortgage)": "Drafting and vetting security creation instruments for banks, NBFCs, and corporate lenders.",
    "Loan Documentation & Vetting": "Lending, hypothecation, and finance due diligence including SARFAESI Act and DRT recovery documentation for corporate and banking clients.",
    "Insolvency & Bankruptcy Law": "Active PhD thesis at NIILM University examining the IBC as a catalyst for corporate sustainability, alongside creditor and SARFAESI/DRT recovery compliance.",
    "Banking & Finance Law": "Legal due diligence for finance and lending transactions, recovery options under the SARFAESI Act and DRT, and mortgage/guarantee vetting.",
    "Constitutional Law": "District Court representation and High Court briefing assistance on constitutional and public-law disputes.",
    "Environmental Law": "Litigation research and ESG/environmental regulatory compliance aligned with UN SDG sustainability work.",
    "Land & Property Law": "Title verification, chain-of-title examination, sale deeds, NOCs, and land dispute pleadings.",
    "Corporate Finance": "Backed by an MBA in Finance (Suresh Gyan Vihar University) enabling commercial-first contract and debt structuring.",
    "CSR Partnerships": "Hands-on 12A/80G CSR execution, donor engagement, and government/corporate collaboration through SPAF NGO.",
    "Data Analysis": "Applied statistical analysis and data visualisation on a 200+ participant post-pandemic consumer behaviour study."
  };

  const skillKeywordsMap = {
    "Insolvency & Bankruptcy Law": "ibc insolvency bankruptcy sustainability drt sarfaesi",
    "Banking & Finance Law": "sarfaesi drt recovery lending bank nbfc",
    "Loan Documentation & Vetting": "sarfaesi drt lending finance bank",
    "Corporate Compliance": "sarfaesi drt regulatory 12a 80g",
    "Regulatory Due Diligence": "sarfaesi drt ibc compliance",
    "CSR Partnerships": "12a 80g esg sdg ngo csr",
    "NGO Governance": "spaf 12a 80g sdg esg"
  };

  const competencyGroupsEl = document.getElementById("competencyGroups");
  const competencySearchEl = document.getElementById("competencySearch");
  const competencyCountEl = document.getElementById("competencyCount");
  const categoryButtons = Array.from(document.querySelectorAll("[data-category]"));
  const inspectorTitle = document.getElementById("inspectorTitle");
  const inspectorDesc = document.getElementById("inspectorDesc");
  const inspectorCategory = document.getElementById("inspectorCategory");
  const inspectorApplied = document.getElementById("inspectorApplied");
  const inspectorDraftBtn = document.getElementById("inspectorDraftBtn");

  let activeCategory = "all";
  let searchQuery = "";
  let selectedSkillName = "";
  let inspectorNeedValue = "";

  const renderCompetencies = () => {
    if (!competencyGroupsEl) return;
    competencyGroupsEl.innerHTML = "";
    let visibleSkillCount = 0;

    competencyData.forEach((groupObj) => {
      if (activeCategory !== "all" && groupObj.category !== activeCategory) {
        return;
      }

      const q = searchQuery.toLowerCase();
      const matchedItems = groupObj.items.filter((item) => {
        const detailText = (skillDetailsMap[item] || "").toLowerCase();
        const kwText = (skillKeywordsMap[item] || "").toLowerCase();
        return (
          item.toLowerCase().includes(q) ||
          groupObj.group.toLowerCase().includes(q) ||
          groupObj.appliedIn.toLowerCase().includes(q) ||
          detailText.includes(q) ||
          kwText.includes(q)
        );
      });

      if (matchedItems.length === 0) return;
      visibleSkillCount += matchedItems.length;

      const card = document.createElement("div");
      card.className = "comp-card";

      const head = document.createElement("div");
      head.className = "comp-card-head";
      head.innerHTML = `<h3>${groupObj.group.toUpperCase()}</h3><span>${matchedItems.length} ${matchedItems.length === 1 ? "SKILL" : "SKILLS"}</span>`;

      const wrap = document.createElement("div");
      wrap.className = "chip-wrap";

      matchedItems.forEach((skill) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "skill-chip" + (selectedSkillName === skill ? " selected" : "");
        chip.textContent = skill;
        chip.addEventListener("click", () => {
          selectedSkillName = skill;
          inspectorNeedValue = groupObj.need;
          if (inspectorTitle) inspectorTitle.textContent = skill.toUpperCase();
          if (inspectorDesc) {
            inspectorDesc.textContent =
              skillDetailsMap[skill] ||
              `Applied across ${groupObj.group.toLowerCase()} deliverables, combining legal precision with financial and operational clarity.`;
          }
          if (inspectorCategory) inspectorCategory.textContent = groupObj.group;
          if (inspectorApplied) inspectorApplied.textContent = groupObj.appliedIn;
          if (inspectorDraftBtn) inspectorDraftBtn.hidden = false;
          renderCompetencies();
        });
        wrap.appendChild(chip);
      });

      card.appendChild(head);
      card.appendChild(wrap);
      competencyGroupsEl.appendChild(card);
    });

    if (visibleSkillCount === 0) {
      competencyGroupsEl.innerHTML = `<div class="comp-card"><p class="mono-copy">No competencies matched "${searchQuery.replace(/</g, "&lt;")}". Clear the search or switch categories.</p></div>`;
    }

    if (competencyCountEl) {
      competencyCountEl.textContent = `${visibleSkillCount} ${visibleSkillCount === 1 ? "SKILL" : "SKILLS"}`;
    }
  };

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "all";
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCompetencies();
    });
  });

  if (competencySearchEl) {
    competencySearchEl.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderCompetencies();
    });
  }

  renderCompetencies();

  // 5. Expandable Experience Timeline + Filter + Expand All
  const expandButtons = Array.from(document.querySelectorAll(".expand-btn"));
  const toggleAllDetailsBtn = document.getElementById("toggleAllDetailsBtn");
  const timelineFilterButtons = Array.from(document.querySelectorAll("[data-timeline-filter]"));
  const timelineItems = Array.from(document.querySelectorAll(".timeline-item[data-track]"));
  const credColumns = Array.from(document.querySelectorAll(".cred-column"));

  const setExpandedState = (item, expand) => {
    const btn = item.querySelector(".expand-btn");
    const details = item.querySelector(".timeline-details");
    if (!btn || !details) return;
    details.hidden = !expand;
    btn.setAttribute("aria-expanded", String(expand));
    btn.textContent = expand ? "[−]" : "[+]";
  };

  expandButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".timeline-item");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      if (item) setExpandedState(item, !isExpanded);
    });
  });

  if (toggleAllDetailsBtn) {
    let allExpanded = false;
    toggleAllDetailsBtn.addEventListener("click", () => {
      allExpanded = !allExpanded;
      document.querySelectorAll(".timeline-item.expandable").forEach((item) => {
        setExpandedState(item, allExpanded);
      });
      toggleAllDetailsBtn.textContent = allExpanded ? "COLLAPSE ALL [−]" : "EXPAND ALL [+]";
    });
  }

  timelineFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.timelineFilter || "all";
      timelineFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      timelineItems.forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.track !== filter;
      });

      credColumns.forEach((col) => {
        const hasVisible = Array.from(col.querySelectorAll(".timeline-item")).some((i) => !i.hidden);
        col.hidden = !hasVisible;
      });
    });
  });

  // 6. Interactive Cross-Border Scope Finder
  const scopeMatrix = {
    "india:property-banking": {
      badge: "DIRECT INDIAN LAW REPRESENTATION & PANEL ADVISORY",
      title: "Property Title Search, Banking Verification & Recovery",
      summary: "End-to-end Indian-law property verification, lending documentation, and recovery support across Gujarat and Indian tribunals.",
      deliverables: [
        "Title Search & Report (Revenue, Sub-Registrar & Court records)",
        "Chain of Title & Encumbrance Certificate verification",
        "Equitable/Registered Mortgage, Loan & Indemnity vetting",
        "SARFAESI Act, DRT & IBC recovery risk assessment"
      ],
      background: "Empanelled Advocate for Geo Dynamics Ltd. (Vadodara) & Concept Culture (Ahmedabad), plus MBA (Finance).",
      boundary: "Direct Indian legal opinion and representation (AIBE 2025; High Court & District Courts of Gujarat).",
      formNeed: "IBC, Debt Recovery or Property Due Diligence",
      formFormat: "Panel / Empanelled Advisory"
    },
    "india:commercial-contracts": {
      badge: "DIRECT INDIAN LAW DRAFTING & COMMERCIAL COUNSEL",
      title: "Commercial Contracts, MoUs, NDAs & Corporate Compliance",
      summary: "Precision drafting and vetting of commercial agreements tailored to Indian contract law and business realities.",
      deliverables: [
        "MoUs, NDAs, Service & Vendor Agreements",
        "Sale Deeds, Powers of Attorney & Affidavits",
        "Indemnity, Confidentiality & Dispute-Resolution structuring",
        "Statutory demand notices & pre-dispute resolution"
      ],
      background: "Empanelled Advocate handling commercial contracts (Concept Culture & Geo Dynamics Ltd.) + LL.B. & MBA (Finance).",
      boundary: "Full Indian-law legal drafting, vetting, and advisory.",
      formNeed: "India Remote Hiring & Contractor Agreements",
      formFormat: "Project / Fixed Scope"
    },
    "india:litigation-notices": {
      badge: "DIRECT COURTROOM REPRESENTATION & PLEADINGS",
      title: "Civil, Criminal, Constitutional, Environmental & Land Litigation",
      summary: "Research-backed litigation support, pleadings, and courtroom advocacy before District Courts and High Court matters in Gujarat.",
      deliverables: [
        "Petitions, Plaints, Written Statements & Applications",
        "Comprehensive case-law research & detailed legal briefs",
        "Lower Court representation & High Court assistance",
        "Formal Legal Notices for contractual or property disputes"
      ],
      background: "3+ years chambers experience under Adv. S. H. Trivedi; Practising Advocate (Gujarat, 2025); LL.M. (Criminal Law) in progress.",
      boundary: "Direct representation before Indian courts and tribunals.",
      formNeed: "Litigation, Legal Notices or Indian Law Advisory",
      formFormat: "Project / Fixed Scope"
    },
    "india:esg-csr": {
      badge: "DIRECT INDIAN CSR & SUSTAINABILITY ADVISORY",
      title: "CSR 12A/80G Compliance, NGO Due Diligence & ESG",
      summary: "Combining NGO leadership experience and PhD corporate sustainability research for compliant social-impact initiatives.",
      deliverables: [
        "NGO due diligence & 12A / 80G compliance checks",
        "CSR partnership MoUs & stakeholder governance",
        "Environmental & supply-chain regulatory research",
        "Corporate sustainability & insolvency risk frameworks"
      ],
      background: "Founder & Director of SPAF NGO (UN SDGs 2, 3, 4, 13), UPG Geneva Certified, PhD Researcher (IBC & Sustainability).",
      boundary: "Indian regulatory, CSR, and environmental compliance advisory.",
      formNeed: "ESG, Sustainability or CSR Compliance (India)",
      formFormat: "Project / Fixed Scope"
    },
    "foreign:property-banking": {
      badge: "INDIAN LAW ADVISORY (INDIAN ASSETS) / LPO SUPPORT",
      title: "Indian Receivable Recovery & Lending Ops Support",
      summary: "Direct Indian-law support for foreign creditors with Indian assets/receivables, or non-advisory lending document review under foreign counsel.",
      deliverables: [
        "Indian-law title & encumbrance checks for Indian collateral",
        "IBC / SARFAESI Indian creditor documentation prep",
        "Non-advisory foreign loan/guarantee abstraction under counsel",
        "Structured issue logs & due diligence summaries"
      ],
      background: "MBA (Finance), PhD Researcher in IBC, and banking/property verification experience at Geo Dynamics Ltd.",
      boundary: "Independent legal advice strictly limited to Indian law; foreign-law review is non-advisory LPO under your counsel.",
      formNeed: "IBC, Debt Recovery or Property Due Diligence",
      formFormat: "Project / Fixed Scope"
    },
    "foreign:commercial-contracts": {
      badge: "INDIAN LAW (INDIA HIRING) + NON-ADVISORY FOREIGN LPO",
      title: "India-Entry Agreements & Fractional Contract Operations",
      summary: "Dual-track cross-border support: Indian-law advisory for Indian hires/vendors, and playbook-based contract ops for global agreements.",
      deliverables: [
        "India-compliant Contractor & IP Assignment Agreements (Indian law)",
        "Localizing US/UK/EU templates for Indian counterparties",
        "First-pass NDA, MSA & Vendor redlining (under client counsel)",
        "CRM / obligation tracking with IST + US/EU time overlap"
      ],
      background: "Commercial contract vetting (Concept Culture & Geo Dynamics Ltd.) + MBA Finance commercial fluency.",
      boundary: "Advises independently only on Indian law; foreign-law redlining is strictly non-advisory under licensed client counsel supervision.",
      formNeed: "Remote Contract Review / Legal Ops Support",
      formFormat: "Fractional / Monthly Retainer"
    },
    "foreign:litigation-notices": {
      badge: "INDIAN DISPUTES ONLY / CROSS-BORDER RESEARCH SUPPORT",
      title: "Indian Pre-Dispute Notices & Comparative Legal Research",
      summary: "Representing foreign businesses on disputes governed by Indian law, or preparing non-advisory research briefs for foreign litigation teams.",
      deliverables: [
        "Indian statutory & pre-litigation Legal Notices",
        "Indian court / regulatory search & status verification",
        "Non-advisory case-law & comparative legal briefing notes",
        "Coordination with Indian local litigation processes"
      ],
      background: "Practising Indian Advocate (AIBE 2025) with 3+ years of chambers research and briefing experience.",
      boundary: "Representation is strictly in Indian courts/jurisdiction; no foreign courtroom representation or foreign legal advice.",
      formNeed: "Litigation, Legal Notices or Indian Law Advisory",
      formFormat: "Initial Informational Discussion"
    },
    "foreign:esg-csr": {
      badge: "INDIAN CSR GOVERNANCE & GLOBAL ESG RESEARCH",
      title: "India CSR Partnerships & Supply-Chain ESG Due Diligence",
      summary: "Supporting global companies and impact organisations executing CSR mandates or ESG compliance research in India.",
      deliverables: [
        "Indian NGO due diligence & 12A/80G verification",
        "Impact partnership MoUs under Indian law",
        "Supply-chain environmental & sustainability research",
        "UN SDG program governance insights"
      ],
      background: "UPG Sustainability Leadership (Geneva 2024), ISFiT (Norway 2025), SPAF NGO Founder, and PhD IBC Sustainability research.",
      boundary: "Indian regulatory & CSR advisory; non-Indian ESG work is strictly research/operations support.",
      formNeed: "ESG, Sustainability or CSR Compliance (India)",
      formFormat: "Project / Fixed Scope"
    }
  };

  let activeJurisdiction = "india";
  let activeTopic = "property-banking";

  const jurButtons = Array.from(document.querySelectorAll("[data-jurisdiction]"));
  const topicButtons = Array.from(document.querySelectorAll("[data-topic]"));
  const resultBadge = document.getElementById("resultBadge");
  const resultTitle = document.getElementById("resultTitle");
  const resultSummary = document.getElementById("resultSummary");
  const resultDeliverables = document.getElementById("resultDeliverables");
  const resultBackground = document.getElementById("resultBackground");
  const resultBoundary = document.getElementById("resultBoundary");
  const applyFinderBtn = document.getElementById("applyFinderToForm");

  const renderScopeFinder = () => {
    const entry = scopeMatrix[`${activeJurisdiction}:${activeTopic}`];
    if (!entry) return;
    if (resultBadge) resultBadge.textContent = entry.badge;
    if (resultTitle) resultTitle.textContent = entry.title;
    if (resultSummary) resultSummary.textContent = entry.summary;
    if (resultBackground) resultBackground.textContent = entry.background;
    if (resultBoundary) resultBoundary.textContent = entry.boundary;
    if (resultDeliverables) {
      resultDeliverables.innerHTML = entry.deliverables.map((d) => `<li>${d}</li>`).join("");
    }
  };

  jurButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeJurisdiction = btn.dataset.jurisdiction || "india";
      jurButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderScopeFinder();
    });
  });

  topicButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTopic = btn.dataset.topic || "property-banking";
      topicButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderScopeFinder();
    });
  });

  renderScopeFinder();

  // 7. Interactive FAQ Accordion (+ / ×)
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "×";
    });
  });

  // 8. Inquiry Form + Live Preview + Prefill Helpers
  const inquiryForm = document.getElementById("inquiryForm");
  const clientNameInput = document.getElementById("clientName");
  const clientLocationSelect = document.getElementById("clientLocation");
  const clientNeedSelect = document.getElementById("clientNeed");
  const clientFormatSelect = document.getElementById("clientFormat");
  const clientMessageInput = document.getElementById("clientMessage");
  const draftPreviewText = document.getElementById("draftPreviewText");
  const copyDraftBtn = document.getElementById("copyDraftBtn");

  const buildDraftParts = () => {
    const name = clientNameInput?.value.trim() || "[Your Name & Organisation]";
    const location = clientLocationSelect?.value || "India";
    const need = clientNeedSelect?.value || "IBC, Debt Recovery or Property Due Diligence";
    const format = clientFormatSelect?.value || "Project / Fixed Scope";
    const message = clientMessageInput?.value.trim() || "[Brief non-confidential overview of timeline and requirements]";

    const subject = `Inquiry: ${need} (${format}) — ${name}`;
    const body =
      `Hello Meet,\n\n` +
      `Name / Organisation: ${name}\n` +
      `Location: ${location}\n` +
      `Focus Area: ${need}\n` +
      `Preferred Format: ${format}\n\n` +
      `Context:\n${message}\n\n` +
      `(Note: Sharing non-confidential overview for initial informational discussion.)`;

    return { subject, body };
  };

  const updateDraftPreview = () => {
    if (!draftPreviewText) return;
    const { subject, body } = buildDraftParts();
    draftPreviewText.textContent = `Subject: ${subject}\n\n${body}`;
  };

  [clientNameInput, clientLocationSelect, clientNeedSelect, clientFormatSelect, clientMessageInput].forEach((el) => {
    if (el) {
      el.addEventListener("input", updateDraftPreview);
      el.addEventListener("change", updateDraftPreview);
    }
  });
  updateDraftPreview();

  const jumpToContactWithPrefill = ({ need, location, format, note }) => {
    if (clientNeedSelect && need) clientNeedSelect.value = need;
    if (clientLocationSelect && location) clientLocationSelect.value = location;
    if (clientFormatSelect && format) clientFormatSelect.value = format;
    if (clientMessageInput && note && !clientMessageInput.value.trim()) {
      clientMessageInput.value = note;
    }
    updateDraftPreview();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  document.querySelectorAll(".prefill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToContactWithPrefill({ need: btn.dataset.need });
    });
  });

  if (inspectorDraftBtn) {
    inspectorDraftBtn.addEventListener("click", () => {
      jumpToContactWithPrefill({
        need: inspectorNeedValue,
        note: `Interested in discussing scope related to: ${selectedSkillName}.`
      });
    });
  }

  if (applyFinderBtn) {
    applyFinderBtn.addEventListener("click", () => {
      const entry = scopeMatrix[`${activeJurisdiction}:${activeTopic}`];
      if (!entry) return;
      jumpToContactWithPrefill({
        need: entry.formNeed,
        location: activeJurisdiction === "india" ? "India" : "Outside India (US / UK / EU / Global)",
        format: entry.formFormat,
        note: `Scope interest: ${entry.title}.`
      });
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", async () => {
      const { subject, body } = buildDraftParts();
      try {
        await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
        copyDraftBtn.textContent = "COPIED!";
        setTimeout(() => {
          copyDraftBtn.textContent = "COPY DRAFT";
        }, 1800);
      } catch {
        copyDraftBtn.textContent = "COPY MANUALLY";
      }
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = buildDraftParts();
      window.location.href = `mailto:shreepaf1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // 9. Copy contact details
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "COPIED";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = "SELECT & COPY";
      }
    });
  });

  // 10. Disclaimer Modal (click + Escape key)
  const modal = document.getElementById("disclaimerModal");
  const openBtn = document.getElementById("openDisclaimerBtn");
  const closeBtn = document.getElementById("closeDisclaimerBtn");

  if (modal && openBtn && closeBtn) {
    openBtn.addEventListener("click", () => {
      modal.hidden = false;
      closeBtn.focus();
    });
    closeBtn.addEventListener("click", () => {
      modal.hidden = true;
      openBtn.focus();
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.hidden = true;
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        modal.hidden = true;
        openBtn.focus();
      }
    });
  }
});

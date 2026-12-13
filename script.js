// ==================== VERIFIED DATA ====================
    const LAWS_DATA = [
      {
        id: "art-14",
        category: "Constitutional",
        badge: "Fundamental Right",
        title: "Right to Equality",
        citation: "Constitution of India — Articles 14 to 18",
        summary: "Guarantees equality before the law and equal protection of the laws to all persons within India, and prohibits discrimination on grounds of religion, race, caste, sex, or place of birth.",
        points: [
          "Article 14: The State shall not deny to any person equality before the law or equal protection of the laws.",
          "Article 15: Prohibits discrimination by the State on grounds of religion, race, caste, sex, or place of birth.",
          "Article 16: Equality of opportunity in matters of public employment.",
          "Article 17: Abolition of untouchability in any form."
        ],
        helpline: "NALSA Legal Aid: 15100",
        sourceUrl: "https://www.constitutionofindia.net/parts/part-iii/"
      },
      {
        id: "art-19-22",
        category: "Constitutional",
        badge: "Fundamental Right",
        title: "Right to Freedom & Protection Against Arrest",
        citation: "Constitution of India — Articles 19 to 22",
        summary: "Protects core civil liberties including speech, assembly, and movement (Article 19), alongside crucial safeguards against arbitrary arrest and detention (Article 22).",
        points: [
          "Right to be informed of the grounds of arrest as soon as may be (Article 22(1)).",
          "Right to consult and be defended by a legal practitioner of your choice (Article 22(1)).",
          "Right to be produced before the nearest Magistrate within 24 hours of arrest, excluding travel time (Article 22(2)).",
          "Article 20 protects against ex-post-facto laws, double jeopardy, and self-incrimination."
        ],
        helpline: "Emergency: 112 | Legal Aid: 15100",
        sourceUrl: "https://www.constitutionofindia.net/parts/part-iii/"
      },
      {
        id: "art-21",
        category: "Constitutional",
        badge: "Fundamental Right",
        title: "Right to Life, Personal Liberty & Privacy",
        citation: "Constitution of India — Article 21",
        summary: "Declares that no person shall be deprived of life or personal liberty except according to procedure established by law. Interpreted by the Supreme Court to include human dignity, privacy, and speedy trial.",
        points: [
          "Applies to every person in India, not only citizens.",
          "Includes the fundamental right to privacy as affirmed by the Supreme Court.",
          "Encompasses the right to live with human dignity, clean environment, and free legal aid for indigent accused."
        ],
        helpline: "NALSA Legal Aid: 15100",
        sourceUrl: "https://indiankanoon.org/doc/1199182/"
      },
      {
        id: "art-32",
        category: "Constitutional",
        badge: "Constitutional Remedy",
        title: "Right to Constitutional Remedies",
        citation: "Constitution of India — Article 32",
        summary: "Empowers citizens to move the Supreme Court directly through writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari) when Fundamental Rights are violated.",
        points: [
          "Habeas Corpus protects against unlawful detention.",
          "Mandamus directs a public authority to perform a legal duty.",
          "High Courts hold parallel writ jurisdiction under Article 226."
        ],
        helpline: "NALSA Legal Aid: 15100",
        sourceUrl: "https://www.constitutionofindia.net/parts/part-iii/"
      },
      {
        id: "nalsa-sec12",
        category: "Legal Aid",
        badge: "Free Legal Aid",
        title: "Free Legal Services & Eligibility",
        citation: "Article 39A & Legal Services Authorities Act, 1987 (Section 12)",
        summary: "Mandates equal justice and free legal aid so no citizen is denied justice due to economic or other disabilities. Administered by NALSA, State Authorities (e.g., KSLSA), and District Authorities (DLSA).",
        points: [
          "Covers women, children, SC/ST members, persons with disabilities, industrial workmen, victims of trafficking/disasters, and persons in custody.",
          "Also covers individuals below the State-prescribed annual income ceiling (or ₹5 Lakh for Supreme Court matters).",
          "Applications can be submitted online at nalsa.gov.in, by email (nalsa-dla@nic.in), orally to a Paralegal Volunteer, or via helpline 15100."
        ],
        helpline: "NALSA Toll-Free: 15100 | KSLSA: 080-22111730",
        sourceUrl: "https://nalsa.gov.in/legal-aid/"
      },
      {
        id: "zero-fir",
        category: "Criminal & Police",
        badge: "Police & FIR Rights",
        title: "FIR, Zero FIR & Citizen Complaint Rights",
        citation: "Criminal Procedure & Victim Assistance Framework",
        summary: "Any person can report a cognizable offence at a police station regardless of where the incident occurred (Zero FIR), which is then transferred to the jurisdictional station.",
        points: [
          "Police cannot refuse to register an FIR for a cognizable offence solely on jurisdictional grounds.",
          "Complainants are entitled to a free copy of the registered FIR.",
          "For urgent distress or police dispatch anywhere in India, dial 112 (ERSS)."
        ],
        helpline: "Police / ERSS: 112 | Legal Aid: 15100",
        sourceUrl: "https://www.india.gov.in/directory/helpline"
      },
      {
        id: "cyber-fraud",
        category: "Digital & Consumer",
        badge: "Cyber Protection",
        title: "Financial Cyber Fraud & Online Crime Reporting",
        citation: "I4C (Ministry of Home Affairs) — Citizen Financial Cyber Fraud System",
        summary: "Immediate reporting in the 'Golden Hour' after UPI, card, or banking fraud enables banks and payment intermediaries to freeze siphoned funds before withdrawal.",
        points: [
          "Dial 1930 immediately if money has been fraudulently debited.",
          "File a detailed complaint on cybercrime.gov.in with transaction ID/UTR, bank name, date, and screenshots.",
          "Notify your bank/payment app promptly and preserve the acknowledgement number."
        ],
        helpline: "Cyber Fraud Helpline: 1930",
        sourceUrl: "https://cybercrime.gov.in/"
      },
      {
        id: "consumer-rights",
        category: "Digital & Consumer",
        badge: "Consumer Protection",
        title: "Consumer Grievance Redressal",
        citation: "Department of Consumer Affairs — National Consumer Helpline",
        summary: "Protects consumers against defective goods, deficient services, unfair trade practices, banking/e-commerce disputes, and misleading advertisements.",
        points: [
          "Register grievances via the National Consumer Helpline (1915) or consumerhelpline.gov.in before escalating to Consumer Commissions.",
          "Keep invoices, order IDs, warranty cards, and merchant communication as evidence."
        ],
        helpline: "Consumer Helpline: 1915",
        sourceUrl: "https://consumerhelpline.gov.in/"
      },
      {
        id: "rti-act",
        category: "Digital & Consumer",
        badge: "Transparency",
        title: "Right to Information (RTI)",
        citation: "RTI Online Portal — Government of India",
        summary: "Empowers Indian citizens to request official records, status updates, and public authority information from Central and State Government departments.",
        points: [
          "File online RTI requests to Central Ministries/Departments via rtionline.gov.in.",
          "Specify clear, factual questions and keep the registration number to track responses or file a First Appeal."
        ],
        helpline: "Online Portal: rtionline.gov.in",
        sourceUrl: "https://rtionline.gov.in/"
      },
      {
        id: "women-child",
        category: "Women & Senior",
        badge: "Women & Child Safety",
        title: "Protection for Women & Children",
        citation: "Women Helpline (181), NCW & Childline (1098)",
        summary: "Dedicated 24x7 statutory and helpline frameworks provide emergency rescue, shelter, counselling, and free legal aid to women facing violence or harassment and children in distress.",
        points: [
          "Women Helpline 181 offers 24x7 emergency and non-emergency support across India.",
          "National Commission for Women (NCW) helpline: 7827170170.",
          "Childline 1098 operates 24x7, 365 days a year for children in danger, abuse, or distress.",
          "All women and children are automatically eligible for free legal aid under Section 12 of the LSA Act."
        ],
        helpline: "Women: 181 | Childline: 1098 | NCW: 7827170170",
        sourceUrl: "https://wcd.gov.in/child/child-helpline"
      },
      {
        id: "senior-citizens",
        category: "Women & Senior",
        badge: "Senior Citizens",
        title: "Senior Citizens Maintenance & Welfare",
        citation: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007",
        summary: "Allows parents and senior citizens unable to maintain themselves to claim monthly maintenance from their children or relatives through a simplified Maintenance Tribunal.",
        points: [
          "You do not need a lawyer to apply before the Maintenance Tribunal (typically at the SDM's office).",
          "The Act caps monthly maintenance at ₹10,000 and allows cancellation of conditional property transfers if care obligations are broken.",
          "Call Elderline 14567 for guidance on pensions, legal issues, and abuse."
        ],
        helpline: "Elderline: 14567",
        sourceUrl: "https://www.india.gov.in/directory/helpline"
      }
    ];

    const ARTICLES_DATA = [
      {
        id: "art-free-aid",
        badge: "Legal Aid Guide",
        readTime: "3 min read",
        title: "How to Apply for Free Legal Aid in India & Karnataka",
        citation: "NALSA / KSLSA Step-by-Step Guide",
        summary: "A practical walkthrough of who qualifies under Section 12 of the Legal Services Authorities Act, 1987, and how to submit an application online, by email, or via helpline 15100.",
        points: [
          "Check eligibility: Women, children, SC/ST members, persons with disabilities, industrial workmen, persons in custody, and low-income citizens qualify.",
          "Call 15100 (NALSA Toll-Free Helpline, 10 Indian languages) for immediate guidance and transfer to your District Legal Services Authority (DLSA).",
          "Apply online at nalsa.gov.in or email nalsa-dla@nic.in, or visit KSLSA at Nyaya Degula Building, H. Siddaiah Road, Bengaluru (080-22111730)."
        ],
        helpline: "NALSA: 15100 | KSLSA: 080-22111730",
        sourceUrl: "https://nalsa.gov.in/faqs/"
      },
      {
        id: "art-golden-hour",
        badge: "Cyber Safety",
        readTime: "3 min read",
        title: "The Golden Hour Rule: What to Do After UPI or Bank Fraud",
        citation: "I4C (Ministry of Home Affairs) — 1930 Response",
        summary: "Why the first 60 minutes after an unauthorized financial transaction matter most, and how 1930 and cybercrime.gov.in coordinate with banks to freeze funds.",
        points: [
          "Dial 1930 immediately before the fraudster transfers or withdraws the siphoned money.",
          "Keep your bank/wallet name, UTR/transaction ID, date, amount, and screenshots ready.",
          "File a formal complaint on cybercrime.gov.in and notify your bank's fraud desk to preserve your acknowledgement number."
        ],
        helpline: "Cyber Fraud Helpline: 1930",
        sourceUrl: "https://cybercrime.gov.in/"
      },
      {
        id: "art-women-child",
        badge: "Women & Child Protection",
        readTime: "4 min read",
        title: "Women & Child Protection Laws and 24x7 Support Channels",
        citation: "MWCD, NCW & NALSA Protection Framework",
        summary: "Overview of emergency helplines, automatic free legal aid entitlement, and non-withdrawable cybercrime reporting for women and children.",
        points: [
          "Dial 181 for 24x7 Women Helpline support, or 7827170170 for the National Commission for Women (NCW).",
          "Dial 1098 (Childline) 24x7 for any child facing abuse, trafficking, child labour, or danger.",
          "Report online harassment or exploitation against women/children on cybercrime.gov.in."
        ],
        helpline: "Women: 181 | Childline: 1098 | Emergency: 112",
        sourceUrl: "https://nalsa.gov.in/womens-assistance/"
      },
      {
        id: "art-arrest-rights",
        badge: "Constitutional Rights",
        readTime: "3 min read",
        title: "Know Your Rights During Police Questioning or Arrest",
        citation: "Article 22 & Zero FIR Protections",
        summary: "Understanding constitutional safeguards against arbitrary detention, the right to legal counsel, and how Zero FIR ensures police cannot turn away a complaint.",
        points: [
          "Police must inform you of the grounds of arrest and allow you to consult a lawyer of your choice (Article 22(1)).",
          "An arrested person must be produced before a Magistrate within 24 hours (Article 22(2)).",
          "Under Zero FIR, you can file a cognizable offence report at any police station regardless of jurisdiction."
        ],
        helpline: "Emergency: 112 | Free Legal Aid: 15100",
        sourceUrl: "https://www.constitutionofindia.net/parts/part-iii/"
      }
    ];

    const WEBSITES_DATA = [
      {
        name: "National Legal Services Authority (NALSA)",
        category: "Legal Aid & Pro Bono",
        url: "https://nalsa.gov.in/",
        badge: "Official Central Authority",
        description: "Apply online for free legal aid, access Lok Adalat schedules, Victim Compensation guidance, and connect with the 15100 helpline."
      },
      {
        name: "Karnataka State Legal Services Authority (KSLSA)",
        category: "Legal Aid & Pro Bono",
        url: "https://karnataka.nalsa.gov.in/",
        badge: "Karnataka / Bengaluru",
        description: "State legal aid portal for Karnataka. Headquartered at Nyaya Degula Building, H. Siddaiah Road, Bengaluru – 560027 (Tel: 080-22111730)."
      },
      {
        name: "Tele-Law (Ministry of Law & Justice)",
        category: "Legal Aid & Pro Bono",
        url: "https://www.tele-law.in/",
        badge: "Pre-Litigation Advice",
        description: "Connects citizens with panel lawyers via Common Service Centres (CSCs) and digital channels for early pre-litigation legal consultation."
      },
      {
        name: "Nyaya Bandhu (Pro Bono Legal Services)",
        category: "Legal Aid & Pro Bono",
        url: "https://probono-doj.in/",
        badge: "Department of Justice",
        description: "Government of India's primary initiative connecting eligible applicants with registered pro bono advocates."
      },
      {
        name: "eCourts Services Portal",
        category: "Courts & Statutes",
        url: "https://services.ecourts.gov.in/",
        badge: "Case Tracking",
        description: "Check real-time case status, daily court orders, cause lists, caveats, and court locations across District and Taluka courts in India."
      },
      {
        name: "India Code (Central & State Acts)",
        category: "Courts & Statutes",
        url: "https://www.indiacode.nic.in/",
        badge: "Official Statute Database",
        description: "Official Government of India digital repository of all Central and State enactments currently in force and their subordinate legislations."
      },
      {
        name: "National Cyber Crime Reporting Portal",
        category: "Grievance & Cyber",
        url: "https://cybercrime.gov.in/",
        badge: "Ministry of Home Affairs (I4C)",
        description: "Report financial cyber fraud, online harassment, hacking, and women/child cybercrime. Track complaint status and nodal officer contacts."
      },
      {
        name: "National Consumer Helpline (NCH)",
        category: "Grievance & Cyber",
        url: "https://consumerhelpline.gov.in/",
        badge: "Consumer Affairs",
        description: "Lodge and track consumer grievances for defective products, e-commerce disputes, banking, telecom, and service deficiencies."
      },
      {
        name: "RTI Online Portal",
        category: "Grievance & Cyber",
        url: "https://rtionline.gov.in/",
        badge: "Right to Information",
        description: "Submit Right to Information (RTI) applications and First Appeals online to Central Government Ministries and Departments."
      },
      {
        name: "National Portal of India — Helpline Directory",
        category: "Grievance & Cyber",
        url: "https://www.india.gov.in/directory/helpline",
        badge: "Verified Directory",
        description: "Central Government directory of official emergency, citizen support, senior citizen, disability, and disaster helplines."
      }
    ];

    const HELPLINES_DATA = [
      { number: "112", name: "National Emergency (ERSS)", category: "Emergency", availability: "24x7 Toll-Free", desc: "Integrated emergency response for Police, Fire, Ambulance, and immediate distress across India." },
      { number: "15100", name: "NALSA Free Legal Aid", category: "Legal Aid", availability: "Toll-Free (10 Languages)", desc: "Connects with panel lawyers and District Legal Services Authorities (DLSA) for free legal assistance." },
      { number: "1930", name: "Cyber Crime & Fraud Helpline", category: "Cyber & Consumer", availability: "24x7 Toll-Free", desc: "Run by I4C (MHA). Call immediately in the first hour of UPI/bank fraud to freeze siphoned funds." },
      { number: "181", name: "Women Helpline", category: "Women & Child", availability: "24x7 Toll-Free", desc: "24x7 emergency and non-emergency support for women facing violence, harassment, or distress." },
      { number: "1098", name: "Childline India", category: "Women & Child", availability: "24x7 Toll-Free", desc: "Free emergency phone service for any child in danger, missing, abused, or needing care and protection." },
      { number: "1915", name: "National Consumer Helpline", category: "Cyber & Consumer", availability: "Toll-Free", desc: "Register grievances regarding defective products, e-commerce, banking, or service deficiencies." },
      { number: "14567", name: "Elderline (Senior Citizens)", category: "Senior & Wellness", availability: "Toll-Free", desc: "Guidance on pensions, legal rights, abuse prevention, and Maintenance Tribunal applications." },
      { number: "14416", name: "Tele-MANAS Mental Health", category: "Senior & Wellness", availability: "24x7 Multi-Language", desc: "National mental health and trauma counselling support service." },
      { number: "14456", name: "Persons with Disabilities Helpline", category: "Senior & Wellness", availability: "National Line", desc: "Official support and information helpline for persons with disabilities." },
      { number: "7827170170", name: "NCW Women Helpline", category: "Women & Child", availability: "24x7", desc: "National Commission for Women helpline for women affected by violence or seeking support." },
      { number: "080-22111730", name: "KSLSA Bengaluru Office", category: "Legal Aid", availability: "Office Hours", desc: "Karnataka State Legal Services Authority, Nyaya Degula Building, H. Siddaiah Road, Bengaluru – 560027." }
    ];

    // ==================== STATE & NAVIGATION ====================
    let activeTab = "overview";
    let lawCategory = "All";
    let lawQuery = "";
    let articleQuery = "";
    let siteCategory = "All";
    let siteQuery = "";
    let helplineCategory = "All";
    let helplineQuery = "";
    let currentUser = null;
    let authMode = "login";
    let registeredUsers = {};
    let aidRequests = [];

    try {
      const savedUsers = localStorage.getItem("legalPortalUsers");
      if (savedUsers) registeredUsers = JSON.parse(savedUsers);
      const savedUser = localStorage.getItem("legalPortalUser");
      if (savedUser) currentUser = JSON.parse(savedUser);
      const savedReqs = localStorage.getItem("legalAidRequests");
      if (savedReqs) aidRequests = JSON.parse(savedReqs);
    } catch (e) {}

    function switchTab(tabId) {
      activeTab = tabId;
      document.querySelectorAll(".tab-panel").forEach(el => {
        el.classList.toggle("hidden", el.id !== "tab-" + tabId);
      });
      document.querySelectorAll(".nav-tab").forEach(btn => {
        const isActive = btn.dataset.tab === tabId;
        btn.classList.toggle("nav-pill-active", isActive);
        btn.classList.toggle("text-slate-600", !isActive);
      });
      document.querySelectorAll(".nav-tab-mobile").forEach(btn => {
        const isActive = btn.dataset.tab === tabId;
        btn.classList.toggle("bg-[#0f2942]", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("text-slate-700", !isActive);
      });
      document.getElementById("mobileNav").classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll(".nav-tab, .nav-tab-mobile").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("mobileNav").classList.toggle("hidden");
    });

    // ==================== AUTH MODAL (GMAIL/PHONE + PASSWORD & GOOGLE) ====================
    let authMethod = "gmail"; // "gmail" | "phone"

    function updateAuthUI() {
      const label = document.getElementById("authHeaderLabel");
      const loggedOut = document.getElementById("authLoggedOutView");
      const loggedIn = document.getElementById("authLoggedInView");
      if (currentUser) {
        label.textContent = currentUser.name || currentUser.identifier;
        loggedOut.classList.add("hidden");
        loggedIn.classList.remove("hidden");
        document.getElementById("authUserDisplay").textContent = `${currentUser.name || "Citizen"} (${currentUser.identifier})`;
        document.getElementById("authProviderDisplay").textContent = `Signed in via ${currentUser.method || "Password"}`;
      } else {
        label.textContent = "Login / Register";
        loggedOut.classList.remove("hidden");
        loggedIn.classList.add("hidden");
      }
    }

    function showAuthError(msg) {
      const err = document.getElementById("authError");
      if (!msg) {
        err.textContent = "";
        err.classList.add("hidden");
      } else {
        err.textContent = msg;
        err.classList.remove("hidden");
      }
    }

    async function hashPassword(pw) {
      try {
        if (window.crypto && window.crypto.subtle && window.TextEncoder) {
          const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode("nyaya_salt_" + pw));
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
        }
      } catch (e) {}
      let h = 0;
      for (let i = 0; i < pw.length; i++) {
        h = ((h << 5) - h) + pw.charCodeAt(i);
        h |= 0;
      }
      return "fb_" + String(h);
    }

    function setAuthMode(mode) {
      authMode = mode;
      showAuthError("");
      const isReg = mode === "register";
      document.getElementById("authNameWrap").classList.toggle("hidden", !isReg);
      document.getElementById("authName").required = isReg;
      document.getElementById("authSubmitBtn").textContent = isReg ? "Create Account" : "Sign In";
      document.getElementById("authTabLogin").className = !isReg
        ? "flex-1 py-1.5 text-xs font-semibold rounded-lg bg-white text-[#0f2942] shadow-sm"
        : "flex-1 py-1.5 text-xs font-semibold rounded-lg text-slate-600";
      document.getElementById("authTabRegister").className = isReg
        ? "flex-1 py-1.5 text-xs font-semibold rounded-lg bg-white text-[#0f2942] shadow-sm"
        : "flex-1 py-1.5 text-xs font-semibold rounded-lg text-slate-600";
    }

    function setAuthMethod(method) {
      authMethod = method;
      showAuthError("");
      const isGmail = method === "gmail";
      document.getElementById("authGmailWrap").classList.toggle("hidden", !isGmail);
      document.getElementById("authPhoneWrap").classList.toggle("hidden", isGmail);
      document.getElementById("methodGmailBtn").className = isGmail
        ? "flex-1 py-1.5 text-xs font-semibold rounded-lg border border-[#0f2942] bg-[#0f2942] text-white transition"
        : "flex-1 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition";
      document.getElementById("methodPhoneBtn").className = !isGmail
        ? "flex-1 py-1.5 text-xs font-semibold rounded-lg border border-[#0f2942] bg-[#0f2942] text-white transition"
        : "flex-1 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition";
    }



    document.getElementById("authHeaderBtn").addEventListener("click", () => {
      showAuthError("");
      updateAuthUI();
      document.getElementById("authModal").classList.remove("hidden");
    });
    document.getElementById("closeAuthModalBtn").addEventListener("click", () => {
      document.getElementById("authModal").classList.add("hidden");
    });
    document.getElementById("authModal").addEventListener("click", e => {
      if (e.target.id === "authModal") document.getElementById("authModal").classList.add("hidden");
    });
    document.getElementById("authTabLogin").addEventListener("click", () => setAuthMode("login"));
    document.getElementById("authTabRegister").addEventListener("click", () => setAuthMode("register"));
    document.getElementById("methodGmailBtn").addEventListener("click", () => setAuthMethod("gmail"));
    document.getElementById("methodPhoneBtn").addEventListener("click", () => setAuthMethod("phone"));

    ["authName", "authEmail", "authPhone", "authPassword"].forEach(id => {
      document.getElementById(id).addEventListener("input", () => showAuthError(""));
    });

    document.getElementById("authForm").addEventListener("submit", async e => {
      e.preventDefault();
      showAuthError("");
      const nameInput = document.getElementById("authName").value.trim();
      const password = document.getElementById("authPassword").value;
      let target = "";

      if (authMethod === "gmail") {
        target = document.getElementById("authEmail").value.trim().toLowerCase();
        if (!target || !/^[^\s@]+@gmail\.com$/i.test(target)) {
          showAuthError("Please enter a valid @gmail.com address.");
          return;
        }
      } else {
        const digits = document.getElementById("authPhone").value.replace(/\D/g, "");
        if (digits.length < 10) {
          showAuthError("Please enter a valid 10-digit phone number.");
          return;
        }
        target = digits.slice(-10);
      }

      if (password.length < 6) {
        showAuthError("Password must be at least 6 characters.");
        return;
      }

      const pwHash = await hashPassword(password);

      if (authMode === "register") {
        if (!nameInput) {
          showAuthError("Please enter your full name to sign up.");
          return;
        }
        if (registeredUsers[target]) {
          showAuthError("An account already exists for this " + (authMethod === "gmail" ? "Gmail" : "phone number") + ". Please Sign In.");
          return;
        }
        registeredUsers[target] = {
          name: nameInput,
          identifier: target,
          passwordHash: pwHash,
          method: authMethod === "gmail" ? "Gmail" : "Phone Number"
        };
        try { localStorage.setItem("legalPortalUsers", JSON.stringify(registeredUsers)); } catch (err) {}
        currentUser = { name: nameInput, identifier: target, method: registeredUsers[target].method };
        try { localStorage.setItem("legalPortalUser", JSON.stringify(currentUser)); } catch (err) {}
        e.target.reset();
        updateAuthUI();
        document.getElementById("authModal").classList.add("hidden");
        showToast("Account created & signed in");
      } else {
        const userRecord = registeredUsers[target];
        if (!userRecord || !userRecord.passwordHash) {
          showAuthError("No registered account found. Please Sign Up with a password first.");
          return;
        }
        if (userRecord.passwordHash !== pwHash) {
          document.getElementById("authPassword").value = "";
          showAuthError("Incorrect password. Access denied.");
          return;
        }
        currentUser = { name: userRecord.name, identifier: userRecord.identifier, method: userRecord.method };
        try { localStorage.setItem("legalPortalUser", JSON.stringify(currentUser)); } catch (err) {}
        e.target.reset();
        updateAuthUI();
        document.getElementById("authModal").classList.add("hidden");
        showToast("Signed in successfully");
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      currentUser = null;
      try { localStorage.removeItem("legalPortalUser"); } catch (err) {}
      updateAuthUI();
      document.getElementById("authModal").classList.add("hidden");
      showToast("Logged out");
    });

    // ==================== TOAST & CLIPBOARD ====================
    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById("toast");
      document.getElementById("toastMsg").textContent = msg;
      toast.classList.remove("hidden");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(label || `Copied ${text}`);
        }).catch(() => fallbackCopy(text, label));
      } else {
        fallbackCopy(text, label);
      }
    }

    function fallbackCopy(text, label) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(label || `Copied ${text}`);
      } catch (e) {
        showToast("Please copy manually: " + text);
      }
      document.body.removeChild(ta);
    }

    document.querySelectorAll(".quick-copy").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, `Copied helpline ${btn.dataset.copy}`));
    });

    // ==================== ELIGIBILITY CHECKER ====================
    function updateEligibility() {
      const checked = Array.from(document.querySelectorAll(".elig-check:checked")).map(c => c.value);
      const box = document.getElementById("eligibilityResult");
      if (checked.length === 0) {
        box.className = "lg:w-80 shrink-0 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3";
        box.innerHTML = `
          <div class="flex items-center gap-2 text-slate-700 font-semibold text-sm">
            <i data-lucide="info" class="w-4 h-4 text-blue-600"></i>
            <span>Eligibility Status</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">Select one or more criteria on the left to check your entitlement to free legal aid under Section 12 of the Legal Services Authorities Act, 1987.</p>
          <div class="pt-2 border-t border-slate-200 text-xs text-slate-500">Need immediate help? Dial <strong class="text-[#0f2942]">15100</strong> (NALSA Toll-Free Helpline).</div>
        `;
      } else {
        box.className = "lg:w-80 shrink-0 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 space-y-3";
        box.innerHTML = `
          <div class="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600"></i>
            <span>Likely Eligible for Free Legal Aid</span>
          </div>
          <p class="text-xs text-emerald-900 leading-relaxed">Based on your selection (${checked.length} ${checked.length === 1 ? "criterion" : "criteria"}), you qualify under <strong>Section 12 of the Legal Services Authorities Act, 1987</strong>.</p>
          <div class="space-y-1.5 text-xs text-emerald-900 pt-1">
            <div>1. Call <strong>15100</strong> (NALSA Toll-Free)</div>
            <div>2. Apply online at <a href="https://nalsa.gov.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold">nalsa.gov.in</a></div>
            <div>3. In Karnataka: <a href="https://karnataka.nalsa.gov.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold">karnataka.nalsa.gov.in</a> (080-22111730)</div>
          </div>
        `;
      }
      lucide.createIcons();
    }

    document.querySelectorAll(".elig-check").forEach(cb => cb.addEventListener("change", updateEligibility));

    // ==================== RENDER LAWS ====================
    function renderLaws() {
      const grid = document.getElementById("lawsGrid");
      const filtered = LAWS_DATA.filter(item => {
        const matchCat = lawCategory === "All" || item.category === lawCategory;
        const q = lawQuery.trim().toLowerCase();
        const matchQ = !q || item.title.toLowerCase().includes(q) || item.citation.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">No matching laws or rights found. Try clearing your search.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <article class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#0f2942] hover:shadow-md transition">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">${item.badge}</span>
              <span class="text-[11px] text-slate-400 font-medium">${item.category}</span>
            </div>
            <h3 class="text-base font-bold text-[#0f2942]">${item.title}</h3>
            <p class="text-xs font-medium text-slate-500">${item.citation}</p>
            <p class="text-xs text-slate-600 leading-relaxed">${item.summary}</p>
          </div>
          <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
            <span class="text-[11px] font-semibold text-slate-700 truncate">${item.helpline}</span>
            <button type="button" data-item-id="${item.id}" data-item-type="law" class="open-detail-btn text-xs font-semibold text-[#0f2942] hover:text-amber-600 inline-flex items-center gap-1 shrink-0">
              <span>View Details</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `).join("");

      grid.querySelectorAll(".open-detail-btn").forEach(btn => {
        btn.addEventListener("click", () => openDetailModal(btn.dataset.itemId, "law"));
      });
      lucide.createIcons();
    }

    // ==================== RENDER ARTICLES ====================
    function renderArticles() {
      const grid = document.getElementById("articlesGrid");
      const q = articleQuery.trim().toLowerCase();
      const filtered = ARTICLES_DATA.filter(a => !q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q) || a.badge.toLowerCase().includes(q));

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">No matching articles found.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(a => `
        <article class="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4 hover:border-[#0f2942] hover:shadow-md transition">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">${a.badge}</span>
              <span class="text-[11px] text-slate-400 font-medium">${a.readTime}</span>
            </div>
            <h3 class="text-lg font-bold text-[#0f2942]">${a.title}</h3>
            <p class="text-xs text-slate-500 font-medium">${a.citation}</p>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${a.summary}</p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span class="text-[11px] font-semibold text-slate-700">${a.helpline}</span>
            <button type="button" data-item-id="${a.id}" data-item-type="article" class="open-article-btn text-xs font-semibold text-[#0f2942] hover:text-amber-600 inline-flex items-center gap-1">
              <span>Read Article</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `).join("");

      grid.querySelectorAll(".open-article-btn").forEach(btn => {
        btn.addEventListener("click", () => openDetailModal(btn.dataset.itemId, "article"));
      });
      lucide.createIcons();
    }

    document.getElementById("articleSearch").addEventListener("input", e => {
      articleQuery = e.target.value;
      renderArticles();
    });

    function openDetailModal(id, type) {
      const sourceList = type === "article" ? ARTICLES_DATA : LAWS_DATA;
      const item = sourceList.find(l => l.id === id);
      if (!item) return;
      document.getElementById("modalBadge").textContent = item.badge;
      document.getElementById("modalTitle").textContent = item.title;
      document.getElementById("modalCitation").textContent = item.citation;
      document.getElementById("modalSummary").textContent = item.summary;
      document.getElementById("modalPoints").innerHTML = item.points.map(p => `<li>${p}</li>`).join("");
      document.getElementById("modalHelpline").textContent = item.helpline;
      document.getElementById("modalLink").href = item.sourceUrl;
      document.getElementById("lawModal").classList.remove("hidden");
      lucide.createIcons();
    }

    document.getElementById("closeModalBtn").addEventListener("click", () => {
      document.getElementById("lawModal").classList.add("hidden");
    });
    document.getElementById("lawModal").addEventListener("click", e => {
      if (e.target.id === "lawModal") document.getElementById("lawModal").classList.add("hidden");
    });

    document.querySelectorAll(".law-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        lawCategory = btn.dataset.cat;
        document.querySelectorAll(".law-cat-btn").forEach(b => {
          const active = b.dataset.cat === lawCategory;
          b.className = active
            ? "law-cat-btn bg-[#0f2942] text-white px-3.5 py-1.5 rounded-full text-xs font-semibold transition"
            : "law-cat-btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 px-3.5 py-1.5 rounded-full text-xs font-semibold transition";
        });
        renderLaws();
      });
    });
    document.getElementById("lawSearch").addEventListener("input", e => {
      lawQuery = e.target.value;
      renderLaws();
    });

    // ==================== LEGAL AID REQUEST FORM ====================
    function renderRequests() {
      const list = document.getElementById("requestsList");
      document.getElementById("reqCountBadge").textContent = String(aidRequests.length);
      if (aidRequests.length === 0) {
        list.innerHTML = `<div class="text-center py-8 text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">No requests submitted yet. Use the form on the left to log a legal aid request.</div>`;
        return;
      }
      list.innerHTML = aidRequests.map(r => `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-[#0f2942]">${escapeHtml(r.category)}</span>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">${escapeHtml(r.status)}</span>
          </div>
          <p class="text-xs text-slate-700">${escapeHtml(r.summary)}</p>
          <div class="text-[11px] text-slate-500 flex flex-wrap justify-between gap-1 pt-1">
            <span>${escapeHtml(r.authority)}</span>
            <span>${escapeHtml(r.date)}</span>
          </div>
        </div>
      `).join("");
    }

    document.getElementById("aidRequestForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("reqName").value.trim();
      const phone = document.getElementById("reqPhone").value.trim();
      const category = document.getElementById("reqCategory").value;
      const authority = document.getElementById("reqAuthority").value;
      const summary = document.getElementById("reqSummary").value.trim();
      if (!name || !phone || !summary) return;

      const newReq = {
        id: "REQ-" + Date.now().toString().slice(-5),
        name,
        phone,
        category,
        authority,
        summary,
        status: "Submitted (Local Tracker)",
        date: new Date().toLocaleDateString("en-IN")
      };
      aidRequests.unshift(newReq);
      try { localStorage.setItem("legalAidRequests", JSON.stringify(aidRequests)); } catch (err) {}
      e.target.reset();
      renderRequests();
      showToast("Legal aid request saved (" + newReq.id + ")");
    });

    // ==================== RENDER WEBSITES ====================
    function renderWebsites() {
      const grid = document.getElementById("websitesGrid");
      const filtered = WEBSITES_DATA.filter(item => {
        const matchCat = siteCategory === "All" || item.category === siteCategory;
        const q = siteQuery.trim().toLowerCase();
        const matchQ = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.url.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">No matching portals found.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(site => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-[#0f2942] hover:shadow-md transition">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${site.badge}</span>
              <span class="text-[11px] text-slate-400">${site.category}</span>
            </div>
            <h3 class="text-base font-bold text-[#0f2942]">${site.name}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${site.description}</p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
            <span class="text-[11px] text-slate-400 truncate">${site.url}</span>
            <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#0f2942] hover:bg-[#1a3e63] text-white px-3.5 py-1.5 rounded-lg transition shrink-0">
              <span>Visit Portal</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      `).join("");
      lucide.createIcons();
    }

    document.querySelectorAll(".site-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        siteCategory = btn.dataset.cat;
        document.querySelectorAll(".site-cat-btn").forEach(b => {
          const active = b.dataset.cat === siteCategory;
          b.className = active
            ? "site-cat-btn bg-[#0f2942] text-white px-3.5 py-1.5 rounded-full text-xs font-semibold transition"
            : "site-cat-btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 px-3.5 py-1.5 rounded-full text-xs font-semibold transition";
        });
        renderWebsites();
      });
    });
    document.getElementById("siteSearch").addEventListener("input", e => {
      siteQuery = e.target.value;
      renderWebsites();
    });

    // ==================== RENDER HELPLINES ====================
    function renderHelplines() {
      const grid = document.getElementById("helplinesGrid");
      const filtered = HELPLINES_DATA.filter(item => {
        const matchCat = helplineCategory === "All" || item.category === helplineCategory;
        const q = helplineQuery.trim().toLowerCase();
        const matchQ = !q || item.number.toLowerCase().includes(q) || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">No matching helpline numbers found.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(h => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:shadow-md transition">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-2xl font-extrabold text-[#0f2942] tracking-tight">${h.number}</span>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${h.category === "Emergency" ? "bg-red-100 text-red-700" : "bg-blue-50 text-blue-700"}">${h.availability}</span>
            </div>
            <h3 class="text-sm font-bold text-slate-900">${h.name}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${h.desc}</p>
          </div>
          <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
            <a href="tel:${h.number.replace(/[^0-9+]/g, '')}" class="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#0f2942] hover:bg-[#1a3e63] text-white py-2 rounded-lg transition">
              <i data-lucide="phone" class="w-3.5 h-3.5"></i>
              <span>Call Now</span>
            </a>
            <button type="button" data-num="${h.number}" class="copy-helpline-btn inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-lg transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              <span>Copy</span>
            </button>
          </div>
        </div>
      `).join("");

      grid.querySelectorAll(".copy-helpline-btn").forEach(btn => {
        btn.addEventListener("click", () => copyText(btn.dataset.num, `Copied helpline ${btn.dataset.num}`));
      });
      lucide.createIcons();
    }

    document.querySelectorAll(".help-cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        helplineCategory = btn.dataset.cat;
        document.querySelectorAll(".help-cat-btn").forEach(b => {
          const active = b.dataset.cat === helplineCategory;
          b.className = active
            ? "help-cat-btn bg-[#0f2942] text-white px-3.5 py-1.5 rounded-full text-xs font-semibold transition"
            : "help-cat-btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 px-3.5 py-1.5 rounded-full text-xs font-semibold transition";
        });
        renderHelplines();
      });
    });
    document.getElementById("helplineSearch").addEventListener("input", e => {
      helplineQuery = e.target.value;
      renderHelplines();
    });

    // ==================== AI LEGAL AWARENESS CHATBOT ====================
    const KNOWLEDGE_BASE = [
      {
        keywords: ["free lawyer", "legal aid", "nalsa", "kslsa", "bengaluru", "lawyer", "afford", "39a", "section 12"],
        title: "Free Legal Aid (Article 39A & NALSA)",
        body: "Under Section 12 of the Legal Services Authorities Act, 1987, free legal representation is guaranteed for women, children, SC/ST members, persons with disabilities, industrial workmen, victims of trafficking/disasters, persons in custody, and individuals below the State income ceiling (or ₹5 Lakh for Supreme Court matters).",
        steps: [
          "Dial <strong>15100</strong> (NALSA Toll-Free Helpline, available in 10 Indian languages) to speak with a panel lawyer.",
          "Apply online at <a href='https://nalsa.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>nalsa.gov.in</a> or email <code>nalsa-dla@nic.in</code>.",
          "In Karnataka / Bengaluru, contact KSLSA at <a href='https://karnataka.nalsa.gov.in/contact-us/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>karnataka.nalsa.gov.in</a> or call <strong>080-22111730</strong> (Nyaya Degula Building, H. Siddaiah Road, Bengaluru)."
        ]
      },
      {
        keywords: ["arrest", "police", "fir", "zero fir", "detain", "custody", "bail", "magistrate", "article 22"],
        title: "Arrest Rights & Zero FIR (Article 22)",
        body: "Article 22 of the Constitution of India protects anyone arrested or detained from arbitrary police action. Additionally, police cannot refuse to register an FIR for a cognizable offence based on jurisdiction (Zero FIR).",
        steps: [
          "You have the right to be informed of the <strong>grounds of arrest</strong> immediately.",
          "You have the right to <strong>consult and be defended by a legal practitioner</strong> of your choice (or request free legal aid via <strong>15100</strong>).",
          "You must be produced before the nearest Magistrate within <strong>24 hours</strong> of arrest (excluding travel time).",
          "For immediate police emergency, dial <strong>112</strong>."
        ]
      },
      {
        keywords: ["upi", "cyber", "fraud", "scam", "bank", "hack", "phishing", "online", "money", "1930"],
        title: "Cyber Fraud & Financial Scam Response (1930)",
        body: "If money was fraudulently debited via UPI, card, or net banking, acting within the first hour ('Golden Hour') maximizes the chance of freezing the funds before withdrawal.",
        steps: [
          "Call <strong>1930</strong> immediately (National Cyber Crime Helpline under I4C, Ministry of Home Affairs).",
          "Register your complaint at <a href='https://cybercrime.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>cybercrime.gov.in</a> with the UTR/transaction ID, date, amount, and screenshots.",
          "Notify your bank or payment app immediately and save the acknowledgement number."
        ]
      },
      {
        keywords: ["consumer", "refund", "product", "defective", "ecommerce", "service", "1915", "delivery", "company"],
        title: "Consumer Grievance Redressal (1915)",
        body: "For defective products, denied refunds, banking/telecom issues, or e-commerce disputes, you can lodge a formal grievance before approaching a Consumer Commission.",
        steps: [
          "Call the National Consumer Helpline at <strong>1915</strong>.",
          "Register your complaint online at <a href='https://consumerhelpline.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>consumerhelpline.gov.in</a>.",
          "Keep invoices, order IDs, payment receipts, and support chat/email logs ready."
        ]
      },
      {
        keywords: ["woman", "women", "domestic", "violence", "harassment", "abuse", "dowry", "child", "181", "1098", "ncw"],
        title: "Women & Child Protection Helplines",
        body: "Women and children are automatically eligible for free legal aid under Section 12 of the Legal Services Authorities Act, 1987, alongside 24x7 emergency support.",
        steps: [
          "Women Helpline: Dial <strong>181</strong> (24x7) or NCW Helpline <strong>7827170170</strong>.",
          "Child Helpline: Dial <strong>1098</strong> (Childline, 24x7) for any child in danger or distress.",
          "Immediate Police/Medical Emergency: Dial <strong>112</strong>.",
          "For free legal representation, call <strong>15100</strong> or visit <a href='https://nalsa.gov.in/womens-assistance/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>nalsa.gov.in/womens-assistance</a>."
        ]
      },
      {
        keywords: ["senior", "elder", "parent", "parents", "maintenance", "pension", "14567"],
        title: "Senior Citizens Maintenance & Welfare (14567)",
        body: "Under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007, parents and senior citizens who cannot maintain themselves can claim monthly maintenance (capped at ₹10,000/month under the Act) from their children or relatives.",
        steps: [
          "Apply to the <strong>Maintenance Tribunal</strong> (usually at the SDM's office) — no lawyer is required.",
          "Conditional property transfers can be cancelled if care obligations are broken.",
          "Call <strong>Elderline 14567</strong> for free guidance on pensions, legal rights, and elder abuse."
        ]
      },
      {
        keywords: ["rti", "information", "government", "department", "record", "status"],
        title: "Right to Information (RTI)",
        body: "Indian citizens can request official records, status updates, and public authority information from Central and State Government departments.",
        steps: [
          "File an online RTI request to Central Ministries/Departments at <a href='https://rtionline.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>rtionline.gov.in</a>.",
          "Keep your registration number to track status or submit a First Appeal if no reply is received."
        ]
      },
      {
        keywords: ["case", "court", "status", "ecourt", "ecourts", "hearing", "order", "law", "act", "statute", "constitution"],
        title: "Tracking Court Cases & Reading Official Laws",
        body: "You can check real-time court case statuses, daily orders, and read official Central and State Acts online without visiting court complexes.",
        steps: [
          "Track case status &amp; orders: <a href='https://services.ecourts.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>services.ecourts.gov.in</a>",
          "Read official Central &amp; State Acts: <a href='https://www.indiacode.nic.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>indiacode.nic.in</a>",
          "Pre-litigation legal advice: <a href='https://www.tele-law.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>tele-law.in</a> | Pro bono advocates: <a href='https://probono-doj.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>probono-doj.in</a>"
        ]
      }
    ];

    const WELCOME_MSG = {
      sender: "bot",
      title: "Welcome to Legal Aid & Rights Awareness Assistant",
      body: "Ask me about your Fundamental Rights, how to apply for free legal aid (NALSA / KSLSA), arrest &amp; FIR rights, cyber fraud reporting (1930), consumer complaints (1915), women/child/senior citizen helplines, or RTI filing.",
      steps: [
        "Use the quick prompts below or type your question in plain language.",
        "For urgent emergencies, dial <strong>112</strong>. For free legal aid, dial <strong>15100</strong>."
      ]
    };

    let chatHistory = [WELCOME_MSG];

    function renderChat() {
      const container = document.getElementById("chatMessages");
      container.innerHTML = chatHistory.map((msg, idx) => {
        if (msg.sender === "user") {
          return `
            <div class="flex justify-end">
              <div class="max-w-[85%] sm:max-w-lg bg-[#0f2942] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm shadow-sm">
                ${escapeHtml(msg.text)}
              </div>
            </div>
          `;
        }
        const stepsHtml = msg.steps && msg.steps.length
          ? `<ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 mt-2">${msg.steps.map(s => `<li>${s}</li>`).join("")}</ul>`
          : "";
        return `
          <div class="flex items-start gap-2.5">
            <div class="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5">
              <i data-lucide="scale" class="w-4 h-4"></i>
            </div>
            <div class="max-w-[90%] sm:max-w-2xl bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 shadow-sm space-y-1.5">
              <div class="flex items-center justify-between gap-3">
                <h4 class="text-sm font-bold text-[#0f2942]">${msg.title}</h4>
                <button type="button" data-msg-idx="${idx}" class="copy-bot-btn text-slate-400 hover:text-slate-700 p-1 rounded" title="Copy response" aria-label="Copy response">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${msg.body}</p>
              ${stepsHtml}

            </div>
          </div>
        `;
      }).join("");

      container.querySelectorAll(".copy-bot-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const m = chatHistory[Number(btn.dataset.msgIdx)];
          if (!m) return;
          const plain = `${m.title}\n\n${m.body.replace(/<[^>]+>/g, "")}\n\n${(m.steps || []).map(s => "- " + s.replace(/<[^>]+>/g, "")).join("\n")}`;
          copyText(plain, "Copied assistant response");
        });
      });

      container.scrollTop = container.scrollHeight;
      lucide.createIcons();
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    }

    function matchKnowledge(query) {
      const q = query.toLowerCase();
      let best = null;
      let bestScore = 0;
      for (const entry of KNOWLEDGE_BASE) {
        let score = 0;
        for (const kw of entry.keywords) {
          if (q.includes(kw)) score += kw.length > 4 ? 2 : 1;
        }
        if (score > bestScore) {
          bestScore = score;
          best = entry;
        }
      }
      if (best && bestScore > 0) {
        return { sender: "bot", title: best.title, body: best.body, steps: best.steps };
      }
      return {
        sender: "bot",
        title: "General Legal Aid & Awareness Guidance",
        body: "I can help with Fundamental Rights (Articles 14–32), Free Legal Aid (NALSA / KSLSA), Arrest &amp; FIR rights, Cyber Fraud (1930), Consumer Grievances (1915), Women &amp; Child Helplines (181 / 1098), Senior Citizens (14567), and RTI Online.",
        steps: [
          "For free legal advice on any personal matter, call <strong>15100</strong> (NALSA Toll-Free Helpline) or visit <a href='https://nalsa.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>nalsa.gov.in</a>.",
          "In Karnataka / Bengaluru, contact KSLSA at <strong>080-22111730</strong> (<a href='https://karnataka.nalsa.gov.in/' target='_blank' rel='noopener noreferrer' class='underline text-blue-700 font-semibold'>karnataka.nalsa.gov.in</a>).",
          "Try asking a specific topic such as <em>'rights if arrested'</em>, <em>'UPI fraud'</em>, or <em>'free lawyer'</em>."
        ]
      };
    }

    function sendUserQuery(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      chatHistory.push({ sender: "user", text: trimmed });
      renderChat();

      const container = document.getElementById("chatMessages");
      const typingEl = document.createElement("div");
      typingEl.id = "typingIndicator";
      typingEl.className = "flex items-center gap-2.5";
      typingEl.innerHTML = `
        <div class="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
          <i data-lucide="scale" class="w-4 h-4"></i>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-slate-400 typing-dot"></span>
          <span class="w-2 h-2 rounded-full bg-slate-400 typing-dot"></span>
          <span class="w-2 h-2 rounded-full bg-slate-400 typing-dot"></span>
        </div>
      `;
      container.appendChild(typingEl);
      container.scrollTop = container.scrollHeight;
      lucide.createIcons();

      setTimeout(() => {
        const ind = document.getElementById("typingIndicator");
        if (ind) ind.remove();
        chatHistory.push(matchKnowledge(trimmed));
        renderChat();
      }, 350);
    }

    document.getElementById("chatForm").addEventListener("submit", e => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      const val = input.value;
      input.value = "";
      sendUserQuery(val);
    });

    document.querySelectorAll(".chat-chip").forEach(chip => {
      chip.addEventListener("click", () => sendUserQuery(chip.textContent));
    });

    document.getElementById("clearChatBtn").addEventListener("click", () => {
      chatHistory = [WELCOME_MSG];
      renderChat();
      showToast("Conversation reset");
    });

    // ==================== INITIALIZE ====================
    updateAuthUI();
    renderLaws();
    renderArticles();
    renderRequests();
    renderWebsites();
    renderHelplines();
    renderChat();
    lucide.createIcons();

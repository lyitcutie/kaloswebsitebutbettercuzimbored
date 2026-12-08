/* ==========================================================================
   KALOSPH TRADING GROUP — SAN MATEO ORG CHART DATA & INTERACTIVITY
   Click any department for department details, or any person for role details.
   ========================================================================== */

const BRANCHES = [
  "KALOSPH",
  "SAN MATEO RIZAL",
  "KASIGLAHAN MONTALBAN",
  "TAÑONG MARIKINA",
  "TRADING GROUP"
];

const DEPARTMENTS = {
  PRODUCTION: {
    id: "PRODUCTION",
    kicker: "DEPARTMENT",
    name: "PRODUCTION",
    row: "top",
    themeClass: "dept-panel--production",
    headerThemeClass: "",
    headTitle: "Production Supervisors (Marlon Aresgado & Angeline Arizobal)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Oversees garment cutting, printing, quality assurance, sewing, and branch production operations divided under two supervisory teams.",
    responsibilities: [
      "Manage daily printing, cutting (tabas), transmittal, and sewing schedules.",
      "Enforce quality assurance standards and coordinate branch production workflows.",
      "Ensure timely order fulfillment for KALOSPH sportswear and trading group operations."
    ]
  },
  MARKETING: {
    id: "MARKETING",
    kicker: "DEPARTMENT",
    name: "MARKETING",
    row: "top",
    themeClass: "dept-panel--marketing",
    headerThemeClass: "",
    headTitle: "Marketing Head (Lloyd Espineli)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Leads brand promotion, campaign execution, and customer engagement across KALOSPH trading group branches.",
    responsibilities: [
      "Plan and execute promotional campaigns and brand visibility initiatives.",
      "Coordinate marketing outreach and support product launches across branches.",
      "Collaborate with Admin and Production on campaign timelines and deliverables."
    ]
  },
  ADMIN: {
    id: "ADMIN",
    kicker: "DEPARTMENT",
    name: "ADMIN",
    row: "top",
    themeClass: "dept-panel--admin",
    headerThemeClass: "",
    headTitle: "Admin Head (Gabriella Mae Dumas)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Handles administrative coordination, sales administration, graphic design, and social/page administration under the Admin Head.",
    responsibilities: [
      "Oversee sales administration, order records, and daily office coordination.",
      "Manage graphic artists and page admins for visual assets and online pages.",
      "Maintain smooth communication between management, departments, and clients."
    ]
  },
  AUDIT: {
    id: "AUDIT",
    kicker: "DEPARTMENT",
    name: "AUDIT",
    row: "bottom",
    themeClass: "dept-panel--audit",
    headerThemeClass: "header--audit",
    headTitle: "Internal Auditor (Rogelio Vilaga)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Conducts internal financial and operational audits to verify compliance, accuracy, and accountability across the group.",
    responsibilities: [
      "Review financial records, inventories, and operational transactions.",
      "Identify discrepancies, control gaps, and compliance risks.",
      "Submit audit findings and recommendations to top management."
    ]
  },
  "HUMAN RESOURCES": {
    id: "HUMAN RESOURCES",
    kicker: "DEPARTMENT",
    name: "HUMAN RESOURCES",
    row: "bottom",
    themeClass: "dept-panel--hr",
    headerThemeClass: "header--hr",
    headTitle: "HR Admin (Emily Rose Junio)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Manages employee records, attendance/personnel administration, and workforce support across KALOSPH Trading Group.",
    responsibilities: [
      "Maintain employee files, onboarding records, and HR documentation.",
      "Support staff attendance, policies, and workplace coordination.",
      "Assist leadership and department heads with personnel matters."
    ]
  }
};

const PEOPLE = [
  // Executive Leadership
  {
    id: "jinky-derpo",
    name: "Jinky M. Derpo",
    role: "OWNER",
    department: null,
    tier: "owner",
    reportsTo: null,
    branch: "San Mateo (Main)",
    summary:
      "Owner of KALOSPH Trading Group — San Mateo, setting overarching vision, governance, and business direction.",
    responsibilities: [
      "Provide executive ownership and strategic direction for KALOSPH Trading Group.",
      "Approve major business decisions, expansions, and organizational policies.",
      "Oversee General Manager and overall group performance."
    ]
  },
  {
    id: "lawrence-derpo",
    name: "Lawrence C. Derpo",
    role: "GENERAL MANAGER",
    department: null,
    tier: "gm",
    reportsTo: "jinky-derpo",
    branch: "San Mateo / All Branches",
    summary:
      "General Manager overseeing day-to-day operations across Production, Marketing, Admin, Audit, and Human Resources.",
    responsibilities: [
      "Direct overall daily operations across all departments and branches.",
      "Align department heads and supervisors with company targets and standards.",
      "Report operational status and key metrics to the Owner."
    ]
  },

  // PRODUCTION — Branch A: Supervisor (Marlon Aresgado)
  {
    id: "marlon-aresgado",
    name: "Marlon Aresgado",
    role: "SUPERVISOR",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "supervisor",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / Production",
    summary:
      "Production Supervisor leading printing, quality assurance, branch coordination, and sewing operations.",
    responsibilities: [
      "Supervise printer operator, quality assurance, branch coordinator, and seamstresses.",
      "Ensure print accuracy, fabric quality, and sewing workmanship meet standards.",
      "Coordinate production output and schedules with management."
    ]
  },
  {
    id: "anthony-kidies-chavez",
    name: "ANTHONY KIDIES CHAVEZ",
    role: "PRINTER OPERATOR",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Operates and maintains printing equipment to produce accurate prints for orders and sportswear.",
    responsibilities: [
      "Set up, calibrate, and operate printing machines for production runs.",
      "Check print alignment, color consistency, and material readiness.",
      "Perform routine printer care and report maintenance needs."
    ]
  },
  {
    id: "joshua-banajos",
    name: "JOSHUA BANAJOS",
    role: "STAFF",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Production staff member supporting daily operational and floor tasks under Supervisor Marlon Aresgado.",
    responsibilities: [
      "Assist with daily production floor tasks, sorting, and handling.",
      "Follow supervisor instructions and safety/quality standards.",
      "Support timely completion of daily production goals."
    ]
  },
  {
    id: "edelson-alfano",
    name: "EDELSON ALFANO",
    role: "STAFF",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Production staff member supporting material handling, workflow tasks, and daily operations.",
    responsibilities: [
      "Carry out assigned production and floor support duties.",
      "Maintain accuracy and care when handling materials and orders.",
      "Coordinate with team members to meet daily targets."
    ]
  },
  {
    id: "rayboy-adora",
    name: "RAYBOY ADORA",
    role: "STAFF",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Production staff member supporting daily production tasks and floor operations.",
    responsibilities: [
      "Perform assigned production tasks efficiently and reliably.",
      "Support order preparation, sorting, and floor movement.",
      "Uphold workplace standards under Supervisor II."
    ]
  },
  {
    id: "mike-bilason",
    name: "MIKE BILASON",
    role: "SEAMSTRESS",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Handles sewing and garment construction tasks for orders and sportswear production.",
    responsibilities: [
      "Sew and assemble garment panels according to specifications.",
      "Maintain neat seams, durability, and consistent sizing.",
      "Coordinate with quality assurance and supervisors on daily quotas."
    ]
  },
  {
    id: "leo-dolovino",
    name: "LEO DOLOVINO",
    role: "SEAMSTRESS",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Performs sewing, finishing, and garment assembly for production orders.",
    responsibilities: [
      "Execute sewing and finishing operations on scheduled batches.",
      "Follow pattern and construction guidelines accurately.",
      "Keep sewing station organized and equipment in good working order."
    ]
  },
  {
    id: "anthony-garcia",
    name: "ANTHONY GARCIA",
    role: "SEAMSTRESS",
    department: "PRODUCTION",
    prodGroup: "sup1",
    tier: "staff",
    reportsTo: "marlon-aresgado",
    branch: "San Mateo / Production",
    summary:
      "Contributes to garment stitching, assembly, and finishing under Production Supervisor Marlon Aresgado.",
    responsibilities: [
      "Complete assigned sewing tasks accurately and on schedule.",
      "Verify stitch quality and garment alignment during assembly.",
      "Support smooth production flow with fellow team members."
    ]
  },

  // PRODUCTION — Branch B: Supervisor II (Angeline Arizobal)
  {
    id: "angeline-arizobal",
    name: "Angeline Arizobal",
    role: "SUPERVISOR II",
    department: "PRODUCTION",
    prodGroup: "sup2",
    tier: "supervisor",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / Production",
    summary:
      "Production Supervisor II overseeing cutting (tabas), transmittal, and production staff operations.",
    responsibilities: [
      "Supervise tabas/transmittal and assigned production staff.",
      "Ensure accurate cutting layouts, material tracking, and transmittals.",
      "Coordinate daily workflow targets with leadership."
    ]
  },
  {
    id: "judy-ann-gavino",
    name: "JUDY ANN GAVINO",
    role: "TABAS/TRANSMITAL",
    department: "PRODUCTION",
    prodGroup: "sup2",
    tier: "staff",
    reportsTo: "angeline-arizobal",
    branch: "San Mateo / Production",
    summary:
      "Handles fabric cutting (tabas) and transmittal documentation/handovers for production batches.",
    responsibilities: [
      "Perform cutting (tabas) accurately per order and size specifications.",
      "Prepare and track transmittals for incoming and outgoing materials.",
      "Keep cut pieces and transmittal logs organized."
    ]
  },
  {
    id: "jervie-beltran",
    name: "JERVIE BELTRAN",
    role: "Q.A/BRANCH COORDINATOR",
    department: "PRODUCTION",
    prodGroup: "sup2",
    tier: "staff",
    reportsTo: "angeline-arizobal",
    branch: "San Mateo / Branches",
    summary:
      "Handles quality assurance checks and coordinates operational items between production and branches.",
    responsibilities: [
      "Inspect materials and finished items for quality assurance compliance.",
      "Coordinate transfers, schedules, and updates across branches.",
      "Flag defects or bottlenecks early to prevent delays."
    ]
  },
  {
    id: "imelda-vilaga",
    name: "IMELDA VILAGA",
    role: "QUALITY ASSURANCE",
    department: "PRODUCTION",
    prodGroup: "sup2",
    tier: "staff",
    reportsTo: "angeline-arizobal",
    branch: "San Mateo / Production",
    summary:
      "Performs quality assurance inspections to verify that garments and outputs meet standards before release.",
    responsibilities: [
      "Check stitching, print placement, sizing, and overall finish.",
      "Separate rejects or items needing rework for correction.",
      "Help maintain consistent quality standards across production batches."
    ]
  },

  // MARKETING DEPARTMENT
  {
    id: "lloyd-espineli",
    name: "Lloyd Espineli",
    role: "MARKETING HEAD",
    department: "MARKETING",
    tier: "head",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / Marketing",
    summary:
      "Heads the Marketing Department, guiding promotional strategy, campaigns, and marketing staff.",
    responsibilities: [
      "Lead marketing planning, promotions, and campaign execution.",
      "Supervise and guide Marketing Staff on daily initiatives.",
      "Align marketing activities with trading group and branch goals."
    ]
  },
 {
    id: "trixie-allyza-barja",
    name: "Trixie Allyza Barja",
    role: "MARKETING STAFF",
    department: "MARKETING",
    tier: "staff",
    reportsTo: "lloyd-espineli",
    branch: "San Mateo / Marketing",
    summary:
      "Supports marketing execution, campaign coordination, and promotional activities under the Marketing Head.",
    responsibilities: [
      "Assist in planning and rolling out marketing promotions.",
      "Track campaign tasks, outreach, and promotional materials.",
      "Coordinate with team members on marketing schedules."
    ]
  },
  {
    id: "ma-theresa-franchesca-licup",
    name: "Ma. Theresa Franchesca Licup",
    role: "MARKETING STAFF",
    department: "MARKETING",
    tier: "staff",
    reportsTo: "lloyd-espineli",
    branch: "San Mateo / Marketing",
    summary:
      "duo sila ni trixie kapag mag kasama unstopable",
    responsibilities: [
      "Assist in planning and rolling out marketing promotions.",
      "Track campaign tasks, outreach, and promotional materials.",
      "Coordinate with team members on marketing schedules."
    ]
},

  // ADMIN DEPARTMENT (Includes Sales Admins, Graphic Artists, and Page Admins under Admin Head)
  {
    id: "gabriella-mae-dumas",
    name: "Gabriella Mae Dumas",
    role: "ADMIN HEAD",
    department: "ADMIN",
    tier: "head",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / Admin",
    summary:
      "Heads the Admin Department, supervising Sales Admins, Graphic Artists, and Page Admins.",
    responsibilities: [
      "Lead administrative operations, sales admin workflows, and team coordination.",
      "Oversee Graphic Artists and Page Admins under the Admin Department.",
      "Ensure smooth daily reporting and cross-department support."
    ]
  },
  {
    id: "airish-ann-camba",
    name: "Airish Ann Camba",
    role: "SALES ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Sales Administrator managing sales order processing, client records, and sales coordination.",
    responsibilities: [
      "Process and track sales orders and customer inquiries.",
      "Maintain accurate sales records and transaction updates.",
      "Coordinate with Production and Admin for order fulfillment."
    ]
  },
  {
    id: "ferlyn-gumangcan",
    name: "Ferlyn Gumangcan",
    role: "SALES ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Sales Administrator handling client order details, documentation, and sales support.",
    responsibilities: [
      "Assist clients with order details, confirmations, and updates.",
      "Record and organize sales documentation accurately.",
      "Support smooth sales-to-production handoffs."
    ]
  },
  {
    id: "jasmine-compania",
    name: "Jasmine Compania",
    role: "SALES ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Sales Administrator supporting order tracking, customer communication, and admin records.",
    responsibilities: [
      "Manage sales order logs and customer follow-ups.",
      "Coordinate schedules and specifications with teams.",
      "Keep sales administration organized and up to date."
    ]
  },
  {
    id: "erika-marcos",
    name: "Erika Marcos",
    role: "SALES ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Sales Administrator handling sales records, client coordination, and order follow-through.",
    responsibilities: [
      "Process customer orders and maintain sales tracking sheets.",
      "Communicate order status and requirements clearly.",
      "Support Admin Head and sales operations daily."
    ]
  },
  {
    id: "ryan-ramos",
    name: "Ryan Ramos",
    role: "GRAPHIC ARTIST",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Graphic Artist under the Admin Department creating layouts, mockups, and visual designs.",
    responsibilities: [
      "Create clean graphic designs, layouts, and visual mockups.",
      "Apply brand colors, typography, and client specifications accurately.",
      "Deliver print- and digital-ready artwork on schedule."
    ]
  },
  {
    id: "austin-nikko-rey",
    name: "Austin Nikko Rey",
    role: "GRAPHIC ARTIST",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Graphic Artist under the Admin Department producing visual creatives, mockups, and design assets.",
    responsibilities: [
      "Design visual assets, mockups, and promotional graphics.",
      "Collaborate on revisions to match brand and client standards.",
      "Prepare organized design files for production and pages."
    ]
  },
  {
    id: "jeline-aresgado",
    name: "Jeline Aresgado",
    role: "PAGE ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Page Administrator under the Admin Department managing official page posts, inquiries, and updates.",
    responsibilities: [
      "Manage and publish updates on official pages under Admin.",
      "Respond promptly to messages and inquiries from followers/clients.",
      "Coordinate posts and announcements with the team."
    ]
  },
  {
    id: "angel-inguito",
    name: "Angel Inguito",
    role: "PAGE ADMIN",
    department: "ADMIN",
    tier: "staff",
    reportsTo: "gabriella-mae-dumas",
    branch: "San Mateo / Admin",
    summary:
      "Page Administrator under the Admin Department handling page content, engagement, and inquiry support.",
    responsibilities: [
      "Maintain active page presence and timely post scheduling.",
      "Assist inquiries and direct order/support concerns properly.",
      "Keep page activity aligned with company standards."
    ]
  },

  // AUDIT DEPARTMENT
  {
    id: "rogelio-vilaga",
    name: "Rogelio Vilaga",
    role: "INTERNAL AUDITOR",
    department: "AUDIT",
    tier: "head",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / Audit",
    summary:
      "Internal Auditor responsible for independent auditing, verification, and internal controls.",
    responsibilities: [
      "Conduct internal audits across departments and branch operations.",
      "Verify financial, stock, and operational records for accuracy.",
      "Report audit observations and control improvements to leadership."
    ]
  },

  // HUMAN RESOURCES DEPARTMENT
  {
    id: "emily-rose-junio",
    name: "Emily Rose Junio",
    role: "HR ADMIN",
    department: "HUMAN RESOURCES",
    tier: "head",
    reportsTo: "lawrence-derpo",
    branch: "San Mateo / HR",
    summary:
      "HR Administrator managing human resources records, staff administration, and HR processes.",
    responsibilities: [
      "Maintain employee records, onboarding files, and HR documentation.",
      "Coordinate HR administration, attendance, and staff support.",
      "Assist management and employees with HR policies and requests."
    ]
  }
];

// State
const state = {
  search: "",
  department: "ALL",
  collapsedDepts: new Set()
};

// DOM Elements
const orgChartRoot = document.getElementById("orgChartRoot");
const orgSearch = document.getElementById("orgSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const deptFilter = document.getElementById("deptFilter");
const expandAllBtn = document.getElementById("expandAllBtn");
const collapseAllBtn = document.getElementById("collapseAllBtn");

const detailBackdrop = document.getElementById("detailBackdrop");
const detailModal = document.getElementById("detailModal");
const detailModalHeader = detailModal.querySelector(".detail-modal-header");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalBody = document.getElementById("modalBody");

function getPersonById(id) {
  return PEOPLE.find((p) => p.id === id) || null;
}

function getDirectReports(personId) {
  return PEOPLE.filter((p) => p.reportsTo === personId);
}

function getDepartmentMembers(deptId) {
  return PEOPLE.filter((p) => p.department === deptId);
}

function createPersonCard(person, extraClasses = []) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = ["person-card", `person-card--${person.tier}`, ...extraClasses]
    .filter(Boolean)
    .join(" ");
  btn.dataset.personId = person.id;
  btn.setAttribute("aria-label", `${person.name}, ${person.role}. Click for details.`);

  const directReports = getDirectReports(person.id);
  const subtagText =
    directReports.length > 0
      ? `${directReports.length} direct ${directReports.length === 1 ? "report" : "reports"}`
      : person.department || "Executive";

  btn.innerHTML = `
    <span class="person-role">${escapeHtml(person.role)}</span>
    <span class="person-name">${escapeHtml(person.name)}</span>
    <span class="person-subtag">${escapeHtml(subtagText)}</span>
  `;

  btn.addEventListener("click", () => openPersonModal(person.id));
  return btn;
}

function createArrow(compact = false) {
  const arrow = document.createElement("div");
  arrow.className = compact ? "arrow-down compact-arrow" : "arrow-down";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↓";
  return arrow;
}

function buildDepartmentPanel(deptId) {
  const dept = DEPARTMENTS[deptId];
  const panel = document.createElement("section");
  panel.className = `dept-panel ${dept.themeClass}`;
  panel.dataset.deptId = dept.id;

  if (state.collapsedDepts.has(dept.id)) {
    panel.classList.add("collapsed");
  }

  const headerBtn = document.createElement("button");
  headerBtn.type = "button";
  headerBtn.className = "dept-header-btn";
  headerBtn.setAttribute("aria-label", `${dept.kicker} ${dept.name}. Click to view department details.`);
  headerBtn.innerHTML = `
    <span class="dept-kicker">${escapeHtml(dept.kicker)}</span>
    <span class="dept-name">${escapeHtml(dept.name)}</span>
    <span class="dept-hint">Click for Department Details</span>
  `;
  headerBtn.addEventListener("click", () => openDepartmentModal(dept.id));

  const body = document.createElement("div");
  body.className = "dept-body";

  if (deptId === "PRODUCTION") {
    // Two side-by-side supervisory branches under Production:
    // Left: SUPERVISOR (Marlon Aresgado) + his direct reports
    // Right: SUPERVISOR II (Angeline Arizobal) + her direct reports
    const branchesWrap = document.createElement("div");
    branchesWrap.className = "production-branches";

    const sup1Branch = document.createElement("div");
    sup1Branch.className = "sub-branch";
    const sup1 = getPersonById("marlon-aresgado");
    sup1Branch.appendChild(createPersonCard(sup1));
    getDirectReports(sup1.id).forEach((member) => {
      sup1Branch.appendChild(createArrow(true));
      sup1Branch.appendChild(createPersonCard(member));
    });

    const sup2Branch = document.createElement("div");
    sup2Branch.className = "sub-branch";
    const sup2 = getPersonById("angeline-arizobal");
    sup2Branch.appendChild(createPersonCard(sup2));
    getDirectReports(sup2.id).forEach((member) => {
      sup2Branch.appendChild(createArrow(true));
      sup2Branch.appendChild(createPersonCard(member));
    });

    branchesWrap.appendChild(sup1Branch);
    branchesWrap.appendChild(sup2Branch);
    body.appendChild(branchesWrap);
  } else if (deptId === "MARKETING") {
    const head = getPersonById("lloyd-espineli");
    body.appendChild(createPersonCard(head));
    getDirectReports(head.id).forEach((member) => {
      body.appendChild(createArrow(true));
      body.appendChild(createPersonCard(member));
    });
  } else if (deptId === "ADMIN") {
    const head = getPersonById("gabriella-mae-dumas");
    body.appendChild(createPersonCard(head));
    getDirectReports(head.id).forEach((member) => {
      body.appendChild(createArrow(true));
      body.appendChild(createPersonCard(member));
    });
  } else if (deptId === "AUDIT") {
    const auditor = getPersonById("rogelio-vilaga");
    body.appendChild(createPersonCard(auditor));
  } else if (deptId === "HUMAN RESOURCES") {
    const hrAdmin = getPersonById("emily-rose-junio");
    body.appendChild(createPersonCard(hrAdmin));
  }

  panel.appendChild(headerBtn);
  panel.appendChild(body);
  return panel;
}

function renderOrgChart() {
  orgChartRoot.innerHTML = "";

  const selectedDept = state.department;
  const showExec = selectedDept === "ALL";

  if (showExec) {
    const execTier = document.createElement("div");
    execTier.className = "exec-tier";

    const owner = getPersonById("jinky-derpo");
    const gm = getPersonById("lawrence-derpo");

    execTier.appendChild(createPersonCard(owner, ["person-card--exec"]));
    execTier.appendChild(createArrow(false));
    execTier.appendChild(createPersonCard(gm, ["person-card--exec"]));
    execTier.appendChild(createArrow(false));

    orgChartRoot.appendChild(execTier);
  }

  const topDeptIds = ["PRODUCTION", "MARKETING", "ADMIN"].filter(
    (id) => selectedDept === "ALL" || selectedDept === id
  );

  if (topDeptIds.length > 0) {
    const topGrid = document.createElement("div");
    topGrid.className = "top-depts-grid";
    topDeptIds.forEach((id) => topGrid.appendChild(buildDepartmentPanel(id)));
    orgChartRoot.appendChild(topGrid);
  }

  const bottomDeptIds = ["AUDIT", "HUMAN RESOURCES"].filter(
    (id) => selectedDept === "ALL" || selectedDept === id
  );

  if (bottomDeptIds.length > 0) {
    const gmConnector = document.createElement("div");
    gmConnector.className = "gm-direct-branch";
    gmConnector.innerHTML = `<div class="gm-direct-label">DIRECTLY UNDER GENERAL MANAGER (LAWRENCE C. DERPO)</div>`;
    gmConnector.appendChild(createArrow(false));
    orgChartRoot.appendChild(gmConnector);

    const bottomGrid = document.createElement("div");
    bottomGrid.className = "bottom-depts-grid";
    bottomDeptIds.forEach((id) => bottomGrid.appendChild(buildDepartmentPanel(id)));
    orgChartRoot.appendChild(bottomGrid);
  }

  applySearchHighlight();
}

function applySearchHighlight() {
  const query = state.search.trim().toLowerCase();
  const cards = orgChartRoot.querySelectorAll(".person-card");

  if (!query) {
    cards.forEach((card) => {
      card.classList.remove("is-match", "is-dimmed");
    });
    return;
  }

  let matchCount = 0;

  cards.forEach((card) => {
    const person = getPersonById(card.dataset.personId);
    if (!person) return;

    const haystack = [
      person.name,
      person.role,
      person.department || "Executive",
      person.branch || ""
    ]
      .join(" ")
      .toLowerCase();

    const isMatch = haystack.includes(query);
    if (isMatch) {
      matchCount += 1;
      card.classList.add("is-match");
      card.classList.remove("is-dimmed");
      const parentPanel = card.closest(".dept-panel");
      if (parentPanel) {
        parentPanel.classList.remove("collapsed");
      }
    } else {
      card.classList.remove("is-match");
      card.classList.add("is-dimmed");
    }
  });

  // If no card matched at all, show a subtle notice at the top of the chart
  const existingNotice = orgChartRoot.querySelector(".empty-filter-state");
  if (existingNotice) existingNotice.remove();

  if (matchCount === 0) {
    const notice = document.createElement("div");
    notice.className = "empty-filter-state";
    notice.textContent = `No matching person or role found for "${state.search}".`;
    orgChartRoot.prepend(notice);
  }
}

/* ==========================================================================
   MODAL / DRAWER FOR DEPARTMENT & PERSON DETAILS
   ========================================================================== */
function setModalHeaderTheme(themeClass = "") {
  detailModalHeader.className = "detail-modal-header";
  if (themeClass) {
    detailModalHeader.classList.add(themeClass);
  }
}

function openDepartmentModal(deptId) {
  const dept = DEPARTMENTS[deptId];
  if (!dept) return;

  const members = getDepartmentMembers(deptId);
  setModalHeaderTheme(dept.headerThemeClass);

  modalEyebrow.textContent = "DEPARTMENT DETAILS";
  modalTitle.textContent = dept.name;
  modalSubtitle.textContent = dept.headTitle;

  const membersHtml = members
    .map(
      (m) => `
      <button type="button" class="linked-item-btn" data-open-person="${m.id}">
        <div>
          <div class="linked-item-name">${escapeHtml(m.name)}</div>
          <div class="linked-item-role">${escapeHtml(m.role)}</div>
        </div>
        <span class="linked-item-arrow">View &rarr;</span>
      </button>
    `
    )
    .join("");

  const dutiesHtml = dept.responsibilities
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  modalBody.innerHTML = `
    <div class="info-grid">
      <div class="info-tile">
        <div class="info-tile-label">Total Members</div>
        <div class="info-tile-value">${members.length} ${members.length === 1 ? "Person" : "People"}</div>
      </div>
      <div class="info-tile">
        <div class="info-tile-label">Branch Coverage</div>
        <div class="info-tile-value">${escapeHtml(dept.branchesCovered)}</div>
      </div>
    </div>

    <div>
      <h3 class="detail-section-title">Overview</h3>
      <p class="detail-desc">${escapeHtml(dept.summary)}</p>
    </div>

    <div>
      <h3 class="detail-section-title">Key Responsibilities</h3>
      <ul class="duty-list">${dutiesHtml}</ul>
    </div>

    <div>
      <h3 class="detail-section-title">Department Roster (Click a Name)</h3>
      <div class="linked-list">${membersHtml}</div>
    </div>
  `;

  bindModalPersonLinks();
  openModal();
}

function openPersonModal(personId) {
  const person = getPersonById(personId);
  if (!person) return;

  const deptObj = person.department ? DEPARTMENTS[person.department] : null;
  setModalHeaderTheme(deptObj ? deptObj.headerThemeClass : "");

  modalEyebrow.textContent = person.department ? `${person.department} MEMBER` : "EXECUTIVE LEADERSHIP";
  modalTitle.textContent = person.name;
  modalSubtitle.textContent = person.role;

  const supervisor = person.reportsTo ? getPersonById(person.reportsTo) : null;
  const directReports = getDirectReports(person.id);

  const supervisorHtml = supervisor
    ? `
      <button type="button" class="linked-item-btn" data-open-person="${supervisor.id}">
        <div>
          <div class="linked-item-name">${escapeHtml(supervisor.name)}</div>
          <div class="linked-item-role">${escapeHtml(supervisor.role)}</div>
        </div>
        <span class="linked-item-arrow">View &rarr;</span>
      </button>
    `
    : `<p class="detail-desc">Top of Organizational Chart (Reports to no one)</p>`;

  const reportsHtml =
    directReports.length > 0
      ? directReports
          .map(
            (r) => `
          <button type="button" class="linked-item-btn" data-open-person="${r.id}">
            <div>
              <div class="linked-item-name">${escapeHtml(r.name)}</div>
              <div class="linked-item-role">${escapeHtml(r.role)}</div>
            </div>
            <span class="linked-item-arrow">View &rarr;</span>
          </button>
        `
          )
          .join("")
      : `<p class="detail-desc">No direct reports under this role.</p>`;

  const deptButtonHtml = deptObj
    ? `
      <button type="button" class="linked-item-btn" data-open-dept="${deptObj.id}">
        <div>
          <div class="linked-item-name">${escapeHtml(deptObj.name)} Department</div>
          <div class="linked-item-role">View Department Details &amp; Full Roster</div>
        </div>
        <span class="linked-item-arrow">Dept &rarr;</span>
      </button>
    `
    : "";

  const dutiesHtml = person.responsibilities
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  modalBody.innerHTML = `
    <div class="info-grid">
      <div class="info-tile">
        <div class="info-tile-label">Role / Position</div>
        <div class="info-tile-value">${escapeHtml(person.role)}</div>
      </div>
      <div class="info-tile">
        <div class="info-tile-label">Department / Location</div>
        <div class="info-tile-value">${escapeHtml(person.department || "Executive")} &middot; ${escapeHtml(person.branch || "San Mateo")}</div>
      </div>
    </div>

    <div>
      <h3 class="detail-section-title">Role Summary</h3>
      <p class="detail-desc">${escapeHtml(person.summary)}</p>
    </div>

    <div>
      <h3 class="detail-section-title">Core Duties</h3>
      <ul class="duty-list">${dutiesHtml}</ul>
    </div>

    <div>
      <h3 class="detail-section-title">Reports To</h3>
      <div class="linked-list">${supervisorHtml}</div>
    </div>

    <div>
      <h3 class="detail-section-title">Direct Reports (${directReports.length})</h3>
      <div class="linked-list">${reportsHtml}</div>
    </div>

    ${
      deptObj
        ? `<div>
            <h3 class="detail-section-title">Department</h3>
            <div class="linked-list">${deptButtonHtml}</div>
          </div>`
        : ""
    }
  `;

  bindModalPersonLinks();
  openModal();
}

function bindModalPersonLinks() {
  modalBody.querySelectorAll("[data-open-person]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPersonModal(btn.dataset.openPerson);
    });
  });

  modalBody.querySelectorAll("[data-open-dept]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDepartmentModal(btn.dataset.openDept);
    });
  });
}

function openModal() {
  detailBackdrop.classList.add("open");
  detailBackdrop.setAttribute("aria-hidden", "false");
  closeModalBtn.focus();
}

function closeModal() {
  detailBackdrop.classList.remove("open");
  detailBackdrop.setAttribute("aria-hidden", "true");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Event Listeners
orgSearch.addEventListener("input", (e) => {
  state.search = e.target.value;
  applySearchHighlight();
});

clearSearchBtn.addEventListener("click", () => {
  orgSearch.value = "";
  state.search = "";
  applySearchHighlight();
  orgSearch.focus();
});

deptFilter.addEventListener("change", (e) => {
  state.department = e.target.value;
  renderOrgChart();
});

expandAllBtn.addEventListener("click", () => {
  document.body.classList.remove("compact-mode");
  state.collapsedDepts.clear();
  renderOrgChart();
});

collapseAllBtn.addEventListener("click", () => {
  document.body.classList.toggle("compact-mode");
});

closeModalBtn.addEventListener("click", closeModal);

detailBackdrop.addEventListener("click", (e) => {
  if (e.target === detailBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && detailBackdrop.classList.contains("open")) {
    closeModal();
  }
});

// Initial Render
renderOrgChart();

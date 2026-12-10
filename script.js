/* ==========================================================================
   KALOSPH TRADING GROUP — SAN MATEO ORG CHART DATA & INTERACTIVITY
   Click any department for department details, or any person for role details.
   ========================================================================== */

const OWL_ICON_SRC = "owl-icon.png";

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
    themeClass: "dept-card--production",
    headerThemeClass: "",
    drawerTheme: "theme--production",
    owlClass: "owl-production",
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
    themeClass: "dept-card--marketing",
    headerThemeClass: "",
    drawerTheme: "theme--marketing",
    owlClass: "owl-marketing",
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
    themeClass: "dept-card--admin",
    headerThemeClass: "",
    drawerTheme: "theme--admin",
    owlClass: "owl-admin",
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
    themeClass: "dept-card--audit",
    headerThemeClass: "header--audit",
    drawerTheme: "theme--audit",
    owlClass: "owl-auditor",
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
    themeClass: "dept-card--hr",
    headerThemeClass: "header--hr",
    drawerTheme: "theme--hr",
    owlClass: "owl-hr",
    headTitle: "HR Admin (Emily Rose Junio)",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Manages employee records, attendance/personnel administration, and workforce support across KALOSPH Trading Group.",
    responsibilities: [
      "Maintain employee files, onboarding records, and HR documentation.",
      "Support staff attendance, policies, and workplace coordination.",
      "Assist leadership and department heads with personnel matters."
    ]
  },
  OJT: {
    id: "OJT",
    kicker: "DEPARTMENT",
    name: "OJT (ON-THE-JOB TRAINING)",
    row: "bottom",
    themeClass: "dept-card--ojt",
    headerThemeClass: "header--ojt",
    drawerTheme: "theme--ojt",
    owlClass: "owl-ojt",
    headTitle: "On-the-Job Training Program",
    branchesCovered: "San Mateo Rizal, Kasiglahan Montalban, Tañong Marikina",
    summary:
      "Provides practical workplace training, mentorship, and hands-on learning across departments for student trainees and interns.",
    responsibilities: [
      "Guide student trainees through supervised tasks and real-world workflows.",
      "Track training hours, attendance, evaluations, and school requirements.",
      "Build foundational skills across operations, admin, design, and support."
    ]
  }
};

const PEOPLE = [
  // Executive Leadership (Dark Blue #001650)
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
      "General Manager overseeing day-to-day operations across Production, Marketing, Admin, Audit, Human Resources, and OJT.",
    responsibilities: [
      "Direct overall daily operations across all departments and branches.",
      "Align department heads, supervisors, and training leads with company targets.",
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

  // MARKETING DEPARTMENT (Dark Red #850000)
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

  // ADMIN DEPARTMENT (Magenta #cb6ce6; Graphic Artists Black #000000)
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
    tier: "graphic",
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
    tier: "graphic",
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
     {
    id: "noella-aton",
    name: "Noella Aton",
    role: "OJT - MARKETING",
    department: "OJT",
    tier: "staff",
    reportsTo: "lloyd-espineli", "lawrence-derpo",
    branch: "San Mateo / Marketing",
    summary:
      "OJT",
    responsibilities: [
      "",
      "",
      ""
    ]
     },
        {
    id: "byans-nicole",
    name: "Beyance Nicole Rodriguez",
    role: "OJT - MARKETING",
    department: "OJT",
    tier: "staff",
    reportsTo: "lloyd-espineli", "lawrence-derpo",
    branch: "Tañong Marikina / Marketing",
    summary:
      "OJT",
    responsibilities: [
      "",
      "",
      ""
    ]
     },

  // AUDIT DEPARTMENT (Coral Red #ff5757)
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

  // HUMAN RESOURCES DEPARTMENT (Salmon #ff751f)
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
const detailModalHeader = detailModal.querySelector(".drawer-header");
const drawerOwlImg = detailModal.querySelector(".emblem-img--drawer");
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

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getOwlTintClassForPerson(person) {
  if (person.tier === "graphic") return "owl-white";
  if (!person.department) return "owl-white";
  if (person.tier === "supervisor" || person.tier === "head") return "owl-white";

  switch (person.department) {
    case "PRODUCTION":
      return "owl-production";
    case "MARKETING":
      return "owl-marketing";
    case "ADMIN":
      return "owl-admin";
    case "AUDIT":
      return "owl-auditor";
    case "HUMAN RESOURCES":
      return "owl-hr";
    case "OJT":
      return "owl-ojt";
    default:
      return "owl-exec";
  }
}

function createPersonNode(person, extraClasses = []) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = ["node-card", `node-card--${person.tier}`, ...extraClasses]
    .filter(Boolean)
    .join(" ");
  btn.dataset.personId = person.id;
  btn.setAttribute("aria-label", `${person.name}, ${person.role}. Click for details.`);

  const directReports = getDirectReports(person.id);
  const metaText =
    directReports.length > 0
      ? `${directReports.length} direct ${directReports.length === 1 ? "report" : "reports"}`
      : `${getInitials(person.name)} • ${person.department || "Executive"}`;

  const owlTint = getOwlTintClassForPerson(person);

  btn.innerHTML = `
    <div class="node-avatar" aria-hidden="true">
      <img src="${OWL_ICON_SRC}" alt="" class="emblem-img ${owlTint}" />
      <span class="emblem-fallback">${escapeHtml(getInitials(person.name))}</span>
    </div>
    <div class="node-info">
      <span class="node-role-row">
        <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="role-owl ${owlTint}" />
        <span class="node-role">${escapeHtml(person.role)}</span>
      </span>
      <span class="node-name">${escapeHtml(person.name)}</span>
      <span class="node-meta">${escapeHtml(metaText)}</span>
    </div>
    <span class="node-chevron" aria-hidden="true">&rsaquo;</span>
  `;

  btn.addEventListener("click", () => openPersonModal(person.id));
  return btn;
}

function createConnector(compact = false) {
  const line = document.createElement("div");
  line.className = compact ? "tree-connector compact-line" : "tree-connector";
  line.setAttribute("aria-hidden", "true");
  return line;
}

function buildDepartmentCard(deptId, staggerIndex = 0) {
  const dept = DEPARTMENTS[deptId];
  const members = getDepartmentMembers(deptId);
  const card = document.createElement("section");
  card.className = `dept-card ${dept.themeClass}`;
  card.dataset.deptId = dept.id;
  card.style.setProperty("--stagger", staggerIndex);

  if (state.collapsedDepts.has(dept.id)) {
    card.classList.add("collapsed");
  }

  const headerBtn = document.createElement("button");
  headerBtn.type = "button";
  headerBtn.className = "dept-header";
  headerBtn.setAttribute("aria-label", `${dept.kicker} ${dept.name}. Click to view department details.`);
  headerBtn.innerHTML = `
    <div class="dept-header-main">
      <div class="dept-owl-box" aria-hidden="true">
        <img src="${OWL_ICON_SRC}" alt="" class="emblem-img owl-white" />
        <span class="emblem-fallback">${escapeHtml(dept.name.slice(0, 2))}</span>
      </div>
      <div class="dept-header-left">
        <span class="dept-kicker">${escapeHtml(dept.kicker)}</span>
        <span class="dept-name">${escapeHtml(dept.name)}</span>
      </div>
    </div>
    <span class="dept-badge-count">${members.length} ${members.length === 1 ? "Member" : "Members"}</span>
  `;
  headerBtn.addEventListener("click", () => openDepartmentModal(dept.id));

  const body = document.createElement("div");
  body.className = "dept-body";

  if (deptId === "PRODUCTION") {
    const split = document.createElement("div");
    split.className = "production-split";

    const sup1Branch = document.createElement("div");
    sup1Branch.className = "sub-team";
    const sup1 = getPersonById("marlon-aresgado");
    sup1Branch.appendChild(createPersonNode(sup1));
    getDirectReports(sup1.id).forEach((member) => {
      sup1Branch.appendChild(createConnector(true));
      sup1Branch.appendChild(createPersonNode(member));
    });

    const sup2Branch = document.createElement("div");
    sup2Branch.className = "sub-team";
    const sup2 = getPersonById("angeline-arizobal");
    sup2Branch.appendChild(createPersonNode(sup2));
    getDirectReports(sup2.id).forEach((member) => {
      sup2Branch.appendChild(createConnector(true));
      sup2Branch.appendChild(createPersonNode(member));
    });

    split.appendChild(sup1Branch);
    split.appendChild(sup2Branch);
    body.appendChild(split);
  } else if (deptId === "MARKETING") {
    const head = getPersonById("lloyd-espineli");
    body.appendChild(createPersonNode(head));
    getDirectReports(head.id).forEach((member) => {
      body.appendChild(createConnector(true));
      body.appendChild(createPersonNode(member));
    });
  } else if (deptId === "ADMIN") {
    const head = getPersonById("gabriella-mae-dumas");
    body.appendChild(createPersonNode(head));
    getDirectReports(head.id).forEach((member) => {
      body.appendChild(createConnector(true));
      body.appendChild(createPersonNode(member));
    });
  } else if (deptId === "AUDIT") {
    const auditor = getPersonById("rogelio-vilaga");
    body.appendChild(createPersonNode(auditor));
  } else if (deptId === "HUMAN RESOURCES") {
    const hrAdmin = getPersonById("emily-rose-junio");
    body.appendChild(createPersonNode(hrAdmin));
  } else if (deptId === "OJT") {
    if (members.length === 0) {
      const emptyNote = document.createElement("div");
      emptyNote.className = "dept-empty-note";
      emptyNote.textContent = "On-the-Job Training Department — Click header for program details.";
      body.appendChild(emptyNote);
    } else {
      members.forEach((member, idx) => {
        if (idx > 0) body.appendChild(createConnector(true));
        body.appendChild(createPersonNode(member));
      });
    }
  }

  card.appendChild(headerBtn);
  card.appendChild(body);
  return card;
}

function renderOrgChart() {
  orgChartRoot.innerHTML = "";

  const selectedDept = state.department;
  const showExec = selectedDept === "ALL";

  if (showExec) {
    const execStack = document.createElement("div");
    execStack.className = "exec-stack";

    const owner = getPersonById("jinky-derpo");
    const gm = getPersonById("lawrence-derpo");

    execStack.appendChild(createPersonNode(owner, ["node-card--exec"]));
    execStack.appendChild(createConnector(false));
    execStack.appendChild(createPersonNode(gm, ["node-card--exec"]));
    execStack.appendChild(createConnector(false));

    orgChartRoot.appendChild(execStack);
  }

  let staggerCounter = 0;

  const topDeptIds = ["PRODUCTION", "MARKETING", "ADMIN"].filter(
    (id) => selectedDept === "ALL" || selectedDept === id
  );

  if (topDeptIds.length > 0) {
    const topGrid = document.createElement("div");
    topGrid.className = "top-depts-grid";
    topDeptIds.forEach((id) => {
      topGrid.appendChild(buildDepartmentCard(id, staggerCounter++));
    });
    orgChartRoot.appendChild(topGrid);
  }

  const bottomDeptIds = ["AUDIT", "HUMAN RESOURCES", "OJT"].filter(
    (id) => selectedDept === "ALL" || selectedDept === id
  );

  if (bottomDeptIds.length > 0) {
    const gmBridge = document.createElement("div");
    gmBridge.className = "gm-direct-bridge";
    gmBridge.innerHTML = `
      <span class="gm-direct-pill">
        <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="mini-owl" />
        DIRECTLY UNDER GENERAL MANAGER (LAWRENCE C. DERPO)
      </span>
    `;
    gmBridge.appendChild(createConnector(false));
    orgChartRoot.appendChild(gmBridge);

    const bottomGrid = document.createElement("div");
    bottomGrid.className = "bottom-depts-grid";
    bottomDeptIds.forEach((id) => {
      bottomGrid.appendChild(buildDepartmentCard(id, staggerCounter++));
    });
    orgChartRoot.appendChild(bottomGrid);
  }

  bindImageFallbacks();
  applySearchHighlight();
}

function applySearchHighlight() {
  const query = state.search.trim().toLowerCase();
  const nodes = orgChartRoot.querySelectorAll(".node-card");

  const existingBanner = orgChartRoot.querySelector(".empty-search-banner");
  if (existingBanner) existingBanner.remove();

  if (!query) {
    nodes.forEach((node) => {
      node.classList.remove("is-match", "is-dimmed");
    });
    return;
  }

  let matchCount = 0;

  nodes.forEach((node) => {
    const person = getPersonById(node.dataset.personId);
    if (!person) return;

    const haystack = [
      person.name,
      person.role,
      person.department || "Executive",
      person.branch || ""
    ]
      .join(" ")
      .toLowerCase();

    if (haystack.includes(query)) {
      matchCount += 1;
      node.classList.add("is-match");
      node.classList.remove("is-dimmed");
      const parentCard = node.closest(".dept-card");
      if (parentCard) {
        parentCard.classList.remove("collapsed");
      }
    } else {
      node.classList.remove("is-match");
      node.classList.add("is-dimmed");
    }
  });

  if (matchCount === 0) {
    const banner = document.createElement("div");
    banner.className = "empty-search-banner";
    banner.textContent = `No matching person or role found for "${state.search}".`;
    orgChartRoot.prepend(banner);
  }
}

/* ==========================================================================
   DRAWER FOR DEPARTMENT & PERSON DETAILS
   ========================================================================== */
function setDrawerTheme(themeClass = "") {
  detailModalHeader.className = "drawer-header";
  if (themeClass) {
    detailModalHeader.classList.add(themeClass);
  }
  if (drawerOwlImg) {
    drawerOwlImg.className = "emblem-img emblem-img--drawer owl-white";
  }
}

function openDepartmentModal(deptId) {
  const dept = DEPARTMENTS[deptId];
  if (!dept) return;

  const members = getDepartmentMembers(deptId);
  setDrawerTheme(dept.drawerTheme);

  modalEyebrow.textContent = "DEPARTMENT DETAILS";
  modalTitle.textContent = dept.name;
  modalSubtitle.textContent = dept.headTitle;

  const membersHtml =
    members.length > 0
      ? members
          .map((m) => {
            const mOwlTint =
              m.tier === "graphic"
                ? "owl-graphic"
                : DEPARTMENTS[m.department]?.owlClass || "owl-exec";
            return `
          <button type="button" class="relation-btn" data-open-person="${m.id}">
            <div class="relation-btn-left">
              <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="relation-owl ${mOwlTint}" />
              <div>
                <div class="relation-name">${escapeHtml(m.name)}</div>
                <div class="relation-role">${escapeHtml(m.role)}</div>
              </div>
            </div>
            <span class="relation-arrow">View &rarr;</span>
          </button>
        `;
          })
          .join("")
      : `<p class="section-copy">No trainees or members assigned yet.</p>`;

  const dutiesHtml = dept.responsibilities
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  modalBody.innerHTML = `
    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-label">Total Members</div>
        <div class="stat-value">${members.length} ${members.length === 1 ? "Person" : "People"}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Branch Coverage</div>
        <div class="stat-value">${escapeHtml(dept.branchesCovered)}</div>
      </div>
    </div>

    <div>
      <h3 class="section-heading">Overview</h3>
      <p class="section-copy">${escapeHtml(dept.summary)}</p>
    </div>

    <div>
      <h3 class="section-heading">Key Responsibilities</h3>
      <ul class="bullet-list">${dutiesHtml}</ul>
    </div>

    <div>
      <h3 class="section-heading">Department Roster</h3>
      <div class="relation-list">${membersHtml}</div>
    </div>
  `;

  bindDrawerLinks();
  bindImageFallbacks();
  openDrawer();
}

function openPersonModal(personId) {
  const person = getPersonById(personId);
  if (!person) return;

  const deptObj = person.department ? DEPARTMENTS[person.department] : null;

  if (person.tier === "graphic") {
    setDrawerTheme("theme--graphic");
  } else if (!deptObj) {
    setDrawerTheme("theme--exec");
  } else {
    setDrawerTheme(deptObj.drawerTheme);
  }

  modalEyebrow.textContent = person.department ? `${person.department} MEMBER` : "EXECUTIVE LEADERSHIP";
  modalTitle.textContent = person.name;
  modalSubtitle.textContent = person.role;

  const supervisor = person.reportsTo ? getPersonById(person.reportsTo) : null;
  const directReports = getDirectReports(person.id);

  const supervisorHtml = supervisor
    ? `
      <button type="button" class="relation-btn" data-open-person="${supervisor.id}">
        <div class="relation-btn-left">
          <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="relation-owl owl-exec" />
          <div>
            <div class="relation-name">${escapeHtml(supervisor.name)}</div>
            <div class="relation-role">${escapeHtml(supervisor.role)}</div>
          </div>
        </div>
        <span class="relation-arrow">View &rarr;</span>
      </button>
    `
    : `<p class="section-copy">Top of Organizational Chart (Reports to no one)</p>`;

  const reportsHtml =
    directReports.length > 0
      ? directReports
          .map((r) => {
            const rOwlTint =
              r.tier === "graphic"
                ? "owl-graphic"
                : DEPARTMENTS[r.department]?.owlClass || "owl-exec";
            return `
          <button type="button" class="relation-btn" data-open-person="${r.id}">
            <div class="relation-btn-left">
              <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="relation-owl ${rOwlTint}" />
              <div>
                <div class="relation-name">${escapeHtml(r.name)}</div>
                <div class="relation-role">${escapeHtml(r.role)}</div>
              </div>
            </div>
            <span class="relation-arrow">View &rarr;</span>
          </button>
        `;
          })
          .join("")
      : `<p class="section-copy">No direct reports under this role.</p>`;

  const deptButtonHtml = deptObj
    ? `
      <button type="button" class="relation-btn" data-open-dept="${deptObj.id}">
        <div class="relation-btn-left">
          <img src="${OWL_ICON_SRC}" alt="" aria-hidden="true" class="relation-owl ${deptObj.owlClass}" />
          <div>
            <div class="relation-name">${escapeHtml(deptObj.name)} Department</div>
            <div class="relation-role">View Department Details &amp; Full Roster</div>
          </div>
        </div>
        <span class="relation-arrow">Dept &rarr;</span>
      </button>
    `
    : "";

  const dutiesHtml = person.responsibilities
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  modalBody.innerHTML = `
    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-label">Role / Position</div>
        <div class="stat-value">${escapeHtml(person.role)}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Department / Location</div>
        <div class="stat-value">${escapeHtml(person.department || "Executive")} &middot; ${escapeHtml(person.branch || "San Mateo")}</div>
      </div>
    </div>

    <div>
      <h3 class="section-heading">Role Summary</h3>
      <p class="section-copy">${escapeHtml(person.summary)}</p>
    </div>

    <div>
      <h3 class="section-heading">Core Duties</h3>
      <ul class="bullet-list">${dutiesHtml}</ul>
    </div>

    <div>
      <h3 class="section-heading">Reports To</h3>
      <div class="relation-list">${supervisorHtml}</div>
    </div>

    <div>
      <h3 class="section-heading">Direct Reports (${directReports.length})</h3>
      <div class="relation-list">${reportsHtml}</div>
    </div>

    ${
      deptObj
        ? `<div>
            <h3 class="section-heading">Department</h3>
            <div class="relation-list">${deptButtonHtml}</div>
          </div>`
        : ""
    }
  `;

  bindDrawerLinks();
  bindImageFallbacks();
  openDrawer();
}

function bindDrawerLinks() {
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

function bindImageFallbacks() {
  document.querySelectorAll("img").forEach((img) => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "true";
    img.addEventListener("error", () => {
      img.classList.add("is-broken");
    });
  });
}

function openDrawer() {
  detailBackdrop.classList.add("open");
  detailBackdrop.setAttribute("aria-hidden", "false");
  closeModalBtn.focus();
}

function closeDrawer() {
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

closeModalBtn.addEventListener("click", closeDrawer);

detailBackdrop.addEventListener("click", (e) => {
  if (e.target === detailBackdrop) {
    closeDrawer();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && detailBackdrop.classList.contains("open")) {
    closeDrawer();
  }
});

// Initial Render
bindImageFallbacks();
renderOrgChart();

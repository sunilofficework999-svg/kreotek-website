export const siteConfig = {
  name: "Kreotek Technologies",
  legalName: "Kreotek Technologies Private Limited",
  description:
    "Enterprise-grade IT Services & SaaS Solutions. We build scalable digital products — including VisitorDesk, OrderDesk and TrackDesk — that transform businesses globally.",
  url: "https://kreotek.com",
  ogImage: "/images/og-image.png",
  email: "sales@kreotek.com",
  phone: "+91 8512020175",
  address: "Plot No. 392, Sector 74, Faridabad, Haryana - 121004",
  social: {
    linkedin: "https://linkedin.com/company/kreotek",
    facebook: "https://facebook.com/kreotek",
    instagram: "https://instagram.com/kreotek",
    x: "https://x.com/kreotek",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "SaaS Solutions", href: "/saas-solutions" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    title: "Web Development",
    description:
      "High-performance web applications built with modern frameworks. Scalable, secure, and blazing fast.",
    icon: "globe",
    features: ["Next.js & React", "Progressive Web Apps", "E-Commerce", "API Development"],
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps that deliver exceptional user experiences on every device.",
    icon: "smartphone",
    features: ["React Native", "iOS & Android", "Flutter", "App Store Optimization"],
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by AI. Automate processes, predict outcomes, and unlock insights.",
    icon: "brain",
    features: ["Predictive Analytics", "NLP & Chatbots", "Computer Vision", "AI Integration"],
  },
  {
    title: "Cloud Solutions",
    description:
      "Cloud-native architecture designed for scale. Migrate, optimize, and manage your infrastructure.",
    icon: "cloud",
    features: ["AWS & Azure", "DevOps & CI/CD", "Microservices", "Cloud Migration"],
  },
  {
    title: "IT Consulting",
    description:
      "Strategic technology consulting to align your IT investments with business objectives.",
    icon: "lightbulb",
    features: ["Digital Strategy", "Tech Audit", "Architecture Design", "Process Optimization"],
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered design that converts. Beautiful interfaces backed by research and data.",
    icon: "palette",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
];

export const products = [
  {
    name: "VisitorDesk",
    slug: "visitordesk",
    fullName: "VisitorDesk - Entry/Exit System",
    tagline: "Smart Entry & Exit Tracking for Modern Workplaces",
    description:
      "A complete digital visitor management solution. Track check-ins, manage appointments, print badges, and maintain security compliance — all from one dashboard.",
    features: [
      "Digital Check-in & Check-out",
      "Pre-registration & Appointments",
      "Badge Printing",
      "Real-time Dashboard",
      "Security Alerts & Notifications",
      "Multi-location Support",
      "Visitor Analytics & Reports",
      "Integration with Access Control",
    ],
    color: "blue",
    howItWorksNote: "Say goodbye to the register and pen at your reception",
    howItWorks: [
      { title: "Visitor Arrives", description: "Guest reaches your reception — no register, no pen.", icon: "door" },
      { title: "QR Check-in", description: "They scan the code on the kiosk or on their invite.", icon: "qr" },
      { title: "OTP Verification", description: "Mobile number confirmed with a one-time code.", icon: "shield" },
      { title: "Details & Photo", description: "Host, purpose, photo and NDA captured on screen.", icon: "form" },
      { title: "Host Notified", description: "Host gets an instant alert and the badge prints.", icon: "bell" },
      { title: "Check-out Recorded", description: "One scan on the way out closes the visit.", icon: "exit" },
    ],
    overview:
      "Reception registers, paper logbooks and phone calls to hosts do not scale past a few visitors a day. VisitorDesk replaces that with a self-serve kiosk and a live dashboard: a visitor checks in, the host is notified instantly, a badge prints, and the entry is recorded with a timestamp and photo. Every movement in and out of your premises becomes searchable.",
    benefits: [
      {
        title: "Reception without the queue",
        description:
          "Visitors check themselves in on a tablet at the door. Pre-registered guests scan a code and walk through, so front desk staff are not the bottleneck at 9am.",
      },
      {
        title: "Know who is in the building",
        description:
          "A live dashboard shows everyone currently on site, which host they are visiting and which floor they are on — the list you need in an evacuation, not the one you assemble afterwards.",
      },
      {
        title: "An audit trail that holds up",
        description:
          "Photo capture, ID details, signed NDAs and exact in/out timestamps are stored against each visit and exportable for compliance reviews.",
      },
      {
        title: "One system across every site",
        description:
          "Run multiple offices, gates or factory entrances from a single account, with per-location settings and a consolidated view across all of them.",
      },
    ],
    useCases: [
      "Corporate offices and coworking spaces",
      "Factories and warehouses with contractor entry",
      "Hospitals and clinics managing attendant passes",
      "Schools and campuses tracking parent and vendor visits",
      "Gated communities and residential towers",
    ],
    faqs: [
      {
        q: "Do visitors need to install an app?",
        a: "No. Check-in runs on a tablet kiosk at your reception, or through a QR code the visitor scans with their phone browser. Nothing to install on either side.",
      },
      {
        q: "Can we pre-register expected visitors?",
        a: "Yes. Hosts can invite guests in advance; the guest receives an invite with a code, and check-in on arrival is a single scan.",
      },
      {
        q: "Does it work with our existing access control?",
        a: "VisitorDesk integrates with access control systems so an approved visit can trigger gate or turnstile access, rather than being a parallel record.",
      },
      {
        q: "What happens to visitor data?",
        a: "Visit records, photos and signed documents are stored against each visit and can be exported or purged according to your retention policy.",
      },
    ],
  },
  {
    name: "TrackDesk",
    slug: "trackdesk",
    fullName: "TrackDesk - Employee Monitoring & Task Management",
    tagline: "Laptop Activity Monitoring & Task Assignment for Modern Teams",
    description:
      "A workforce productivity platform that tracks what happens on company laptops and keeps work moving. Monitor app and website usage, capture periodic screenshots, log attendance and idle time, and assign tasks with deadlines — full visibility across in-office and remote teams from one dashboard.",
    features: [
      "Laptop Activity Monitoring",
      "App & Website Usage Tracking",
      "Auto Screenshots & Idle Time",
      "Task Assignment & Deadlines",
      "Attendance & Work Hour Logs",
      "Project & Timesheet Tracking",
      "Productivity Scores & Reports",
      "Team, Role & Department Controls",
    ],
    color: "violet",
    howItWorksNote: "Stop guessing what a remote team worked on today",
    howItWorks: [
      { title: "Agent Installed", description: "A lightweight agent is deployed on company laptops.", icon: "laptop" },
      { title: "Employee Signs In", description: "The workday starts from real device activity.", icon: "login" },
      { title: "Activity Captured", description: "Apps, websites, idle time and periodic screenshots.", icon: "activity" },
      { title: "Work Assigned", description: "Managers assign tasks with owners and deadlines.", icon: "task" },
      { title: "Hours Build Up", description: "Timesheets and attendance fill in automatically.", icon: "clock" },
      { title: "Reports Land", description: "Productivity scores per employee, team and project.", icon: "chart" },
    ],
    overview:
      "Once a team is remote or spread across sites, managers lose the two things they used to read from the room: whether people are working, and what they are working on. TrackDesk covers both. A lightweight agent on the company laptop records application and website usage, active versus idle time and attendance, while the task board keeps assignments, deadlines and ownership in the same place — so activity data and actual work sit side by side instead of in two systems.",
    benefits: [
      {
        title: "Activity you can act on",
        description:
          "App and website usage, active versus idle time and periodic screenshots roll up into per-employee and per-team views, so patterns are visible without watching anyone in real time.",
      },
      {
        title: "Tasks with clear ownership",
        description:
          "Assign work with an owner, a deadline and a project. Overdue items surface on the dashboard next to that person's activity, which is where the conversation usually needs to start.",
      },
      {
        title: "Attendance that matches reality",
        description:
          "Work hours are derived from actual laptop activity rather than a self-reported punch, and feed straight into timesheets.",
      },
      {
        title: "Scoped by role and department",
        description:
          "Team leads see their own team, department heads see theirs. Monitoring scope and report access follow your org structure rather than being all-or-nothing.",
      },
    ],
    useCases: [
      "Remote and hybrid teams across multiple locations",
      "IT services and agencies billing client hours",
      "BPO and support floors with shift-based work",
      "Back-office and data operations teams",
      "Companies moving from spreadsheets to tracked timesheets",
    ],
    faqs: [
      {
        q: "What exactly does the agent record?",
        a: "Application and website usage, active versus idle time, work hours, and periodic screenshots. Capture settings including screenshot frequency are configurable per organisation.",
      },
      {
        q: "Do employees know monitoring is on?",
        a: "Yes — TrackDesk is built for disclosed workplace monitoring on company-owned devices. Employers are responsible for informing staff and following local employment and privacy law.",
      },
      {
        q: "Does it work when the laptop is offline?",
        a: "Activity is recorded locally and syncs once the device is back online, so field and travelling staff are not missing from reports.",
      },
      {
        q: "Can it be used only for tasks, without monitoring?",
        a: "Yes. Task assignment, projects and timesheets work on their own; activity monitoring can be left switched off for a team.",
      },
    ],
  },
  {
    name: "OrderDesk",
    slug: "orderdesk",
    fullName: "OrderDesk - QR Table Ordering System",
    tagline: "Contactless Ordering & Payments for Restaurants",
    description:
      "All-in-one QR table ordering platform for restaurants, cafés, and cloud kitchens. Guests scan, order, and pay from their phone — your KOT prints in real time, no app install required.",
    features: [
      "QR Menu & Table Ordering",
      "Live KOT to Kitchen & Bar",
      "UPI & Card Payments",
      "Captain & Waiter App",
      "Menu, Modifiers & Combos",
      "Discounts, Coupons & GST Bills",
      "Multi-outlet & Multi-language",
      "Sales, Item & Staff Reports",
    ],
    color: "emerald",
    howItWorksNote: "Free your floor staff from walking orders to the kitchen",
    howItWorks: [
      { title: "Guest Scans QR", description: "The table QR opens the live menu in their browser.", icon: "qr" },
      { title: "Browse & Order", description: "Items, modifiers and combos picked on their phone.", icon: "menu" },
      { title: "KOT Fires", description: "The order prints in the kitchen and bar instantly.", icon: "printer" },
      { title: "Kitchen Prepares", description: "Status moves as each item is cooked and served.", icon: "chef" },
      { title: "Pay from the Phone", description: "UPI or card, with a GST bill generated on the spot.", icon: "payment" },
      { title: "Table Turns", description: "Sales, items and staff performance logged per outlet.", icon: "chart" },
    ],
    overview:
      "Most of a server's shift goes on walking to the table, writing the order, walking to the kitchen, and walking back with the bill. OrderDesk removes those trips. The guest scans the QR on the table, browses the live menu, orders and pays from their own phone, and the KOT prints in the kitchen and bar the moment they confirm. Staff spend their time on service, and table turns stop waiting on someone being free.",
    benefits: [
      {
        title: "Faster table turns",
        description:
          "Ordering and payment no longer queue behind staff availability. Guests order when they are ready and settle the bill themselves, which compresses the slowest part of the meal.",
      },
      {
        title: "Orders that reach the kitchen correctly",
        description:
          "Items, modifiers and combos go straight from the guest's phone to the KOT printer. No handwriting, no relayed changes, no re-firing a wrong dish.",
      },
      {
        title: "A menu you can change mid-service",
        description:
          "Mark an item out of stock, change a price or push a combo and the QR menu updates immediately — no reprinting, no stale specials.",
      },
      {
        title: "Numbers per outlet and per item",
        description:
          "Sales, item-level movement and staff performance are reported per outlet, so you can compare branches instead of consolidating registers by hand.",
      },
    ],
    useCases: [
      "Dine-in restaurants and casual dining chains",
      "Cafés and quick-service counters",
      "Bars and lounges running separate kitchen and bar KOTs",
      "Cloud kitchens handling multiple brands",
      "Hotel room service and poolside ordering",
    ],
    faqs: [
      {
        q: "Does the guest need to download anything?",
        a: "No. Scanning the table QR opens the menu in the phone's browser. Ordering and payment happen there.",
      },
      {
        q: "Can guests still order through a waiter?",
        a: "Yes. The captain and waiter app places orders on the same system, so QR and staff-taken orders land on one ticket for the table.",
      },
      {
        q: "How do payments and GST bills work?",
        a: "Guests pay by UPI or card from their phone, and the bill is generated with GST, discounts and coupons applied.",
      },
      {
        q: "Can one account run several outlets?",
        a: "Yes. Multi-outlet is built in, with separate menus and pricing per outlet and consolidated reporting across them.",
      },
    ],
  },
];

export type Product = (typeof products)[number];

export const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "CTO, FinServ Solutions",
    content:
      "Kreotek delivered our fintech platform 3 weeks ahead of schedule. Their engineering quality is on par with top-tier consulting firms, but with the agility of a startup.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Owner, Urban Spice Café",
    content:
      "OrderDesk cut our table-turn time in half. Guests scan, order, pay — KOTs hit the kitchen instantly. Our weekend covers jumped 35% without adding staff.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "VP Engineering, RetailMax",
    content:
      "We evaluated 12 vendors before choosing Kreotek. Their cloud architecture expertise and commitment to delivery excellence made them the clear winner.",
    rating: 5,
  },
];

export const stats = [
  { value: "3", label: "SaaS Products" },
  { value: "6+", label: "Service Offerings" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7", label: "Support Available" },
];

export const whyChooseUs = [
  {
    title: "Enterprise-Grade Quality",
    description: "Production-ready code with comprehensive testing, documentation, and security built in from day one.",
    icon: "shield",
  },
  {
    title: "Startup Agility",
    description: "Fast iterations, direct communication with senior engineers, and the flexibility to adapt quickly.",
    icon: "zap",
  },
  {
    title: "Transparent Process",
    description: "Weekly demos, real-time project dashboards, and no hidden costs. You see everything, always.",
    icon: "eye",
  },
  {
    title: "Long-term Partnership",
    description: "We don't just deliver and disappear. Ongoing support, maintenance, and strategic guidance included.",
    icon: "handshake",
  },
];

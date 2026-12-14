export const profile = {
  resume: "https://docs.google.com/document/d/1VLmQLH_RhjnJsbdv4W96-48Bt_AKKiLU6_X0_0EG_bI/edit?usp=sharing",
  github: "https://github.com/sandee2847",
  linkedin: "https://www.linkedin.com/in/sandeepsharma2847/",
  email: "fugiganiyar14@gmail.com",
};

export const imageUrl = (file) => `${import.meta.env.BASE_URL}static/img/${file}`;

export const projects = [
  {
    name: "24Tripzs", category: "Travel & tourism", stack: "Live website",
    description: "I built this travel company's website so travellers can search flights, explore hotels, and find holiday packages in one place.",
    image: "24tripzs-route.svg", imageAlt: "Illustrated Delhi to Mumbai boarding pass for 24Tripzs", cover: true,
    spotlightArt: "24tripzs-landscape.svg", tone: "sage", url: "https://24tripzs.com/",
  },
  {
    name: "TeacherCool", category: "Online learning", stack: "Live website",
    description: "Learners can explore skill-building courses, while companies and universities can request training for their teams or students.",
    image: "teachercool-book.svg", imageAlt: "Illustration of an open book beneath a rising sun", cover: true,
    spotlightArt: "teachercool-book.svg", tone: "slate", url: "https://teachercool.com/",
  },
  {
    name: "School Management System", category: "School administration", stack: "Not live yet",
    description: "A school administration project for managing day-to-day operations.",
    image: "school-management.svg", imageAlt: "Blueprint illustration of a school building", cover: true, tone: "slate",
  },
  {
    name: "Gantt Chart", category: "Project planning", stack: "MERN stack",
    description: "An interactive workspace for mapping dependencies, scheduling tasks, and seeing a project from start to finish.",
    image: "Gantt-chart.jpg", tone: "copper",
    url: "https://uat.idesign.market/timeline/task-manager/particularTimeline/66b09ddcabc8af3ec8d5e8ea",
  },
  {
    name: "File Manager", category: "File systems", stack: "MERN stack",
    description: "A file workspace that helps teams bring scattered project documents into one organized, browsable library.",
    image: "File-manager.jpg", tone: "sage", url: "https://uat.idesign.market/file-manager/",
  },
  {
    name: "Timeline", category: "Project tracking", stack: "MERN stack",
    description: "A visual timeline for following milestones and understanding how project schedules fit together.",
    image: "Timeline.jpg", tone: "slate", url: "https://uat.idesign.market/timeline/timeline-dashboard",
  },
  {
    name: "Task Manager", category: "Team workflows", stack: "MERN stack",
    description: "A task board for organizing project work and keeping track of what needs to happen next.",
    image: "Tools.jpg", tone: "sage", url: "https://uat.idesign.market/timeline/my-task/",
  },
  {
    name: "Account", category: "Account management", stack: "MERN stack",
    description: "An account management interface that brings project summaries and account information together.",
    image: "Account.jpg", tone: "copper", url: "https://uat.idesign.market/account/project-summary",
  },
  {
    name: "H&M Innovance", category: "Company website", stack: "React",
    description: "A company website introducing a software team's services, expertise, and approach to client projects.",
    image: "hm.png", tone: "slate", url: "https://hminnovance.com/",
  },
  {
    name: "Kimaye", category: "Food ordering", stack: "React",
    description: "An online food storefront designed around browsing the catalog and placing an order.",
    image: "kimaye.png", tone: "sage", url: "https://kimaye.com/",
  },
  {
    name: "Jaipur Kurti", category: "E-commerce", stack: "MERN stack",
    description: "A fashion storefront connecting product discovery with a straightforward shopping experience.",
    image: "jaipurkurti.png", tone: "copper", url: "https://www.jaipurkurti.com/",
  },
  {
    name: "Cricbuzz", category: "Interface study", stack: "JavaScript",
    description: "A cricket score interface study exploring match updates, scorecards, and sports navigation.",
    image: "cricbuzz.png", tone: "sage",
  },
  {
    name: "Apple TV+ Clone", category: "Solo project", stack: "JavaScript",
    description: "A solo streaming interface study focused on curated content and browsing across collections.",
    image: "vague.png", tone: "slate",
  },
  {
    name: "Sugar Cosmetics", category: "Beauty storefront", stack: "JavaScript",
    description: "A cosmetics storefront interface for exploring products, collections, and beauty trends.",
    image: "sugar.jpg", tone: "copper",
  },
];

export const services = [
  { title: "Java & Node.js backends", description: "Connect your website, mobile app, and internal tools with a shared API. I build and document the business logic in Spring Boot or Express to fit your existing stack.", tools: ["Java", "Spring", "Spring Boot", "Node.js", "Express", "PostgreSQL", "MySQL", "Swagger"] },
  { title: "React & Next.js frontends", description: "Give customers a place to find your services, make an enquiry, or manage their account. I build responsive pages and connect them to the APIs that power those workflows.", tools: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "HTML & CSS"] },
  { title: "ERP & SaaS products", description: "Replace a spreadsheet handoff with a shared workflow: track stock, manage subscriptions, or give each client their own portal.", tools: ["Data modelling", "Node.js", "Express", "MongoDB", "React Native", "Unit testing"] },
];

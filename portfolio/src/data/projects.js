import calculatorImage from "../assets/images/projects/calculator.png";
import chessImage from "../assets/images/projects/chess-game.png";
import eliteSchoolImage from "../assets/images/projects/elite-school.png";
import silverpolyImage from "../assets/images/projects/silverpoly.png";

export const projects = [
  // ==========================================
  // 1. NOTED
  // ==========================================

  {
    slug: "noted",
    type: "product",
    visual: "noted",

    title: "Noted",

    category: "AI & Education",

    artLabel: "Study smarter. Learn better.",

    description:
      "An AI-powered learning platform that helps students transform learning materials into study resources while providing schools with tools for assessments and interactive classroom experiences.",

    overview:
      "Noted brings several learning experiences into one platform. Students can create study resources, practise with quizzes, interact with an AI tutor and participate in classroom games. Teachers and school administrators also have tools for managing assessments and learning activities.",

    role: "Full-stack developer",

    status: "Live",

    highlight: "AI-powered learning platform",

    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "AI APIs",
      "Tailwind CSS",
    ],

    caseStudy: {
      challenge:
        "Students need more than static learning materials. Teachers also need practical ways to create assessments and make classroom activities more interactive.",

      approach:
        "Build a learning platform that brings AI-assisted study tools, assessments and interactive classroom experiences together.",

      contribution:
        "Full-stack product development, including frontend components, backend APIs, authentication, database integration and AI-powered features.",

      features: [
        "AI-powered study resources",
        "Study Sets and learning materials",
        "AI tutoring and summaries",
        "Quiz and assessment generation",
        "Flashcards and revision tools",
        "Interactive classroom games",
        "Teacher and school administration tools",
      ],
    },

    featured: true,

    live: "https://noted-lemon.vercel.app/",

    github: "https://github.com/mickeyweb1/Noted",
  },


  // ==========================================
  // 2. WORKWAVE
  // ==========================================

  {
    slug: "workwave",
    type: "product",
    visual: "workwave",

    title: "WorkWave",

    category: "Business SaaS",

    artLabel: "Manage every branch.",

    description:
      "A multi-branch business management SaaS platform designed to help business owners manage inventory, sales, expenses, products and staff from one place.",

    overview:
      "WorkWave is designed for retail and distribution businesses that operate across multiple branches. It aims to provide business owners with centralized operational visibility while giving branch workers access to the tools they need.",

    role: "Full-stack developer",

    status: "Project",

    highlight: "Multi-branch business management",

    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Recharts",
    ],

    caseStudy: {
      challenge:
        "Managing different branches can make it difficult to maintain consistent inventory records, track business performance and control staff access.",

      approach:
        "Develop a centralized business management system with branch-aware workflows and role-based permissions.",

      contribution:
        "Worked across the frontend and backend of the application, including authentication, business operations, inventory workflows and API integration.",

      features: [
        "Business dashboard",
        "Multi-branch management",
        "Inventory management",
        "Sales and expense tracking",
        "Worker management",
        "Role-based access control",
        "Business performance reporting",
      ],
    },

    featured: true,

    live: "https://work-wave-nine.vercel.app/",

    github: "https://github.com/mickeyweb1/WorkWave",
  },


  // ==========================================
  // 3. NUVORA
  // ==========================================

  {
    slug: "nuvora",
    type: "product",
    visual: "nuvora",

    title: "Nuvora",

    category: "School Management",

    artLabel: "Better school administration.",

    description:
      "A school management application designed to simplify administrative activities such as managing students, school fees, staff, income and expenses.",

    overview:
      "Nuvora is a collaborative school management project designed to make important school administrative activities easier to organize and manage.",

    role: "Frontend developer · Team of three",

    status: "Team project",

    highlight: "Collaborative development",

    technologies: [
      "React",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express",
      "SQL",
    ],

    caseStudy: {
      challenge:
        "Schools handle several administrative activities that can become difficult to organize when information is scattered.",

      approach:
        "Develop a school management interface that brings important school operations into a centralized experience.",

      contribution:
        "Worked as the frontend developer in a team of three, focusing on the user interface and frontend implementation.",

      features: [
        "School administration interface",
        "Student management",
        "School fee management",
        "Staff management",
        "Financial management",
      ],
    },

    featured: true,

    live: "https://petra-school-project.vercel.app/",

    github: "https://github.com/Michael-aal/petra-school-project",
  },


  // ==========================================
  // 4. LUMIERE
  // ==========================================

  {
    slug: "lumiere",
    type: "product",
    visual: "lumiere",

    title: "Lumiere",

    category: "E-commerce",

    artLabel: "A refined shopping experience.",

    description:
      "A perfume web application developed with React and modern styling technologies, focused on presenting products through a clean shopping experience.",

    overview:
      "Lumiere is a perfume-focused web application built to demonstrate product presentation, interface design and responsive frontend development.",

    role: "Frontend development",

    status: "Web project",

    highlight: "Product-focused interface",

    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Tailwind CSS",
      "React Router",
    ],

    caseStudy: {
      challenge:
        "Product-based websites need to present their products clearly while maintaining a consistent and easy-to-use interface.",

      approach:
        "Create a responsive product experience with reusable React components and structured page layouts.",

      contribution:
        "Frontend development using React, CSS and reusable interface components.",

      features: [
        "Product presentation",
        "Responsive layouts",
        "Reusable React components",
        "Structured navigation",
      ],
    },

    featured: true,

    live: "https://lumiere-delta-seven.vercel.app",

    github: "https://github.com/mickeyweb1/Lumiere",
  },


  // ==========================================
  // 5. RCCG
  // ==========================================

  {
    slug: "rccg",
    type: "in-progress",
    visual: "rccg",

    title: "RCCG Church Website",

    category: "Community Website",

    artLabel: "Connecting a church community.",

    description:
      "A church website project being developed to provide a central platform for church information, programmes, sermons, prayer requests and giving.",

    overview:
      "A website project intended to help a church communicate with members and visitors through an organized online presence.",

    role: "Frontend development",

    status: "In progress",

    highlight: "Currently developing",

    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "React Router",
    ],

    caseStudy: {
      challenge:
        "Church information, programmes and communication channels need a central online presence that visitors and members can access.",

      approach:
        "Develop a responsive website with dedicated sections for church information, services, programmes and communication.",

      contribution:
        "Building the frontend structure and user experience.",

      features: [
        "Church information",
        "Programmes and service information",
        "Sermon content sections",
        "Prayer request experience",
        "Online giving section",
      ],
    },

    featured: false,

    github: "https://github.com/mickeyweb1/RCCG",
  },


  // ==========================================
  // 6. ELITE SCHOOL
  // ==========================================

  {
    slug: "elite-school",
    type: "practice",
    visual: "elite-school",

    title: "Elite School Website",

    category: "Education",

    description:
      "A responsive school website built to present school information, admissions and other important pages.",

    role: "Frontend developer",

    technologies: [
      "React",
      "CSS",
      "JavaScript",
    ],

    image: eliteSchoolImage,

    featured: false,

    live: "https://elite-school-site.vercel.app",

    github: "https://github.com/mickeyweb1/Elite-school",
  },


  // ==========================================
  // 7. CHESS GAME
  // ==========================================

  {
    slug: "chess-game",
    type: "practice",

    title: "Chess Game",

    category: "JavaScript Project",

    description:
      "A browser-based chess game created with HTML, CSS and JavaScript.",

    role: "Frontend developer",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    image: chessImage,

    featured: false,

    live: "https://mickeyweb1.github.io/Chess-Game/",

    github: "https://github.com/mickeyweb1/Chess-Game",
  },


  // ==========================================
  // 8. CALCULATOR
  // ==========================================

  {
    slug: "calculator",
    type: "practice",

    title: "Calculator",

    category: "JavaScript Project",

    description:
      "A collaborative calculator project built using HTML, CSS and JavaScript.",

    role: "Collaborative developer",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    image: calculatorImage,

    featured: false,

    live: "https://mickeyweb1.github.io/Colab-Project/",

    github: "https://github.com/mickeyweb1/Colab-Project",
  },


  // ==========================================
  // 9. SILVERPOLY
  // ==========================================

  {
    slug: "silverpoly",
    type: "practice",

    title: "Silverpoly",

    category: "Business Website",

    description:
      "A responsive business landing page built using HTML and CSS.",

    role: "Frontend developer",

    technologies: [
      "HTML",
      "CSS",
    ],

    image: silverpolyImage,

    featured: false,

    live: "https://mickeyweb1.github.io/Silverpoly/",

    github: "https://github.com/mickeyweb1/Silverpoly",
  },
];

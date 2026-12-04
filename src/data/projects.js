export const projects = [
    { id: 'studyhub', title: 'StudyHub' },
    { id: 'inventlab', title: 'InventLab' },
    { id: 'shophub', title: 'ShopHub' },
    { id: 'urbanmart', title: 'UrbanMart' },
    { id: 'chatspark', title: 'ChatSpark' },
];

export const projectsData = [
    {
        id: 'studyhub',
        title: 'StudyHub',
        year: '2025–2026',
        description:
            'A student-focused web platform for sharing study notes and practicing MCQ-based quizzes for selected subjects.',
        problem:
            'Students often struggle to find organized study notes and reliable self-assessment tools in one place, especially for specific subjects.',
        solution:
            'Built a centralized platform where students can access subject-wise notes, take quizzes, and track their learning activity through a clean and simple interface.',
        whyBuilt: "I built StudyHub after noticing how difficult it was for students to manage notes and self-assessment in one place. This project allowed me to apply full-stack concepts while solving a real problem faced by students.",
        longDescription:
            'StudyHub is a web application designed to help students learn more effectively by combining note-sharing and quiz-based self-assessment. The platform focuses on simplicity and usability, allowing students to quickly find relevant notes and test their understanding using MCQs. It was built as a college minor project with an emphasis on practical features and clean UI.',
        features: [
            'Subject-wise note sharing',
            'MCQ-based quizzes for self-assessment',
            'Simple and clean user interface',
            'Responsive design for mobile and desktop',
            'Easy navigation between notes and quizzes',
            'Basic user activity tracking',
        ],
        challenges: [
            'Designing a clear structure for notes and quizzes',
            'Managing application state across different sections',
            'Ensuring smooth navigation and user experience',
            'Balancing feature development alongside regular college studies',
        ],
        learnings: [
            'Improved understanding of React component architecture',
            'Learned how to manage state in a medium-sized application',
            'Gained experience building real-world features instead of demo apps',
            'Understood the importance of UI clarity and usability for students',
        ],
        screenshots: [
            {
                id: "dashboard",
                title: "Dashboard Overview",
                description: "Displays user statistics, recent activity, quizzes attempted, and quick actions for notes and quizzes.",
                image: "/Projects/studyhub/dashboard.PNG",
                width: 1366,
                height: 679,
                feature: "User Overview & Analytics"
            },
            {
                id: "notes",
                title: "Notes Explorer",
                description: "Browse, filter, preview, and download subject-wise notes shared by students.",
                image: "/Projects/studyhub/notes.PNG",
                width: 1361,
                height: 679,
                feature: "Notes Management"
            },
            {
                id: "create-note",
                title: "Create & Upload Notes",
                description: "Allows users to create notes with subject selection, content editor, and file attachments.",
                image: "/Projects/studyhub/createnotes.PNG",
                width: 954,
                height: 660,
                feature: "Content Creation"
            },
            {
                id: "quizzes",
                title: "Quiz Library",
                description: "Explore quizzes by subject and difficulty level with details like time limit and total questions.",
                image: "/Projects/studyhub/quiz.PNG",
                width: 1364,
                height: 678,
                feature: "Quiz Discovery"
            },
            {
                id: "quiz-interface",
                title: "Quiz Attempt Interface",
                description: "Interactive MCQ-based quiz interface with progress tracking and time management.",
                image: "/Projects/studyhub/quizinterface.PNG",
                width: 1366,
                height: 682,
                feature: "Assessment & Interaction"
            },
            {
                id: "profile",
                title: "User Profile & Activity",
                description: "Shows user information, performance stats, created content, and recent quiz activity.",
                image: "/Projects/studyhub/profile.png",
                width: 1366,
                height: 1298,
                feature: "User Profile & Progress"
            }
        ],


        role: 'Full Stack Developer',
        roleDescription: 'Built StudyHub as a solo full-stack project from idea to implementation. Worked on frontend UI development, backend API integration, database design, and core features like notes and quizzes. Focused on building a functional, scalable learning platform while improving real-world full-stack development skills.',
        responsibilities: [
            'Designed and developed the frontend using React and Tailwind CSS',
            'Implemented responsive layouts for notes, quizzes, and dashboards',
            'Built and integrated RESTful APIs for core application features',
            'Implemented quiz functionality including MCQs, scoring, and attempts',
            'Managed application state and handled client-side validation',
            'Deployed the application and handled basic performance optimizations',
        ],

        technologies: ['React', 'Tailwind CSS', 'Zustand','Node.js', 'Express', 'JWT Authentication', 'MongoDB',],
        links: {
            github: 'https://github.com/akrathor18/Note-sharing-app',
            live: 'https://studyhub-dev.web.app/',
        },
        stats: {
            duration: '4 months',
            teamSize: 'Solo',
            status: 'Completed',
        },
    },
    {
    id: 'chatspark',
    title: 'ChatSpark',
    year: '2026',
    description:
        'A modern real-time chat application that enables instant messaging, user presence tracking, authentication, and seamless communication through WebSockets.',

    problem:
        'Many messaging platforms are either overly complex, resource-heavy, or lack customization opportunities for learning real-time application development. Building a scalable chat system involves challenges such as real-time communication, state synchronization, authentication, and user experience.',

    solution:
        'Developed a full-stack real-time messaging platform that allows users to communicate instantly, view online status, receive notifications, reply to messages, and manage conversations through a responsive and intuitive interface.',

    whyBuilt:
        "I built ChatSpark to gain hands-on experience with real-time systems and WebSocket communication. I wanted to understand how modern messaging platforms work behind the scenes, including authentication, socket management, conversation handling, and real-time updates.",

    longDescription:
        'ChatSpark is a real-time messaging platform inspired by modern communication applications. It enables users to connect, exchange messages instantly, view typing indicators, track online presence, and manage conversations in a clean and responsive interface. The project focuses on performance, scalability, and user experience while implementing industry-standard practices such as JWT authentication, OAuth integration, and Socket.IO-powered communication.',

features: [
    'Real-time messaging with Socket.IO',
    'User authentication and authorization',
    'Google OAuth and GitHub OAuth login',
    'Online and offline user presence tracking',
    'Typing indicators',
    'Message reply functionality',
    'Unread message counters',
    'Conversation management',
    'Code syntax highlighting for developers',
    'Support for sharing code snippets within chats',
    'Responsive chat interface',
    'Protected routes and secure API access',
    'Session persistence',
    'Modern and intuitive user experience',
],

challenges: [
    'Managing Socket.IO connections and user presence',
    'Synchronizing real-time messages across clients',
    'Implementing message reply functionality',
    'Rendering code snippets with proper syntax highlighting',
    'Handling authentication with multiple providers',
    'Maintaining consistent application state',
    'Implementing auto-scroll behavior during active conversations',
    'Optimizing performance for real-time updates',
    'Managing unread message counts and notifications',
],
learnings: [
    'Deepened understanding of WebSocket communication and Socket.IO',
    'Learned how real-time messaging systems are architected',
    'Implemented syntax highlighting for code-sharing experiences',
    'Improved backend API design and authentication workflows',
    'Gained experience with state management in complex applications',
    'Understood challenges of synchronization between frontend and backend',
    'Learned best practices for scalable chat application development',
    'Enhanced debugging and problem-solving skills for real-time systems',
],

    screenshots: [
        {
            id: "login",
            title: "Authentication Page",
            description: "Secure login and registration system with support for OAuth providers and JWT authentication.",
            image: "/Projects/chatspark/login.png",
            width: 1326,
            height: 653,
            feature: "Authentication"
        },
        {
            id: "chat-list",
            title: "Conversation Sidebar",
            description: "Displays user conversations, unread message counts, and online presence indicators.",
            image: "/Projects/chatspark/sidebar.png",
            width: 339,
            height: 676,
            feature: "Conversation Management"
        },
        {
            id: "chat-window",
            title: "Real-Time Chat Interface",
            description: "Interactive messaging interface supporting instant message delivery and reply functionality.",
            image: "/Projects/chatspark/chat-window.png",
            width: 978,
            height: 676,
            feature: "Real-Time Messaging"
        },
        {
            id: "code-snippet",
            title: "Code Sharing & Syntax Highlighting",
            description: "Developers can share code snippets directly in chat with automatic syntax highlighting for improved readability and collaboration.",
            image: "/Projects/chatspark/code.png",
            width: 973,
            height: 675,
            feature: "Developer-Friendly Messaging"
        },
        {
            id: "typing",
            title: "Typing Indicators",
            description: "Shows real-time typing activity to improve communication experience.",
            image: "/Projects/chatspark/typing.png",
            width: 976,
            height: 675,
            feature: "Live User Activity"
        },
        {
            id: "profile",
            title: "User Profile",
            description: "Manage profile information and account settings.",
            image: "/Projects/chatspark/profile.png",
            width: 1366,
            height: 1691,
            feature: "User Management"
        },
    ],

    role: 'Full Stack Developer',

    roleDescription:
        'Built ChatSpark as a solo full-stack project from concept to deployment. Designed the frontend architecture, developed backend APIs, implemented real-time communication using Socket.IO, integrated authentication providers, and managed database design. Focused on creating a scalable and production-ready messaging platform.',

    responsibilities: [
        'Designed and developed the frontend using Next.js and TypeScript',
        'Built RESTful APIs using Node.js and Express.js',
        'Implemented real-time communication with Socket.IO',
        'Integrated JWT authentication and OAuth providers',
        'Designed MongoDB schemas for users, conversations, and messages',
        'Implemented typing indicators, online presence, and reply functionality',
        'Managed application state and frontend performance optimizations',
        'Handled deployment and production configuration',
    ],

    technologies: [
        'Next.js',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'JWT Authentication',
        'Google OAuth',
        'GitHub OAuth',
        'Zustand'
    ],

    links: {
        github: 'https://github.com/akrathor18/chatSpark/',
        live: 'https://chatspark-dev.vercel.app/',
    },

    stats: {
        duration: '3 months',
        teamSize: 'Solo',
        status: 'Completed',
    },
},
    {
        id: 'urbanmart',
        title: 'UrbanMart',
        year: '2026',
        description:
            'A full-stack production-style e-commerce platform with advanced filtering, cart & wishlist management, Razorpay payment integration, and a complete order lifecycle system.',

        problem:
            'Many beginner e-commerce projects focus only on UI and basic CRUD operations, lacking real-world features like stock validation, secure payment processing, structured order states, and scalable database design.',

        solution:
            'Built a complete e-commerce system with structured relational schema, stock-aware cart logic, secure Razorpay payment integration with backend verification, order lifecycle management, server-side filtering & pagination, and clean state handling to simulate real-world business logic.',

        whyBuilt:
            "I built UrbanMart to go beyond a basic shopping website and understand how real e-commerce systems work internally. I wanted to design proper database relationships, implement secure payment verification, handle order states correctly, and build production-level backend logic instead of just focusing on UI.",

        longDescription:
            'UrbanMart is a full-stack e-commerce application designed to simulate real-world online shopping platforms. It includes advanced filtering, sorting, server-side pagination, stock validation before checkout, wishlist functionality, and structured order creation. Razorpay is integrated for secure online payments with backend signature verification and order status updates. The backend is built using Node.js with Prisma ORM and PostgreSQL, ensuring a relational and scalable database design. This project helped me understand payment gateway integration, business logic implementation, and handling complex user flows like cart management and transaction states.',

        features: [
            'Advanced product filtering and sorting',
            'Server-side pagination for performance optimization',
            'Stock-aware quantity selection and validation',
            'Cart and wishlist management',
            'Complete checkout and order creation flow',
            'Razorpay payment gateway integration',
            'Backend signature verification for secure payment validation',
            'Structured order lifecycle (CREATED → PENDING_PAYMENT → PAID → FAILED → EXPIRED)',
            'Secure authentication with JWT',
        ],

        challenges: [
            'Designing a normalized relational database schema using Prisma',
            'Handling order state transitions correctly',
            'Integrating Razorpay and implementing secure signature verification',
            'Preventing overselling with stock validation logic',
            'Managing complex cart state across multiple pages',
            'Implementing pagination and filtering efficiently',
        ],

        learnings: [
            'Deepened understanding of relational database modeling',
            'Learned how real-world e-commerce payment systems operate',
            'Gained hands-on experience integrating Razorpay payment gateway',
            'Understood the importance of backend payment verification and security',
            'Improved backend API structuring and modularization',
            'Strengthened full-stack debugging and optimization skills',
        ],

        screenshots: [
            {
                id: "homepage",
                title: "Homepage & Product Listing",
                description: "Displays featured products with filtering, sorting, and pagination options.",
                image: "/Projects/urbanmart/homepage.png",
                width: 1366,
                height: 2045,
                feature: "Product Discovery"
            },
            {
                id: "product-details",
                title: "Product Details Page",
                description: "Shows detailed product information with stock validation and quantity selection.",
                image: "/Projects/urbanmart/product.PNG",
                width: 890,
                height: 680,
                feature: "Product Information & Stock Logic"
            },
            {
                id: "cart",
                title: "Cart & Wishlist",
                description: "Users can manage cart items, update quantities, and move items to wishlist.",
                image: "/Projects/urbanmart/cart.PNG",
                width: 1350,
                height: 678,
                feature: "Cart Management"
            },
            {
                id: "checkout",
                title: "Checkout Flow",
                description: "Structured checkout system with order summary and validation before order creation.",
                image: "/Projects/urbanmart/checkout.png",
                width: 1366,
                height: 1577,
                feature: "Order Processing"
            },
            {
                id: "payment",
                title: "Secure Payment Integration (Razorpay)",
                description: "Integrated Razorpay checkout for secure online payments with backend verification and order status updates.",
                image: "/Projects/urbanmart/payment.PNG",
                width: 1366,
                height: 681,
                feature: "Payment Processing & Order Lifecycle"
            },
            {
                id: "profile",
                title: "User Profile Dashboard",
                description: "Displays user account details, personal information, and quick access to order history and account settings.",
                image: "/Projects/urbanmart/profile.png",
                width: 1366,
                height: 1345,
                feature: "User Account Management"
            },
            {
                id: "order-history",
                title: "Order History",
                description: "Shows a list of all previous orders with status indicators (CREATED, PAID, FAILED, EXPIRED) and summary details.",
                image: "/Projects/urbanmart/orderHistory.PNG",
                width: 1341,
                height: 675,
                feature: "Order Tracking & Status Overview"
            },
            {
                id: "order-details",
                title: "Order Details View",
                description: "Detailed breakdown of a selected order including products, quantity, pricing, payment status, and timestamps.",
                image: "/Projects/urbanmart/orderDetails.png",
                width: 1366,
                height: 2008,
                feature: "Order Lifecycle & Transaction Insights"
            }
        ],

        role: 'Full Stack Developer',

        roleDescription:
            'Built UrbanMart as a full-stack project focusing heavily on backend architecture, database schema design, and business logic implementation. Designed relational models using Prisma, implemented authentication and role-based access, and developed both customer and admin interfaces.',

        responsibilities: [
            'Designed relational database schema using Prisma & PostgreSQL',
            'Developed RESTful APIs for products, cart, and orders',
            'Implemented order lifecycle state management',
            'Built responsive UI using React and Tailwind CSS',
            'Implemented authentication and protected routes',
            'Optimized queries using server-side pagination and filtering',
            'Tested edge cases like stock mismatch and failed orders',
        ],

        technologies: [
            'React',
            'Tailwind CSS',
            'Node.js',
            'Express.js',
            'Prisma ORM',
            'PostgreSQL',
            'JWT Authentication'
        ],

        links: {
            live: 'https://urbanmart-dev.web.app/',
            github: 'http://github.com/akrathor18/urbanmart',
        },

        stats: {
            duration: '2 weeks (~120+ focused development hours)',
            teamSize: 'Solo',
            status: 'Completed',
        },
    },
    {
        id: 'inventlab',
        title: 'InventLab',
        year: '2025',
        description:
            'A real-time inventory management system built during a hackathon to track stock, sales, and inventory movements.',
        problem:
            'Small businesses and teams often lack a simple system to track inventory changes, sales, and stock levels in real time.',
        solution:
            'Developed an inventory management system that allows users to manage products, update stock on sales or restocks, and view inventory activity through a dashboard.',

        whyBuilt: "I built InventLab during a hackathon to understand how real-world inventory systems work under time constraints. The goal was to design a practical solution for tracking stock movements while collaborating effectively as a team.",
        longDescription:
            'InventLab is a hackathon-built inventory management system focused on simplicity and real-time tracking. The application allows teams to manage products, monitor stock levels, and log inventory actions such as sales and restocking. The project emphasized teamwork, clear API design, and building practical features within a limited time frame.',
        features: [
            'Product creation and management',
            'Real-time stock updates',
            'Inventory action logs (sale, restock)',
            'Low-stock indicators',
            'Dashboard overview of inventory status',
            'Role-based workflow for team usage',
        ],
        challenges: [
            'Building multiple features within a limited hackathon timeframe',
            'Designing a clear inventory update flow',
            'Handling concurrent stock updates safely',
            'Collaborating efficiently with team members under time pressure',
        ],
        learnings: [
            'Improved understanding of inventory management logic',
            'Learned to design APIs quickly and efficiently',
            'Gained experience working in a team-based development environment',
            'Understood the importance of clear task division during hackathons',
        ],
        screenshots: [
            {
                id: "dashboard",
                title: "Inventory Dashboard",
                description: "Provides a real-time overview of stock levels, products, categories, low-stock alerts, and recent inventory activity.",
                image: "/Projects/inventlabs/dashboard.PNG",
                width: 1366,
                height: 682,
                feature: "Inventory Analytics"
            },
            {
                id: "inventory",
                title: "Inventory Management",
                description: "Manage products with stock levels, categories, thresholds, and real-time status indicators.",
                image: "/Projects/inventlabs/inventory.PNG",
                width: 1360,
                height: 633,
                feature: "Product & Stock Management"
            },
            {
                id: "add-product",
                title: "Add New Product",
                description: "Form to add new products with SKU, barcode, category, stock quantity, threshold alerts, and expiry date support.",
                image: "/Projects/inventlabs/addproducts.png",
                width: 1366,
                height: 928,
                feature: "Product Creation"
            },
            {
                id: "categories",
                title: "Category Management",
                description: "Create and manage product categories to organize inventory efficiently.",
                image: "/Projects/inventlabs/category.PNG",
                width: 1366,
                height: 646,
                feature: "Category Organization"
            },
            {
                id: "inventory-logs",
                title: "Inventory Logs",
                description: "Tracks all inventory movements such as stock additions, removals, and updates with user and timestamp details.",
                image: "/Projects/inventlabs/inventorylogs.png",
                width: 1366,
                height: 679,
                feature: "Audit & Tracking"
            },
            {
                id: "reports",
                title: "Reports & Analytics",
                description: "Visual analytics including stock distribution, deficit analysis, and product-wise inventory reports.",
                image: "/Projects/inventlabs/reports.png",
                width: 1366,
                height: 1358,
                feature: "Reporting & Insights"
            }
        ],

        role: 'Full Stack Developer',
        roleDescription: 'Built InventLab as a full-stack inventory management system to track products, stock movements, and sales. Worked on designing the backend APIs, database schema, and frontend dashboards. Focused on building a reliable system with clear inventory logs, role-based actions, and real-time insights.',
        responsibilities: [
            'Designed database schema for products, stock, sales, and inventory logs',
            'Built RESTful APIs using Node.js and Express for inventory operations',
            'Implemented stock actions such as sales, returns, and restocking',
            'Developed dashboard UI for inventory tracking and activity logs',
            'Added role-based access logic for admin and staff users',
            'Handled data validation and error handling across the application',
        ],

        technologies: ['Next.js', 'Zustand','Node.js', 'Express', 'SQLite', 'Tailwind CSS'],
        links: {
            github: 'https://github.com/Kashina69/InventLabs/',
            live: 'https://invent-labs-frontend.vercel.app/',
        },
        stats: {
            duration: '48 hours (Hackathon)',
            teamSize: '3 members',
            status: 'Prototype',
        },
    },

    {
        id: 'shophub',
        title: 'ShopHub',
        year: '2025',
        description:
            'A frontend-focused e-commerce application that simulates a modern online shopping experience with product browsing and cart management.',
        problem:
            'Many beginner e-commerce projects lack realistic UI flows and proper state handling for shopping interactions.',
        solution:
            'Built a responsive frontend application that allows users to browse products, filter categories, manage a cart, and experience a clean e-commerce UI similar to real-world platforms.',
        whyBuilt: "I built ShopHub to practice designing realistic e-commerce UI flows and managing complex frontend state. The project helped me understand how real shopping experiences are structured on modern platforms.",
        longDescription:
            'ShopHub is a frontend-only e-commerce project built to strengthen UI design, component architecture, and state management skills. The application focuses on realistic shopping flows such as product listing, category filtering, cart updates, and responsive layouts. While it does not include backend or payment integration, it closely mirrors real e-commerce user experiences.',
        features: [
            'Product listing with category-based filtering',
            'Shopping cart management',
            'Responsive layout for mobile and desktop',
            'Reusable and modular UI components',
            'Clean and modern user interface',
            'Client-side state management for cart and products',
        ],
        challenges: [
            'Managing cart state across multiple components',
            'Designing reusable UI components for scalability',
            'Handling dynamic UI updates efficiently',
            'Ensuring responsive behavior across different screen sizes',
        ],
        learnings: [
            'Strengthened understanding of React component structure',
            'Improved frontend state management skills',
            'Learned to design realistic UI flows for e-commerce applications',
            'Gained confidence building larger frontend-only projects',
        ],
        screenshots: [
            {
                id: "home",
                title: "Home Page",
                description: "Landing page showcasing featured products, key benefits like free shipping and secure payments, and a clear call-to-action.",
                image: "/Projects/shophub/home.PNG",
                width: 1366,
                height: 681,
                feature: "Product Discovery"
            },
            {
                id: "products",
                title: "Product Listing",
                description: "Browse all products with category filters, price range selection, sorting options, and wishlist support.",
                image: "/Projects/shophub/products.PNG",
                width: 1366,
                height: 677,
                feature: "Product Browsing & Filtering"
            },
            {
                id: "categories",
                title: "Product Categories",
                description: "Explore products by category such as Audio, Wearables, and Accessories for easier navigation.",
                image: "/Projects/shophub/categories.PNG",
                width: 1365,
                height: 675,
                feature: "Category-Based Navigation"
            },
            {
                id: "cart",
                title: "Shopping Cart",
                description: "View selected products, adjust quantities, remove items, and see real-time price calculations.",
                image: "/Projects/shophub/cart.PNG",
                width: 1366,
                height: 677,
                feature: "Cart Management"
            },
            {
                id: "checkout",
                title: "Checkout Page",
                description: "Secure checkout flow with shipping details, GST calculation, order summary, and payment confirmation.",
                image: "/Projects/shophub/checkout.PNG",
                width: 1366,
                height: 679,
                feature: "Order Processing"
            },
            {
                id: "profile",
                title: "User Profile",
                description: "Manage personal information, address details, and account settings from a centralized profile page.",
                image: "/Projects/shophub/profile.PNG",
                width: 1358,
                height: 678,
                feature: "User Account Management"
            },
            {
                id: "contact",
                title: "Contact & Support",
                description: "Contact page with business details and a support form for customer inquiries.",
                image: "/Projects/shophub/contact.PNG",
                width: 1366,
                height: 677,
                feature: "Customer Support"
            }
        ],

        role: 'Frontend Developer',
        roleDescription:
            'Developed ShopHub as a solo frontend-focused e-commerce project to practice building realistic shopping interfaces. Worked on UI design, component architecture, and client-side state management to simulate real-world product browsing and cart interactions.',
        responsibilities: [
            'Designed and implemented the complete frontend UI using React and Tailwind CSS',
            'Built product listing and category-based filtering functionality',
            'Implemented shopping cart logic with client-side state management',
            'Created reusable and modular UI components for scalability',
            'Handled dynamic UI updates based on user interactions',
            'Ensured responsive design across mobile and desktop devices',
        ],

        technologies: ['React', 'JavaScript', 'Tailwind CSS'],
        links: {
            github: 'https://github.com/akrathor18/ShopHub',
            live: 'https://shophub-dev.web.app/',
        },
        stats: {
            duration: '3 weeks',
            teamSize: 'Solo',
            status: 'Completed',
        },
    },

];
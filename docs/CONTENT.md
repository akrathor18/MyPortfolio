# Portfolio content — factual reference

The profile and skill list below were supplied by the owner for Phase 2. Featured project summaries are based on their source repositories. Deployment behavior and usage metrics require separate verification.

## Professional profile

- Name: Ashish Kumar
- Headline: Full-Stack Developer
- Location: Chandigarh, India
- Focus: Building web applications with React, Next.js and Node.js, connecting interfaces to APIs and databases such as MongoDB and PostgreSQL.
- Education: Diploma in Computer Science Engineering, Chandigarh College of Engineering and Technology (Diploma Wing), completed in 2026 with 81.9% overall.
- Industrial training: Approximately six months of industrial training in web development at IndyBytes, Mohali, Punjab, in 2026.

- Availability: Open to work. The owner requested ?Available for opportunities? in the hero editor.

### Experience copy

"I completed approximately six months of industrial training at IndyBytes in Mohali. My focus is full-stack web development, from building interfaces to designing APIs and working with databases."

The existing Journey component is a personal learning timeline and is inactive. Phase 4.5 presents the verified training in a dedicated Experience section.

### Owner confirmation needed

- Confirm the official training title, exact dates, and responsibilities that may be published. The training summary omits these details.
- Review the already-public contact address before changing it.
- Confirm any project usage, duration, and performance metrics before adding them to the featured summaries. The reported StudyHub active-user count and UrbanMart development-hours estimate are withheld.

## Skills

- Frontend: HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS.
- Backend: Node.js, Express.js, REST APIs, Socket.IO, JWT authentication.
- Databases and data management: MongoDB, PostgreSQL, Redis, Mongoose, Prisma.
- Tools and platforms: Git, GitHub, Docker, Postman, Firebase, Render, Vercel, Cloudinary.

## Featured projects

### StudyHub

Student notes and quiz platform built with React, Express, MongoDB, and Cloudinary. Verified authentication, notes management, quizzes, activity and streak tracking, Redis note caching, and Redis-backed authentication rate limiting.

- Source evidence: [note cache](https://github.com/akrathor18/Note-sharing-app/blob/3477ad860e714fb3ed674db750c95fc635fb9945/backend/controllers/notes.controller.js), [authentication routes](https://github.com/akrathor18/Note-sharing-app/blob/3477ad860e714fb3ed674db750c95fc635fb9945/backend/routes/auth.routes.js), and the [repository README](https://github.com/akrathor18/Note-sharing-app/blob/3477ad860e714fb3ed674db750c95fc635fb9945/README.md).
- Live: https://studyhub-dev.web.app/

### ChatSpark

Real-time messaging app built with Next.js, TypeScript, Express, MongoDB, and Socket.IO. Verified OAuth, presence, typing indicators, read receipts, and virtualized messages. Message bodies are encrypted on the server before storage using AES-256-GCM.

- Source evidence: [repository README](https://github.com/akrathor18/ChatSpark/blob/68586fd3ec60b208c605cb6aad22c50fb13c2b9c/README.md), [message service](https://github.com/akrathor18/ChatSpark/blob/68586fd3ec60b208c605cb6aad22c50fb13c2b9c/server/src/services/message.service.ts), and [encryption implementation](https://github.com/akrathor18/ChatSpark/blob/68586fd3ec60b208c605cb6aad22c50fb13c2b9c/server/src/utils/encryption.ts).
- Live: https://chatspark-dev.vercel.app/

### UrbanMart

Full-stack e-commerce project built with React, Express, Prisma, and PostgreSQL. Verified cart, wishlist, checkout, Razorpay payment verification, order management, and stock updates. Commercial transactions and production-scale traffic are outside the verified scope.

- Source evidence: [repository README](https://github.com/akrathor18/urbanmart/blob/ffb6186ffb3fee161acd76f64746dccc6d22b1d7/README.md), [payment service](https://github.com/akrathor18/urbanmart/blob/ffb6186ffb3fee161acd76f64746dccc6d22b1d7/server/src/services/payment.service.js), and [order service](https://github.com/akrathor18/urbanmart/blob/ffb6186ffb3fee161acd76f64746dccc6d22b1d7/server/src/services/order.service.js).
- Live: https://urbanmart-dev.web.app/

### Other projects

InventLab and ShopHub repository checks for Phase 5 are recorded below.

### InventLab

The repository display name is **Invent Labs**. The portfolio label **InventLab** is retained to preserve the existing project name and route. Its README identifies the project as a hackathon collaboration by Prince Rawat and Ashish. The source tree supports Next.js/TypeScript, Express/TypeScript, SQLite through Sequelize, authenticated product routes with admin-only mutations, threshold-based low-stock queries, dashboard aggregate queries, and inventory logs. The checked source uses ordinary API requests. It contains no Socket.IO, WebSocket, Server-Sent Events or polling-based inventory refresh. Use “stock updates” and “dashboard summary” rather than “real-time updates.” The README's “real-time insights” wording is broader than the inspected implementation evidence.

- Repository reviewed read-only at revision `cbcd174e463666fc5115478b64b418bb2156d1cf`: [InventLab](https://github.com/Kashina69/InventLabs/tree/cbcd174e463666fc5115478b64b418bb2156d1cf).
- Project name, hackathon attribution, intended purpose and stack: repository README. Route authorization: `server/src/modules/product/product.route.ts`. Threshold alert and summary behavior: `server/src/modules/alerts/alerts.controller.ts` and `server/src/modules/dashboard/dashboard.controller.ts`.
- The README documents real-time updates, analytics, reports and email alerts. Source inspection did not verify push-based live updates or every advertised report/notification flow. Competition placement or awards are not claimed.

### ShopHub

The repository README and source identify a React/Vite/Tailwind storefront hosted on Firebase. Product browsing, filtering, wishlist and cart state use React application context; cart and wishlist are persisted in local storage. Checkout waits locally to simulate processing, creates a browser-stored order and collects no payment. Orders and account state are local to that browser. The design screenshot and source links remain the existing verified project destinations.

- Repository reviewed read-only at revision `6f786df95e2331c373fe195772c2dc5dafdc769d`: [ShopHub](https://github.com/akrathor18/ShopHub/tree/6f786df95e2331c373fe195772c2dc5dafdc769d).
- README and implementation inspected in `src/App.jsx`, `src/utils/localStorage.js`, and `src/pages/Checkout.jsx`.
- No backend, payment collection, server order persistence or production transaction is represented in this case study.

### Evidence classification

- **Source-code verified:** implementation paths read from the project repositories at the revisions linked here. This establishes code behavior, not deployment or operational reliability.
- **Documentation supported:** README descriptions that are not independently confirmed in the inspected implementation are called out as such and are not expanded into stronger claims.
- **Owner confirmed:** the owner confirmed the GitHub contribution calendar is visible. This does not verify project deployment behavior or project metrics.
- **Unverified:** InventLab push/live update delivery and some README-listed reporting and notification claims. No production scale, performance numbers, commercial outcomes, guarantee, award or competition ranking is asserted.

## Links
- Portfolio: https://ashish-codes.web.app/
- GitHub: https://github.com/akrathor18
- LinkedIn: https://www.linkedin.com/in/ashishkumartech/

## Resume
The owner updates the PDF directly on GitHub. Keep the existing URL and browser behavior as documented in [Architecture](ARCHITECTURE.md).

## Publishing rules
Verify links, resume version, employment dates, project capabilities and quantitative claims. Never invent metrics, awards, testimonials or responsibilities. Distinguish personal projects, training and client work. Do not disclose confidential client details.

## Phase 4.7 case-study evidence

The owner confirmed the actual GitHub calendar is visible. The following source revisions support the engineering articles. A diagram follows one named operation in each application.

| Project | Operation traced | Evidence |
|---|---|---|
| StudyHub | Paginated note queries, five-minute Redis entries and invalidation after writes | [Notes controller](https://github.com/akrathor18/Note-sharing-app/blob/3477ad860e714fb3ed674db750c95fc635fb9945/backend/controllers/notes.controller.js) |
| ChatSpark | Conversation access, server-side encryption, temporary IDs for optimistic messages and reset-token expiry | [Message service](https://github.com/akrathor18/ChatSpark/blob/ff445eba6fe688e9687db69f9649283655eac374/server/src/services/message.service.ts), [client store](https://github.com/akrathor18/ChatSpark/blob/ff445eba6fe688e9687db69f9649283655eac374/client/features/chat/store/useMessageStore.ts), [account service](https://github.com/akrathor18/ChatSpark/blob/ff445eba6fe688e9687db69f9649283655eac374/server/src/services/auth.service.ts) |
| UrbanMart | Order price snapshots, signature verification and separate stock-update paths for Razorpay and COD | Payment and order services linked in the UrbanMart entry above |
| InventLab | Admin-gated product mutations, SQLite via Sequelize, per-product stock thresholds and dashboard counts | [Product routes](https://github.com/Kashina69/InventLabs/blob/cbcd174e463666fc5115478b64b418bb2156d1cf/server/src/modules/product/product.route.ts), [dashboard controller](https://github.com/Kashina69/InventLabs/blob/cbcd174e463666fc5115478b64b418bb2156d1cf/server/src/modules/dashboard/dashboard.controller.ts) |
| ShopHub | React app context, browser-persisted cart and simulated checkout | [Application state](https://github.com/akrathor18/ShopHub/blob/6f786df95e2331c373fe195772c2dc5dafdc769d/src/App.jsx), [checkout](https://github.com/akrathor18/ShopHub/blob/6f786df95e2331c373fe195772c2dc5dafdc769d/src/pages/Checkout.jsx) |

InventLab’s source supports dashboard queries and role-specific workflows. Cross-client push delivery and live analytics for every chart remain unverified. The case studies describe implemented paths without claims about deployment scale, commercial transactions or measured performance.

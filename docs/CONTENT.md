# Portfolio content — factual reference

The profile and skill list below were supplied by the owner for Phase 2. Featured project summaries are based on their source repositories. Deployment behavior and usage metrics require separate verification.

## Professional profile

- Name: Ashish Kumar
- Headline: Full-Stack Developer
- Location: Chandigarh, India
- Focus: Building web applications with React, Next.js and Node.js, connecting interfaces to APIs and databases such as MongoDB and PostgreSQL.
- Education: Diploma in Computer Science Engineering, Chandigarh College of Engineering and Technology (Diploma Wing), completed in 2026 with 81.9% overall.
- Industrial training: Approximately six months of industrial training in web development at IndyBytes, Mohali, Punjab, in 2026.

### Experience copy

"I completed approximately six months of industrial training at IndyBytes in Mohali. My focus is full-stack web development, from building interfaces to designing APIs and working with databases."

The existing Journey component is a personal learning timeline and is inactive. Phase 4.5 presents the verified training in a dedicated Experience section.

### Owner confirmation needed

- Confirm the official training title, exact dates, and responsibilities that may be published. The training summary omits these details.
- Confirm current availability before adding an availability claim. Review the already-public contact address before changing it.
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

InventLab and ShopHub retain their existing portfolio entries. Their case-study reviews are outside Phase 2.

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

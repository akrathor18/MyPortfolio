// Selected implementation paths. Each diagram traces one workflow, rather than every service.
export const caseStudies = {
  studyhub: {
    category: 'Learning platform',
    featureCards: [
      ['Notes library', 'Students upload resources and find notes by subject. Cloudinary stores uploaded files.'],
      ['Quiz attempts', 'Students create quizzes, submit answers and review their activity alongside their notes.'],
      ['Sign-in limits', 'Redis-backed limits restrict repeated authentication attempts.'],
    ],
    flow: ['React notes explorer', 'Request a page of notes', 'Express notes controller', 'Look up the page key', 'Redis cache'],
    caption: 'The controller checks Redis for the requested page and page size. On a miss, it retrieves the notes from MongoDB and caches the result for five minutes.',
    decisions: [
      ['Keeping cached lists current', 'Creating a note changes which records belong on each page. The controller clears cached listing keys and the author’s note list after creation. Subsequent reads rebuild those entries, trading a fresh database query for current results.'],
      ['Separating files from note records', 'Students need to search by subject as well as open the original upload. Note records belong in MongoDB, while Cloudinary handles the uploaded files.'],
    ],
    extraTech: ['Redis', 'Cloudinary', 'Mongoose'],
  },
  chatspark: {
    category: 'Real-time messaging',
    featureCards: [
      ['Conversation activity', 'Socket.IO carries messages, typing indicators, presence changes and read receipts.'],
      ['Sign-in and recovery', 'Google and GitHub OAuth support sign-in. The password-reset flow emails a link through Brevo and checks an expiring token.'],
      ['Long message threads', 'A virtualized list renders the visible portion of the conversation. Replies and highlighted code snippets keep technical discussions readable.'],
    ],
    flow: ['Next.js chat client', 'Send a message via Socket.IO', 'Express / Socket.IO server', 'Store encrypted message body', 'MongoDB'],
    caption: 'The server checks conversation membership, encrypts message text using AES-256-GCM and writes the message to MongoDB. Encryption and decryption happen on the server.',
    decisions: [
      ['Reconciling an optimistic send', 'The client gives a pending message a temporary identifier and renders it immediately. When the server confirms it, the store matches that identifier and replaces the pending entry, so the same send does not appear twice.'],
      ['Checking access before storage', 'The message service checks the sender’s membership and whether a reply belongs to the conversation. Server-side encryption protects stored text while the server still handles readable messages.'],
    ],
    extraTech: ['Brevo'],
  },
  urbanmart: {
    category: 'E-commerce application',
    featureCards: [
      ['Product discovery', 'Shoppers can filter products, save wishlist items and change quantities. Guest carts persist in the browser, while signed-in shoppers use the cart API.'],
      ['Razorpay checkout', 'The backend creates a Razorpay order and records a pending payment. It verifies the returned payment signature before marking the order paid.'],
      ['Order history', 'Order items retain the purchase quantity and price. Customers can review orders after checkout.'],
    ],
    flow: ['React checkout', 'Submit checkout and payment result', 'Express order services', 'Read and write through Prisma', 'PostgreSQL'],
    caption: 'The browser calls the Express backend. Its payment service creates a Razorpay order and verifies the returned signature. Prisma persists order state, item prices and stock changes in PostgreSQL.',
    decisions: [
      ['Preserving the checkout price', 'The order service reads product prices and stock on the server and copies the unit price into each order item. Later catalog edits can change the product without changing the recorded purchase price.'],
      ['Separating payment from inventory updates', 'For Razorpay orders, initiation leaves payment pending. After signature verification the backend checks the recorded order and updates payment state and product stock in a database transaction. Cash-on-delivery uses a separate stock update at order creation.'],
    ],
    extraTech: ['Razorpay'],
  },
  inventlab: {
    category: 'Inventory management',
    featureCards: [
      ['Stock movements', 'Staff record sales and restocks. An inventory log provides the history behind a product’s current quantity.'],
      ['Low-stock alerts', 'The alerts query compares stock against each product’s threshold to identify items that need attention.'],
      ['Inventory reporting', 'The dashboard API aggregates product counts, categories and stock conditions for a business. Admin and staff views support different workflows.'],
    ],
    flow: ['Next.js dashboard', 'Request inventory summary', 'Express dashboard API', 'Aggregate with Sequelize', 'SQLite'],
    caption: 'The dashboard requests a summary from the API. The controller uses Sequelize queries against SQLite to compute inventory totals and low-stock counts. The inspected source does not show a push-based live update channel.',
    decisions: [
      ['Making thresholds product-specific', 'A single cutoff would treat fast-moving and slow-moving items alike. Each product carries a threshold, which the alerts query compares with its current stock.'],
      ['Reading the inventory history', 'A current quantity shows what is available. Sale and restock logs preserve the movement behind that number, giving the team a separate view for reviewing inventory changes.'],
    ],
    extraTech: ['Sequelize'],
  },
  shophub: {
    category: 'Frontend storefront',
    featureCards: [
      ['Catalog browsing', 'Shoppers explore the local product catalog, filter by category and inspect individual items.'],
      ['Shared shopping cart', 'Product cards, the cart sidebar and the cart page work with shared React state.'],
      ['Simulated checkout', 'The checkout screen records the order locally so it can appear in the account view. No payment is collected.'],
    ],
    flow: ['React storefront', 'Update the shared cart', 'App context', 'Save browser state', 'Local storage'],
    caption: 'Storefront components use the shared app context for cart changes. Browser storage restores saved state on later visits in the same browser.',
    decisions: [
      ['Keeping multiple cart views consistent', 'A product can be added in one view and edited in another. App-level context gives the sidebar and cart page access to the same cart state.'],
      ['Keeping checkout self-contained', 'The checkout writes a simulated order into browser storage. This makes the entire shopping flow usable as a frontend demonstration, with history limited to the browser that saved it.'],
    ],
    extraTech: [],
  },
};

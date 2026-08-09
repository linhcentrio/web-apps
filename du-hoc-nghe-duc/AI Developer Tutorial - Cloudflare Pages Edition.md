AI Developer Tutorial - Cloudflare Pages Edition
⚠️ CRITICAL: Temporary Sandbox Environment
IMPORTANT: Your code exists in a temporary sandbox that will be lost!

Code is stored in a TEMPORARY sandbox environment that will be automatically paused after 1 hour of inactivity
The sandbox will be PERMANENTLY DELETED within a few hours after creation
There is a risk of CODE LOSS if you don't save your work properly
How to Protect Your Code:
With GitHub Integration (Recommended):

Ask the AI Developer to "commit and push code to GitHub"
This ensures your code is safely stored in your repository
Without GitHub (Alternative):

Ask the AI Developer to "create a project backup"
Download the backup file to your local machine
This creates a compressed archive of your entire project
Remember: Always save valuable code immediately after generation. Don't wait until later!

Development Flow
Yes

No

📝 Describe Requirements

🤖 AI Generates Hono/Cloudflare Code

👀 Preview in Sandbox

Meets Requirements?

💾 Save Your Code!

🐛 Debug & Iterate

📋 Describe Issues

🔧 AI Fixes Code

🔗 Push to GitHub

📦 Create Backup

🚀 Deploy to Cloudflare

⭐ Genspark Hosted - Plus

💻 Download Locally

✅ Production Ready

🔒 Code Saved

Overview
This AI Developer specializes in building lightweight web applications using modern edge technologies. It can create full-stack applications with Cloudflare Workers/Pages and the Hono framework, providing a complete development-to-deployment workflow.

⚠️ Cloudflare Workers/Pages Limitations
Before starting, it's crucial to understand the limitations of the Cloudflare Workers environment:

Runtime Restrictions
❌ No File System Access
Cannot read/write files at runtime - all file operations must happen at build time
Static files must be pre-built and served from the public/ directory
Cannot dynamically create, modify, or delete files on the server
File uploads must be stored in R2 (object storage) or external services
❌ No Node.js APIs
Cannot use: fs, path, crypto, child_process, os, cluster, etc.
Must use Web Standard APIs instead (Fetch API, Web Crypto API, etc.)
Many Node.js packages won't work without polyfills or alternatives
❌ Cannot Process Media Server-Side
No server-side audio/video processing - the runtime lacks codecs and processing libraries
Cannot transcode, resize, or manipulate media files
Cannot generate thumbnails from videos
Must use external services (e.g., Cloudflare Stream, external APIs) for media processing
Resource Limits
Execution Time
CPU time limit: 10ms-50ms for free tier, up to 30 seconds for paid plans
Wall time limit: Up to 30 seconds per request
Long-running tasks must be broken into smaller chunks or use Durable Objects
Memory and Size
Memory limit: 128MB per worker
Script size: 1MB compressed (after build)
Environment variables: 64KB total
Request/Response size: 100MB maximum
Concurrent Requests
Subrequests: 50 per request (calls to external services)
Open connections: Limited number of simultaneous connections
Storage Limitations
No Persistent Local Storage
All storage must use Cloudflare services:
D1 for relational data (SQLite-based)
KV for key-value pairs (eventual consistency)
R2 for object/file storage (S3-compatible)
Durable Objects for real-time state
Database Constraints
D1 limitations:
10GB maximum database size
100MB maximum for single query result
Some SQLite features not available
KV limitations:
25MB maximum value size
Eventual consistency (not immediate)
1000 operations per request
Development Considerations
Package Compatibility
Many npm packages won't work due to Node.js API dependencies
Need to find edge-compatible alternatives
Some popular libraries that DON'T work:
Express.js (use Hono instead)
Mongoose (use D1 instead)
Sharp (image processing)
FFmpeg (video processing)
PDFKit (PDF generation)
What Works Well
✅ Lightweight web frameworks: Hono, itty-router
✅ Static site generation: Pre-built HTML/CSS/JS
✅ API endpoints: RESTful services, GraphQL
✅ Edge-compatible databases: D1, KV, Durable Objects
✅ CDN-based assets: Images, CSS, JavaScript files
✅ Third-party APIs: External services via fetch()
✅ Serverless functions: Short-lived compute tasks
✅ WebAssembly: For compute-intensive operations

Workarounds and Solutions
For file operations: Pre-generate files at build time or use R2 storage
For media processing: Use external APIs or Cloudflare Stream
For long-running tasks: Break into smaller tasks or use Durable Objects
For Node.js packages: Find edge-compatible alternatives or use polyfills
For large data: Implement pagination and streaming responses
For real-time features: Use WebSockets with Durable Objects
When to Choose Cloudflare Workers/Pages
Good fit for:

Static websites with dynamic API endpoints
Lightweight web applications
API gateways and microservices
Edge-side rendering
Geographic distribution needs
Low-latency requirements
Not suitable for:

Heavy computational tasks
Media processing applications
File-heavy applications
Applications requiring extensive Node.js ecosystem
Long-running background jobs
Applications needing local file system
Understanding these limitations helps you design applications that work within the constraints while leveraging the benefits of edge computing.

Development Workflow
1. Describe Your Project
Tell the AI what you want to build in natural language. Be specific about:

The type of application (e.g., blog, portfolio, e-commerce, dashboard)
Required features and functionality
Design preferences and user interface elements
Any specific requirements or constraints
The AI will generate a complete project structure with:

Backend API: Built with Hono framework for lightweight, fast performance
Frontend: HTML/CSS/JavaScript using CDN libraries like Tailwind CSS
Database: Optional integration with Cloudflare D1 (SQLite), KV, or R2 storage
Configuration: All necessary files for deployment
2. Preview and Test
Use the Preview tab to see your application running:

View the live application interface
Test API endpoints and interactions
Check responsive design
Verify database operations if applicable
The preview runs in a sandbox environment that closely mimics production.

3. Iterate and Improve
If something needs adjustment:

Describe the changes you want
The AI will modify the code accordingly
Preview again to verify the changes
Continue iterating until satisfied
Common improvements include:

Adding new features or pages
Modifying the design or layout
Adjusting API endpoints
Updating database schemas
4. File Management
Use the Files tab to:

Browse the complete project structure
View individual file contents
Understand how the application is organized
Download specific files if needed
The project follows standard web development practices with clear separation of concerns.

File Upload and External Resource Management
Upload external files to your project and reference them in development.

How to Upload Files:

Upload Process

Click the "Upload File" button in the Files tab
Select files from your computer
Files are uploaded to /home/user/upload_files directory
ZIP files are automatically extracted
Reference Files

Find your uploaded files in /home/user/upload_files
Click the @ symbol next to files to reference them
Use referenced files in chat conversations
Example Usage:

Upload background.jpg → Click @ → Chat: "Use @background.jpg as homepage background"
5. Database Management (Optional)
If your application uses data storage:

The Database tab shows your data
The AI can create database schemas automatically
Support for multiple storage types:
D1 Database: For relational data (SQLite-based)
KV Storage: For simple key-value pairs
R2 Storage: For file and binary data
6. Deployment Options
When ready to publish, you have three options:

Option A: Quick Preview Deployment
Deploy instantly to a preview environment
Get a public URL immediately
Perfect for testing and sharing prototypes
No configuration required
Option B: Production Deployment to Cloudflare Pages
Deploy to your own Cloudflare account
Full control over the deployment
Custom domain support
Production-grade performance
Option C: Genspark Hosted (Plus Members Only)
Deploy to Genspark's managed Workers Platform
Requires Plus, Pro, or Team/Enterprise subscription
Go to the Hosted tab to deploy your website
Automatic D1 database creation if your site uses a database
Supports custom domain binding with automatic SSL
Ideal for production websites with reliable hosting
Key Features:

One-click deployment with real-time progress output
Automatic database setup and migration
Custom domain support with CNAME configuration
Manage your deployed resources at the Resources page
Key Features
Technology Stack
Hono Framework: Ultra-lightweight web framework optimized for edge computing
Cloudflare Workers/Pages: Global edge deployment for low latency
TypeScript: Type-safe development with modern JavaScript features
Tailwind CSS: Utility-first CSS framework via CDN
Vite: Fast build tool for optimal bundling
Automatic Features
The AI automatically handles:

Git Version Control: Initializes repository with proper .gitignore
Project Structure: Organized file layout following best practices
Build Configuration: Optimized for Cloudflare Pages deployment
Database Migrations: Automatic schema management for D1 databases
API Routes: RESTful endpoints with proper error handling
Static Assets: Efficient serving of CSS, JavaScript, and images
Development Best Practices
The AI follows these principles:

Edge-First Design: Optimized for global edge deployment
Minimal Bundle Size: Lightweight code for fast loading
Clean Architecture: Clear separation between frontend and backend
Security by Default: Input validation and sanitization
Responsive Design: Mobile-first approach
Performance Optimization: Efficient code and caching strategies
Common Use Cases
Static Websites
Portfolio sites
Landing pages
Documentation sites
Marketing websites
Dynamic Applications
Blogs with content management
E-commerce storefronts
Dashboard and admin panels
Form submission systems
API Services
RESTful APIs
Webhook handlers
Data processing endpoints
Integration services
Data-Driven Apps
CRUD applications
User management systems
Content management systems
Analytics dashboards
Tips for Success
Clear Requirements
Be specific about functionality
Provide examples when possible
Mention any technical preferences
Specify data relationships clearly
Iterative Development
Start with core features
Add complexity gradually
Test after each major change
Keep backups of working versions
Performance Considerations
The AI optimizes for edge deployment
Static assets are served efficiently
Database queries are optimized
Caching is implemented where appropriate
Security
All user inputs are validated
SQL injection protection is built-in
CORS is configured properly
Environment variables protect secrets
Troubleshooting
Preview Issues
Refresh the preview tab
Check the browser console for errors
Verify all files are saved
Ensure services are running
Database Problems
Check migration status
Verify schema definitions
Review seed data
Test queries in the database tab
Deployment Failures
Verify API credentials
Check project name uniqueness
Review build logs
Ensure all dependencies are installed
Advanced Features
Custom Domains
For Cloudflare Pages (Option B)
After deploying to Cloudflare Pages:

Access your Cloudflare dashboard
Navigate to your Pages project
Add your custom domain
Configure DNS settings
For Genspark Hosted (Option C)
After deploying to Genspark Hosted, you can bind custom domains directly from the Hosted tab:

Expand Custom Domain Section

In the Hosted tab, click on "Custom Domain" to expand the section
You'll see any existing bound domains listed
Add a New Domain

Enter your domain name (e.g., app.mywebsite.com)
Click "Bind" to initiate the binding process
Configure DNS

After binding, you'll receive a CNAME target
Add a CNAME record in your DNS provider pointing to the provided target
Example: CNAME app.mywebsite.com -> your-worker.vip.gensparksite.com
Verify Domain Status

Click "Check Status" to verify if DNS is properly configured
Once DNS propagates, your domain will show as "Active"
SSL certificates are automatically provisioned
Environment Variables
Development: Stored in .dev.vars
Production: Set via Cloudflare dashboard
Accessed securely in code
Never committed to repository
Database Operations
Automatic migration management
Seed data for testing
Transaction support
Index optimization
Getting Started
Describe your project in detail
Review the generated code in the preview
Request modifications as needed
Test thoroughly before deployment
Deploy when satisfied with the result
The AI handles all the technical complexity, allowing you to focus on your application's unique features and business logic.

Happy building with AI Developer!
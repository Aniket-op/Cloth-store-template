/**
 * ─────────────────────────────────────────────────────────────────────────────
 * Backend API Server — Store Template
 * ─────────────────────────────────────────────────────────────────────────────
 * Express.js server with MongoDB, JWT auth, rate limiting, and security headers.
 * Configure all environment values in server/.env (see server/.env.example).
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Load environment variables FIRST
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");
const { generalLimiter } = require("./middleware/rateLimiter");

// Import routes
const authRoutes = require("./routes/authRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const userRoutes = require("./routes/userRoutes");

// ── Initialize Express ────────────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5000;

// ── Connect to MongoDB ────────────────────────────────────────────────────────
connectDB();

// ── Security headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  "http://localhost:8080",
  "http://localhost:5173",
];

if (process.env.CLIENT_URL) {
  // Add env URL(s), stripping trailing slashes
  const urls = process.env.CLIENT_URL.split(",").map((url) =>
    url.trim().replace(/\/$/, "")
  );
  allowedOrigins.push(...urls);
}

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin) return callback(null, true);

      // Check explicit list or Vercel preview deployments
      const isAllowed =
        allowedOrigins.includes(origin) || origin.endsWith(".vercel.app");

      if (!isAllowed) {
        return callback(
          new Error(
            "The CORS policy for this site does not allow access from the specified Origin."
          ),
          false
        );
      }
      return callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Profile-Password"],
  })
);

// ── Body parsers ──────────────────────────────────────────────────────────────
// Limit 10kb to prevent abuse
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// ── Rate limiting ─────────────────────────────────────────────────────────────
app.use("/api", generalLimiter);

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/enquiry", enquiryRoutes);
app.use("/api/user", userRoutes);

// ── Health Check ──────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Store API is running",
    timestamp: new Date().toISOString(),
  });
});

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.stack);

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate field value — this record already exists",
    });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: messages,
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// ── Seed Default Admin User ───────────────────────────────────────────────────
/**
 * Seeds a default admin account the FIRST TIME the server starts with an
 * empty database. Credentials are read from environment variables.
 *
 * Change ADMIN_EMAIL and ADMIN_PASSWORD in server/.env before deploying!
 */
const User = require("./models/User");

const seedAdminUser = async () => {
  const adminEmail =
    process.env.ADMIN_EMAIL || "admin@yourstore.com";
  const adminPassword =
    process.env.ADMIN_PASSWORD || "admin123";

  try {
    const adminExists = await User.findOne({ emailAddress: adminEmail });
    if (!adminExists) {
      const admin = new User({
        fullName: "System Admin",
        emailAddress: adminEmail,
        contactNumber: "0000000000",
        password: adminPassword,
        isAdmin: true,
      });
      await admin.save();
      console.log(`✓  Seeded default admin: ${adminEmail}`);
      console.log(`   ⚠  Change the password in production!`);
    }
  } catch (error) {
    console.error("Error seeding admin user:", error);
  }
};

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, async () => {
  await seedAdminUser();
  console.log(`\n🚀 Store API Server running on http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(
    `   CORS origins: ${allowedOrigins.join(", ")}\n`
  );
});

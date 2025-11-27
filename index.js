require("dotenv").config();
const express = require("express");
const https = require("https");
const fs = require("fs");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const cors = require("cors");
const hpp = require("hpp");
const morgan = require("morgan");
const compression = require("compression");
const path = require("path");

const userRoutes = require("./routes/user");
const logger = require("./middleware/logger");
const auth = require("./middleware/auth");
const errorHandler = require("./middleware/errorHandler");
const formatResponse = require("./middleware/formatResponse");
const logStore = require("./utils/logStore");
const AppError = require("./utils/AppError");

const app = express();
const port = process.env.PORT || 3000;

// Security Middlewares
app.use(helmet()); // Set security HTTP headers
app.use(hpp()); // Prevent HTTP Parameter Pollution

// CORS with dynamic origins from .env
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",")
      : [];

    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["x-api-key", "Content-Type"],
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Compression middleware - reduces response size
app.use(compression());

// Body Parser with size limit
app.use(express.json({ limit: "10kb" }));

// Morgan - Professional request logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // Colored, concise output for development
} else {
  // Create write stream for access.log in production
  const accessLogStream = fs.createWriteStream(
    path.join(__dirname, "access.log"),
    { flags: "a" }
  );
  app.use(morgan("combined", { stream: accessLogStream })); // Apache combined format
}

// Custom Logger (also keep for backward compatibility)
app.use(logger);

// Response Formatter - standardizes all successful responses
app.use(formatResponse);

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { message: "Too many requests, please try again later." },
});
app.use("/api", limiter); // Apply to API routes only

// Serve static files (UI)
app.use(express.static(path.join(__dirname, "public")));

// Apply Auth Middleware globally for API routes
// We exclude the root '/' if we want to serve index.html, but express.static handles that.
// However, we want to protect /users and /logs.
app.use((req, res, next) => {
  // Allow static files (already handled) but just in case
  if (
    req.path === "/" ||
    req.path === "/index.html" ||
    req.path.startsWith("/css") ||
    req.path.startsWith("/js")
  ) {
    return next();
  }
  // Skip auth for public routes if any (e.g. login)
  next();
});

// Routes
app.use("/users", auth, userRoutes); // Protect user routes

// Logs Endpoint
app.get("/logs", auth, (req, res) => {
  res.json(logStore.getLogs());
});

// Restart Endpoint
app.post("/restart", auth, (req, res) => {
  res.json({ message: "Server restarting..." });
  // Allow response to be sent before exiting
  setTimeout(() => {
    process.exit(1); // Exit with error code to trigger restart if managed by a process manager
  }, 1000);
});

// Handle Unhandled Routes
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Error Handler (must be last)
app.use(errorHandler);

// HTTPS Server
try {
  const httpsOptions = {
    key: fs.readFileSync("key.pem"),
    cert: fs.readFileSync("cert.pem"),
  };

  https.createServer(httpsOptions, app).listen(port, () => {
    console.log(`Secure Server running at https://localhost:${port}`);
  });
} catch (error) {
  console.error("Failed to start HTTPS server:", error.message);
  console.log("Falling back to HTTP...");
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

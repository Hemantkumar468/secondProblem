// Please don't change the pre-written code
// Import the necessary modules here
import winston from "winston";

export const logger = winston.createLogger({
 level: "error",
  // Using combine to ensure every log is formatted as JSON
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    // If the task requires a file, add: new winston.transports.File({ filename: 'error.log' })
  ],
});

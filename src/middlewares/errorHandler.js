// Please don't change the pre-written code
// Import the necessary modules here
import { logger } from "../middlewares/logger.middleware.js";

export class customErrorHandler extends Error {
  constructor(statusCode, errMessage) {
    super(errMessage);
    this.statusCode = statusCode;
  }
}

export const errorHandlerMiddleware = (err, req, res, next) => {
 const statusCode = err.statusCode || 500;
  const errMsg = err instanceof customErrorHandler 
    ? err.message 
    : "Oops! Something went wrong... Please try again later!";

  // Log the error using Winston in the exact format required
  logger.error({
    level: "error",
    timestamp: new Date().toString(), // Matches the required "Tue Aug 08 2023..." format
    "request URL": req.url,
    "error message": err.message,
  });

  // Send the response
  res.status(statusCode).send(errMsg);
};

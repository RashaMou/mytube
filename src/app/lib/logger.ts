import winston from "winston";

const isDevelopment = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";
const isDebugMode = isDevelopment || isPreview;

export const logger = winston.createLogger({
  level: isDebugMode ? "debug" : "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize({ all: isDebugMode }),
        winston.format.simple(),
      ),
    }),
  ],
});

export const logError = (message: string, error?: Error | any) => {
  logger.error(message, { error: error?.stack || error });
};

export const logInfo = (message: string, meta?: any) => {
  logger.info(message, meta);
};

export const logDebug = (message: string, meta?: any) => {
  if (isDebugMode) {
    logger.debug(message, meta);
  }
};

import env from '../config/env.js';
import logger from '../config/logger.js';

const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const isProduction = env.NODE_ENV === 'production';

    logger.error(
        {
            err,
            method: req.method,
            path: req.originalUrl,
            body: req.body,
            params: req.params,
            query: req.query,
        },
        'Unhandled application error'
    );

    return res.status(statusCode).json({
        success: false,
        message:
            isProduction && statusCode === 500
                ? 'Internal server error'
                : err.message || 'Internal server error',
        errors: err.errors || [],
        ...(isProduction ? {} : { stack: err.stack }),
    });
};

export default errorMiddleware;
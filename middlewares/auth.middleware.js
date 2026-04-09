import { verifyAccessToken } from '../utils/jwt.js';
import ApiError from '../utils/apiError.js';

const extractBearerToken = (authHeader = '') => {
    if (!authHeader.startsWith('Bearer ')) return null;
    return authHeader.split(' ')[1];
};

export const requireAuth = (req, res, next) => {
    try {
        const token =
            extractBearerToken(req.headers.authorization) ||
            req.cookies?.access_token ||
            null;

        if (!token) {
            return next(new ApiError(401, 'Authentication required'));
        }

        const decoded = verifyAccessToken(token);
        req.user = decoded;

        next();
    } catch (error) {
        return next(new ApiError(401, 'Invalid or expired token'));
    }
};

export default requireAuth;
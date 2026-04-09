import { query } from '../config/db.js';
import ApiError from '../utils/apiError.js';

export const requirePermission = (...requiredPermissions) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return next(new ApiError(401, 'Authentication required'));
            }

            if (!req.tenant) {
                return next(new ApiError(400, 'Tenant context is required'));
            }

            const sql = `
        SELECT DISTINCT p.code
        FROM tenant_memberships tm
        JOIN user_roles ur ON ur.membership_id = tm.id
        JOIN role_permissions rp ON rp.role_id = ur.role_id
        JOIN permissions p ON p.id = rp.permission_id
        WHERE tm.user_id = $1
          AND tm.tenant_id = $2
          AND tm.status = 'active'
      `;

            const result = await query(sql, [req.user.userId, req.tenant.id]);
            const userPermissions = result.rows.map((row) => row.code);

            const hasAllPermissions = requiredPermissions.every((permission) =>
                userPermissions.includes(permission)
            );

            if (!hasAllPermissions) {
                return next(new ApiError(403, 'Insufficient permissions'));
            }

            req.permissions = userPermissions;
            next();
        } catch (error) {
            next(error);
        }
    };
};

export const requireRole = (...requiredRoles) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return next(new ApiError(401, 'Authentication required'));
            }

            if (!req.tenant) {
                return next(new ApiError(400, 'Tenant context is required'));
            }

            const sql = `
        SELECT DISTINCT r.code
        FROM tenant_memberships tm
        JOIN user_roles ur ON ur.membership_id = tm.id
        JOIN roles r ON r.id = ur.role_id
        WHERE tm.user_id = $1
          AND tm.tenant_id = $2
          AND tm.status = 'active'
      `;

            const result = await query(sql, [req.user.userId, req.tenant.id]);
            const userRoles = result.rows.map((row) => row.code);

            const hasRole = requiredRoles.some((role) => userRoles.includes(role));

            if (!hasRole) {
                return next(new ApiError(403, 'Insufficient role privileges'));
            }

            req.roles = userRoles;
            next();
        } catch (error) {
            next(error);
        }
    };
};
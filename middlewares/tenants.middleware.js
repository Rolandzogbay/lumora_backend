import env from '../config/env.js';
import { query } from '../config/db.js';
import ApiError from '../utils/apiError.js';

const extractSubdomain = (host = '') => {
    const hostname = host.split(':')[0];
    const rootDomain = env.ROOT_DOMAIN;

    if (!hostname || !rootDomain) return null;
    if (!hostname.endsWith(rootDomain)) return null;

    const parts = hostname.replace(`.${rootDomain}`, '');
    if (!parts || parts === hostname) return null;

    return parts;
};

export const resolveTenant = async (req, res, next) => {
    try {
        let tenantKey = null;
        let mode = null;

        if (env.TENANT_SUBDOMAIN_ENABLED) {
            tenantKey = extractSubdomain(req.headers.host);
            mode = tenantKey ? 'subdomain' : null;
        }

        if (!tenantKey && env.TENANT_FALLBACK_MODE === 'header') {
            tenantKey = req.headers[env.TENANT_HEADER_NAME];
            mode = tenantKey ? 'header' : null;
        }

        if (!tenantKey) {
            return next(new ApiError(400, 'Tenant context could not be resolved'));
        }

        const sql = `
      SELECT id, name, slug, status
      FROM tenants
      WHERE slug = $1
      LIMIT 1
    `;

        const result = await query(sql, [tenantKey]);

        if (result.rowCount === 0) {
            return next(new ApiError(404, 'Tenant not found'));
        }

        req.tenant = {
            ...result.rows[0],
            resolutionMode: mode,
        };

        next();
    } catch (error) {
        next(error);
    }
};

export default resolveTenant;
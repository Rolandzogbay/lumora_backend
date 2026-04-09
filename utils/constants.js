export const NODE_ENVS = {
    DEVELOPMENT: 'development',
    TEST: 'test',
    PRODUCTION: 'production',
};

export const ACCOUNT_STATUS = {
    PENDING: 'pending',
    ACTIVE: 'active',
    SUSPENDED: 'suspended',
    LOCKED: 'locked',
    DISABLED: 'disabled',
};

export const TENANT_STATUS = {
    PENDING: 'pending',
    ACTIVE: 'active',
    SUSPENDED: 'suspended',
    INACTIVE: 'inactive',
};

export const MEMBERSHIP_STATUS = {
    INVITED: 'invited',
    ACTIVE: 'active',
    SUSPENDED: 'suspended',
    REMOVED: 'removed',
};

export const TOKEN_TYPES = {
    ACCESS: 'access',
    REFRESH: 'refresh',
    EMAIL_VERIFICATION: 'email_verification',
    PASSWORD_RESET: 'password_reset',
    INVITE: 'invite',
};

export const AUDIT_ACTIONS = {
    LOGIN_SUCCESS: 'login_success',
    LOGIN_FAILED: 'login_failed',
    LOGOUT: 'logout',
    REGISTER: 'register',
    PASSWORD_RESET_REQUEST: 'password_reset_request',
    PASSWORD_RESET_COMPLETE: 'password_reset_complete',
    EMAIL_VERIFIED: 'email_verified',
    ROLE_ASSIGNED: 'role_assigned',
};

export const DEFAULT_PAGINATION = {
    PAGE: 1,
    LIMIT: 20,
    MAX_LIMIT: 100,
};
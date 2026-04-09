import env from '../config/env.js';

export const getRefreshCookieOptions = () => ({
    httpOnly: env.COOKIE_HTTP_ONLY,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    domain: env.COOKIE_DOMAIN,
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
});

export const setRefreshTokenCookie = (res, token) => {
    res.cookie(env.REFRESH_COOKIE_NAME, token, getRefreshCookieOptions());
};

export const clearRefreshTokenCookie = (res) => {
    res.clearCookie(env.REFRESH_COOKIE_NAME, {
        ...getRefreshCookieOptions(),
        maxAge: undefined,
    });
};
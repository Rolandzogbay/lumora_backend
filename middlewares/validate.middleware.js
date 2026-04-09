import ApiError from '../utils/apiError.js';

const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse({
        body: req.body,
        params: req.params,
        query: req.query,
        headers: req.headers,
    });

    if (!result.success) {
        return next(
            new ApiError(
                400,
                'Validation failed',
                result.error.issues.map((issue) => ({
                    path: issue.path.join('.'),
                    message: issue.message,
                }))
            )
        );
    }

    req.validated = result.data;
    next();
};

export default validate;
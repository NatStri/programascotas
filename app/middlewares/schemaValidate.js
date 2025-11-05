export const schemaValidate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            const message = error.details.map(detail => detail.message);
            return res.status(400).json({ error: message });
        }
        next();
    };
    }
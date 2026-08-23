export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((error) => ({
        field: error.path.join("."),
        message: error.message,
      }));

      return res.status(400).json({
        success: false,
        responseCode: 400,
        responseMessage: "Data tidak valid",
        errors,
      });
    }

    req.body = result.data;

    next();
  };
};

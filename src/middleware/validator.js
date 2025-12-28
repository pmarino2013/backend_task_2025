import { validationResult } from "express-validator";

const validarDatos = (req, res, next) => {
  const results = validationResult(req);

  if (!results.isEmpty()) {
    return res.json(results.errors);
  } else {
    next();
  }
};

export { validarDatos };

import { UserSchema,LoginSchema } from "../schema.js"
import ExpressError from "../utils/Expresserror.js"

export const validateUser = (req, res, next) => {
    const { error, value } = UserSchema.validate(req.body);

    if (error) {
        const errMsg = error.details.map(el => el.message).join(",");
        return next(new ExpressError(400, errMsg));
    }

    req.body = value;
    next();
};

export const validateLogin = (req, res, next) => {
    const { error } = LoginSchema.validate(req.body);

    if (error) {
        const errMsg = error.details.map(el => el.message).join(",");
        return next(new ExpressError(400, errMsg));
    }

    next();
};
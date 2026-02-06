import { Router } from "express";

import { createUser, userLogin } from "../controllers/authControllers.js";
import { validate } from "../middlewares/validate.js";
import {
  userLoginValidation,
  userRegisterValidation,
} from "../validators/authValidators.js";

const userRouter = Router();

userRouter.post("/create-user", validate(userRegisterValidation), createUser);
userRouter.post("/login", validate(userLoginValidation), userLogin);
export default userRouter;

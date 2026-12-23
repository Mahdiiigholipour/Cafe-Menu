import { Router } from "express";
import { usersService } from ".";
import { UserRole } from "../../common/constants/user-role.const";
import { validate } from "../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../common/validations/id-in-params.schema";
import { authenticate } from "../auth";
import { authorize } from "../auth/middlewares/authorization.middleware";
import { UsersController } from "./users.controller";
import { CreateUserSchema, UpdateUserSchema } from "./users.schema";

const usersController = new UsersController(usersService);
const router = Router();

router.use(authenticate, authorize(UserRole.SUPER_ADMIN));

router
  .route("/")
  .post(validate({ body: CreateUserSchema }), usersController.create)
  .get(usersController.findAll);

router
  .route("/:id")
  .get(validate({ params: IdInParamsSchema }), usersController.getById)
  .patch(
    validate({
      params: IdInParamsSchema,
      body: UpdateUserSchema,
    }),
    usersController.update,
  )
  .delete(validate({ params: IdInParamsSchema }), usersController.delete);

export default router;

import { RequestHandler } from "express";
import { IdInParamsDto } from "../../common/validations/id-in-params.schema";
import { UsersMessages } from "./users.messages";
import { CreateUserDto, UpdateUserDto } from "./users.schema";
import { UsersService } from "./users.service";

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  create: RequestHandler = async (_req, res) => {
    const data: CreateUserDto = res.locals.validatedBody;

    const user = await this.usersService.create(data);

    return res
      .status(201)
      .json({ success: true, message: UsersMessages.USER_CREATED, data: user });
  };

  findAll: RequestHandler = async (_req, res) => {
    const users = await this.usersService.list();

    return res.status(200).json({
      success: true,
      data: users,
    });
  };

  getById: RequestHandler = async (_req, res) => {
    const { id }: IdInParamsDto = res.locals.validatedParams;

    const user = await this.usersService.getById(id);

    return res.status(200).json({ success: true, data: user });
  };

  update: RequestHandler = async (_req, res) => {
    const { id }: IdInParamsDto = res.locals.validatedParams;
    const data: UpdateUserDto = res.locals.validatedBody;

    const user = await this.usersService.update(id, data);

    return res
      .status(200)
      .json({ success: true, message: UsersMessages.USER_UPDATED, data: user });
  };

  delete: RequestHandler = async (_req, res) => {
    const { id }: IdInParamsDto = res.locals.validatedParams;

    await this.usersService.delete(id);
    return res.status(204).send();
  };
}

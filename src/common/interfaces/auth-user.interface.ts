import { UserRole } from "../constants/user-role.const";

export interface AuthUser {
  id: string;
  username: string;
  role: UserRole;
}

export interface UsersResponse {
  id: string;
  username: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  username: string;
  password: string;
  isActive?: boolean;
}

export interface UpdateUserInput {
  username?: string;
  password?: string;
  isActive?: boolean;
}

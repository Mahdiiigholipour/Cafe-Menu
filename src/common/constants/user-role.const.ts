export const UserRole = { SUPER_ADMIN: "super_admin", ADMIN: "admin" } as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

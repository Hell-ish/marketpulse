export type UserPlan = "free" | "pro";

export interface User {
  id: string;
  email: string;
  password: string;
  plan: UserPlan;
  usageCount: number;
}
import { Plan } from "./plan";

export interface Subscription {
  id: number;
  user_id: number;
  plan_id: number;
  status: "active" | "inactive" | "cancelled" | "pending";
  order_id: string;
  expires_at: string;
  created_at: string;
  plan: Plan;
}

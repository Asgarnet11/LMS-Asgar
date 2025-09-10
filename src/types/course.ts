import { ReactNode } from "react";

export interface Lesson {
  duration: ReactNode;
  id: number;
  title: string;
  content: string;
  is_premium: boolean;
  sort_order: number;
}

export interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  created_at: string;
  lessons?: Lesson[];
}

// src/types/course.ts
export interface Lesson {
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

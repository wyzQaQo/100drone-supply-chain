export { BLOG_POSTS } from "@/lib/blog-posts";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
}

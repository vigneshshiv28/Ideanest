export interface Idea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  author: string;
  upvotes: number;
  timeAgo?: string; 
}
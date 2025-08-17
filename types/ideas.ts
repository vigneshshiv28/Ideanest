export type Idea = {
  id: string;
  title: string;
  description: string;
  author: string;
  upvotes: number;
  timeAgo: string;
  isUpvoted: boolean;
  voterIds: string[]; 
};
import { Post } from '../services/api';

export const mockPosts: Post[] = [
  {
    userId: 1,
    id: 1,
    title: "apple",
    body: "First post body",
  },
  {
    userId: 2,
    id: 2,
    title: "banana",
    body: "Second post body",
  },
  {
    userId: 1,
    id: 3,
    title: "cherry",
    body: "Third post body",
  },
];

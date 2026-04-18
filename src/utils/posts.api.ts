import { Post } from '../types/Post';
import { client } from './axios';

export const postsApi = {
  getPosts: async () => {
    return client.get<Post[]>('/posts');
  },
};

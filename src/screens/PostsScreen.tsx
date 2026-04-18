import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { postsApi } from '../utils/posts.api';
import { Post } from '../types/Post';

export function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log(posts);

  useEffect(() => {
    setIsLoading(true);

    postsApi
      .getPosts()
      .then(data => {
        setPosts(data.data);
      })
      .catch(error => {
        setError('Ocurrió un error al traer los datos');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <FlatList
      data={posts}
      contentContainerStyle={{ padding: 12, gap: 12 }}
      keyExtractor={item => `${item.id}`}
      renderItem={({ item: post }) => (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{post.title}</Text>

          <Text style={styles.cardText}>{post.body}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ddd',
    borderRadius: 12,
    padding: 12,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  cardText: {
    fontSize: 14,
  },
});

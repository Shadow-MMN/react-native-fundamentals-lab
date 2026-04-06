import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { useState } from 'react';

export default function SocialMediaBar() {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setLiked(!liked)}>
        <Ionicons
          name={liked ? 'heart' : 'heart-outline'}
          size={32}
          color={liked ? 'red' : 'black'}
        />
      </Pressable>
      <Pressable>
        <Ionicons name="share-outline" size={32} color="black" />
      </Pressable>
      <Pressable>
        <Ionicons name="chatbubble-outline" size={32} color="black" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: 200,
    paddingVertical: 10,
  },
});
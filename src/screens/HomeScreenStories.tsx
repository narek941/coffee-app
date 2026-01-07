import React from "react";
import { View, ScrollView, TouchableOpacity, Image, Text } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Story } from "../types";
import { styles } from "./HomeScreen.styles";

interface HomeScreenStoriesProps {
  stories: Story[];
  onPressStory: (story: Story) => void;
}

const HomeScreenStories: React.FC<HomeScreenStoriesProps> = ({
  stories,
  onPressStory,
}) => {
  if (!stories.length) return null;

  return (
    <View style={styles.section}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storiesList}
      >
        {stories.map((story) => (
          <TouchableOpacity
            key={story.id}
            style={styles.storyCard}
            onPress={() => onPressStory(story)}
            activeOpacity={0.9}
          >
            {story.image_url && (
              <Image
                source={{ uri: story.image_url }}
                style={styles.storyImage}
              />
            )}
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.6)"]}
              style={styles.storyGradient}
            />
            <BlurView intensity={10} tint="dark" style={styles.storyBlur}>
              <Text style={styles.storyTitle} numberOfLines={1}>
                {story.title}
              </Text>
            </BlurView>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default HomeScreenStories;

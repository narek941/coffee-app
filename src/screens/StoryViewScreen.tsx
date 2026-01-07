import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Linking,
} from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types";
import { Story } from "../types";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

type StoryViewScreenRouteProp = RouteProp<RootStackParamList, "StoryView">;
type StoryViewScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "StoryView"
>;

const StoryViewScreen: React.FC = () => {
  const route = useRoute<StoryViewScreenRouteProp>();
  const navigation = useNavigation<StoryViewScreenNavigationProp>();
  const { story } = route.params;

  const handleLinkPress = async () => {
    if (story.link_url) {
      try {
        const canOpen = await Linking.canOpenURL(story.link_url);
        if (canOpen) {
          await Linking.openURL(story.link_url);
        }
      } catch (error) {
        console.error("Error opening link:", error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {story.image_url && (
          <Image
            source={{ uri: story.image_url }}
            style={styles.storyImage}
            resizeMode="cover"
          />
        )}

        <View style={styles.content}>
          <Text style={styles.title}>{story.title}</Text>
          {story.link_url && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={handleLinkPress}
            >
              <Text style={styles.linkButtonText}>View More</Text>
              <Ionicons name="arrow-forward" size={20} color="#2C1810" />
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="close" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    flexGrow: 1,
  },
  storyImage: {
    width: width,
    height: height * 0.7,
  },
  content: {
    padding: 20,
    backgroundColor: "#fff",
    minHeight: height * 0.3,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C1810",
    marginBottom: 16,
  },
  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  linkButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C1810",
    marginRight: 8,
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
});

export default StoryViewScreen;


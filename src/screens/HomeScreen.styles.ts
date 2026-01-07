import { StyleSheet, Dimensions } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from "../utils/constants";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  heroblockContainer: {
    position: "relative",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  locationOverlay: {
    position: "absolute",
    left: SPACING.lg,
    zIndex: 10,
  },
  locationBlur: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  locationText: {
    marginLeft: SPACING.xs,
    fontSize: FONT_SIZES.xs,
    fontWeight: "600",
    color: COLORS.text,
  },
  userButton: {
    position: "absolute",
    right: SPACING.lg,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
  },
  userButtonBlur: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.transparentDark,
    borderWidth: 1,
    borderColor: COLORS.transparentLight,
  },

  section: {
    paddingVertical: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    textTransform: "lowercase",
    fontWeight: "600",
  },
  storiesList: {
    paddingHorizontal: SPACING.lg,
  },
  storyCard: {
    width: 208,
    height: 156,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.sm,
    overflow: "hidden",
    position: "relative",
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  storyImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  storyGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
  },
  storyBlur: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.sm,
  },
  storyTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs - 1,
    fontWeight: "600",
    textAlign: "center",
  },
  productsList: {
    paddingHorizontal: SPACING.lg,
  },
  productCard: {
    borderRadius: BORDER_RADIUS.md,
    width: 140,
    marginRight: SPACING.md,
    overflow: "hidden",
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    backgroundColor: COLORS.white,
  },
  productImageContainer: {
    width: "100%",
    height: 140,
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  productCardBlur: {
    backgroundColor: COLORS.transparent,
  },
  productInfo: {
    padding: SPACING.sm,
  },
  productName: {
    fontSize: FONT_SIZES.xs,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  categorySection: {
    paddingVertical: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  categoryProductsContainer: {
    paddingBottom: SPACING.lg,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: SPACING.sm,
  },
  productCardWrapper: {
    width: (width - SPACING.lg * 3) / 2,
    marginBottom: SPACING.md,
  },
  emptyState: {
    padding: SPACING.xl,
    alignItems: "center",
  },
  emptyStateText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
  },
  tabBarContainer: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: "hidden",
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tabBarBlur: {
    backgroundColor: COLORS.transparentLight,
    borderWidth: 1,
    borderColor: COLORS.transparentBlueLight,
  },
  tabBar: {
    backgroundColor: "transparent",
    elevation: 0,
    shadowOpacity: 0,
  },
  tab: {
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "600",
    textTransform: "none",
  },
  tabIndicator: {
    backgroundColor: COLORS.primary,
    height: 3,
    borderRadius: 2,
  },
  bannerContainer: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
  },
  bannerCard: {
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.cardBackground,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  bannerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: "700",
    color: COLORS.text,
  },
  bannerSubtitle: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZES.xs + 1,
    color: COLORS.textLight,
  },
});

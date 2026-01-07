import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../hooks/useTranslation';
import { LinearGradient } from 'expo-linear-gradient';
import DigitcupLogo from './DigitcupLogo';

interface ProfileBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onLogin?: () => void;
}

const ProfileBottomSheet: React.FC<ProfileBottomSheetProps> = ({
  visible,
  onClose,
  onLogin,
}) => {
  const { t } = useTranslation();
  const { user, profile, signOut } = useAuth();
  const bottomSheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ['90%'], []);

  useEffect(() => {
    if (visible) {
      // Small delay to ensure smooth animation
      const timer = setTimeout(() => {
        bottomSheetRef.current?.snapToIndex(0);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === -1) {
      onClose();
    }
  }, [onClose]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  const handleSignOut = () => {
    Alert.alert(t("profile.logout"), t("profile.logoutConfirm") || 'Are you sure you want to sign out?', [
      { text: t("common.cancel"), style: 'cancel' },
      {
        text: t("profile.logout"),
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
            onClose();
          } catch (error) {
            Alert.alert(t("common.error"), 'Failed to sign out');
          }
        },
      },
    ]);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={visible ? 0 : -1}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.sheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
      enableDynamicSizing={false}
      animateOnMount={true}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t("profile.title")}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {!user ? (
          <View style={styles.emptyContainer}>
            <DigitcupLogo size={100} showText={true} style={styles.logo} />
            <Text style={styles.emptyText}>
              {t("profile.signInPrompt") || "Please sign in to view your profile"}
            </Text>
            <TouchableOpacity
              style={styles.signInButton}
              onPress={() => {
                if (onLogin) {
                  onLogin();
                }
                onClose();
              }}
            >
              <LinearGradient
                colors={[COLORS.primary, COLORS.secondary]}
                style={styles.signInGradient}
              >
                <Text style={styles.signInButtonText}>{t("profile.signIn") || "Sign In"}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          <BottomSheetScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {/* User Info */}
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={40} color={COLORS.white} />
              </View>
              <Text style={styles.userName}>
                {profile?.full_name || user.email || 'User'}
              </Text>
              {user.email && (
                <Text style={styles.userEmail}>{user.email}</Text>
              )}
            </View>

            {/* Menu Items */}
            <View style={styles.menuSection}>
              <TouchableOpacity style={styles.menuItem}>
                <Ionicons name="receipt-outline" size={24} color={COLORS.primary} />
                <Text style={styles.menuItemText}>{t("profile.orders")}</Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <Ionicons name="settings-outline" size={24} color={COLORS.primary} />
                <Text style={styles.menuItemText}>{t("profile.settings")}</Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={handleSignOut}>
                <Ionicons name="log-out-outline" size={24} color={COLORS.error} />
                <Text style={[styles.menuItemText, { color: COLORS.error }]}>
                  {t("profile.logout")}
                </Text>
              </TouchableOpacity>
            </View>
          </BottomSheetScrollView>
        )}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  sheetBackground: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
  },
  handleIndicator: {
    backgroundColor: COLORS.textLight,
    width: 40,
    height: 4,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  signInButton: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    minWidth: 200,
  },
  signInGradient: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  signInButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    paddingBottom: SPACING.xl,
  },
  userInfo: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  menuSection: {
    paddingHorizontal: SPACING.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    marginLeft: SPACING.md,
  },
  logo: {
    marginBottom: SPACING.lg,
  },
});

export default ProfileBottomSheet;


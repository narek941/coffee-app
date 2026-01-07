import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/constants';

interface SegmentedControlProps {
  values: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}

const SegmentedControl: React.FC<SegmentedControlProps> = ({
  values,
  selectedIndex,
  onChange,
}) => {
  if (!values || values.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <BlurView intensity={15} tint="light" style={styles.segmentedControl}>
        {values.map((value, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.segment,
              index === selectedIndex && styles.segmentActive,
              index === 0 && styles.segmentFirst,
              index === values.length - 1 && styles.segmentLast,
            ]}
            onPress={() => onChange(index)}
            activeOpacity={0.7}
          >
            {index === selectedIndex ? (
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryDark]}
                style={styles.segmentGradient}
              >
                <Text style={styles.segmentTextActive}>{value}</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.segmentText}>{value}</Text>
            )}
          </TouchableOpacity>
        ))}
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.transparentLight,
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  segment: {
    flex: 1,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  segmentFirst: {
    borderTopLeftRadius: BORDER_RADIUS.sm,
    borderBottomLeftRadius: BORDER_RADIUS.sm,
  },
  segmentLast: {
    borderTopRightRadius: BORDER_RADIUS.sm,
    borderBottomRightRadius: BORDER_RADIUS.sm,
  },
  segmentActive: {
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  segmentGradient: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  segmentText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textLight,
  },
  segmentTextActive: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default SegmentedControl;

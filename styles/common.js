import { StyleSheet } from 'react-native';
import { normalize } from '../utils/screen';

// 颜色
const colors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  danger: '#FF3B30',
  info: '#5AC8FA',
  background: '#F2F2F7',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#8E8E93',
  lightGray: '#C7C7CC',
  border: '#E5E5EA',
};

// 字体大小
const fontSize = {
  xs: normalize(12),
  sm: normalize(14),
  md: normalize(16),
  lg: normalize(18),
  xl: normalize(20),
  xxl: normalize(24),
};

// 间距
const spacing = {
  xs: normalize(4),
  sm: normalize(8),
  md: normalize(16),
  lg: normalize(24),
  xl: normalize(32),
  xxl: normalize(48),
};

// 圆角
const borderRadius = {
  sm: normalize(4),
  md: normalize(8),
  lg: normalize(16),
  xl: normalize(24),
  full: 9999,
};

// 阴影
const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
};

// 通用样式
const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  textPrimary: {
    color: colors.primary,
  },
  textSecondary: {
    color: colors.secondary,
  },
  textSuccess: {
    color: colors.success,
  },
  textWarning: {
    color: colors.warning,
  },
  textDanger: {
    color: colors.danger,
  },
  textInfo: {
    color: colors.info,
  },
  textGray: {
    color: colors.gray,
  },
  textWhite: {
    color: colors.white,
  },
  textBlack: {
    color: colors.black,
  },
  textXs: {
    fontSize: fontSize.xs,
  },
  textSm: {
    fontSize: fontSize.sm,
  },
  textMd: {
    fontSize: fontSize.md,
  },
  textLg: {
    fontSize: fontSize.lg,
  },
  textXl: {
    fontSize: fontSize.xl,
  },
  textXxl: {
    fontSize: fontSize.xxl,
  },
  textBold: {
    fontWeight: 'bold',
  },
  mbXs: {
    marginBottom: spacing.xs,
  },
  mbSm: {
    marginBottom: spacing.sm,
  },
  mbMd: {
    marginBottom: spacing.md,
  },
  mbLg: {
    marginBottom: spacing.lg,
  },
  mbXl: {
    marginBottom: spacing.xl,
  },
  mtXs: {
    marginTop: spacing.xs,
  },
  mtSm: {
    marginTop: spacing.sm,
  },
  mtMd: {
    marginTop: spacing.md,
  },
  mtLg: {
    marginTop: spacing.lg,
  },
  mtXl: {
    marginTop: spacing.xl,
  },
  mlXs: {
    marginLeft: spacing.xs,
  },
  mlSm: {
    marginLeft: spacing.sm,
  },
  mlMd: {
    marginLeft: spacing.md,
  },
  mlLg: {
    marginLeft: spacing.lg,
  },
  mlXl: {
    marginLeft: spacing.xl,
  },
  mrXs: {
    marginRight: spacing.xs,
  },
  mrSm: {
    marginRight: spacing.sm,
  },
  mrMd: {
    marginRight: spacing.md,
  },
  mrLg: {
    marginRight: spacing.lg,
  },
  mrXl: {
    marginRight: spacing.xl,
  },
  pXs: {
    padding: spacing.xs,
  },
  pSm: {
    padding: spacing.sm,
  },
  pMd: {
    padding: spacing.md,
  },
  pLg: {
    padding: spacing.lg,
  },
  pXl: {
    padding: spacing.xl,
  },
  roundedSm: {
    borderRadius: borderRadius.sm,
  },
  roundedMd: {
    borderRadius: borderRadius.md,
  },
  roundedLg: {
    borderRadius: borderRadius.lg,
  },
  roundedXl: {
    borderRadius: borderRadius.xl,
  },
  roundedFull: {
    borderRadius: borderRadius.full,
  },
  shadowSm: {
    ...shadows.sm,
  },
  shadowMd: {
    ...shadows.md,
  },
  shadowLg: {
    ...shadows.lg,
  },
});

export {
  colors,
  fontSize,
  spacing,
  borderRadius,
  shadows,
  commonStyles,
};
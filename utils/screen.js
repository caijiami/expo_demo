import { Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

// 设计稿尺寸（假设为iPhone X的尺寸）
const DESIGN_WIDTH = 375;
const DESIGN_HEIGHT = 812;

// 计算缩放比例
const scale = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

// 适配函数
const normalize = (size) => Math.round(scale * size);

// 设备信息
const isIOS = Platform.OS === 'ios';
const isAndroid = Platform.OS === 'android';
const isWeb = Platform.OS === 'web';

// 状态栏高度
const statusBarHeight = isIOS ? 44 : StatusBar.currentHeight || 0;

// 底部安全区域高度（iPhone X及以上）
const bottomSafeAreaHeight = isIOS ? 34 : 0;

export {
  width,
  height,
  scale,
  normalize,
  isIOS,
  isAndroid,
  isWeb,
  statusBarHeight,
  bottomSafeAreaHeight,
};
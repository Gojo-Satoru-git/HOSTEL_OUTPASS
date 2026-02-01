import { Dimensions } from 'react-native';
import DeviceInfo from 'react-native-device-info';

const { width, height } = Dimensions.get('window');
const isSmall = width <= 375 && !DeviceInfo.hasNotch();

// Base width guidelines
const guidelineBaseWidth = () => {
  if (isSmall) {
    return 320; // iPhone SE/5s/5 size
  }
  return 375; // Standard iPhone 6/7/8 size
};

// Base height guidelines
const guidelineBaseHeight = () => {
  if (isSmall) {
    return 568; // iPhone SE/5s/5 height
  } else if (width > 410) {
    return 896; // iPhone 11 Pro Max/XS Max/11 height
  }
  return 812; // iPhone X/XS/11 Pro height
};

// Horizontal scaling (width)
const horizontalScaling = size => {
  return (width / guidelineBaseWidth()) * size;
};

// Vertical scaling (height)
const verticalScaling = size => {
  return (height / guidelineBaseHeight()) * size;
};

// Font scaling (more precise calculation)
const scaleFontSize = size => {
  const ratio = width / guidelineBaseWidth();
  const newSize = size * ratio;
  return Math.round(newSize); // Round to nearest whole number
};

export { verticalScaling, horizontalScaling, scaleFontSize };

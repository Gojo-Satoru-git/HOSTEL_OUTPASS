import { StyleSheet } from 'react-native';
import { FontSize } from '../../globalStyle/design';
import { verticalScaling, horizontalScaling } from '../../globalStyle/scaling';
import { getFontfamily } from '../../assets/fonts/helper';

const style = StyleSheet.create({
  HomePageContainer: { alignItems: 'center' },
  LogoImage: {
    height: verticalScaling(350),
    width: horizontalScaling(350),
    marginLeft:horizontalScaling(10),
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default style;

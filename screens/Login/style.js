import { StyleSheet } from 'react-native';
import { FontSize } from '../../globalStyle/design';
import { verticalScaling, horizontalScaling } from '../../globalStyle/scaling';
import { getFontfamily } from '../../assets/fonts/helper';

const style = StyleSheet.create({
  LoginPageContainer: { alignItems: 'center' },
  LogoImage: {
    height: verticalScaling(250),
    width: horizontalScaling(350),
    marginRight: horizontalScaling(5),
  },
  LoginDetailsContainer: {
    alignItems: 'center',
    borderRadius: horizontalScaling(20),
    elevation: 2,
    backgroundColor: 'white',
    width: horizontalScaling(343),
    height: verticalScaling(400),
    padding: horizontalScaling(20),
  },
  LoginTitleContainer: {
    alignItems: 'center',
    marginBottom: verticalScaling(10),
  },
  LoginTitle: {
    fontSize: FontSize.Title,
    fontFamily: getFontfamily({ weight: 'SemiBold' }),
    marginBottom: verticalScaling(12),
    textShadowRadius: horizontalScaling(10),
    textShadowOffset: { width: 2, height: 2 },
  },
  SignUpOptionsContainer: {
    flexDirection: 'row',
    marginTop: verticalScaling(30),
  },
  InputContainer: {
    height: verticalScaling(69),
    width: '100%',
    marginTop: verticalScaling(10),
  },
  InputField: {
    borderWidth: 1,
    borderRadius: horizontalScaling(10),
    paddingHorizontal: horizontalScaling(12),
    height: verticalScaling(46),
    borderColor: 'darkgrey',
    fontFamily: getFontfamily({}),
  },
  LoginButton: { marginTop: verticalScaling(24) },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default style;

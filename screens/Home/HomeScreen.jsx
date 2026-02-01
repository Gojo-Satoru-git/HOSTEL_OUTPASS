import React from 'react';
import { View, Text, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../globalStyle/design';
import style from './style';
const HomeScreen = () => {
  return (
    <LinearGradient colors={Colors.Gradient} style={{ flex: 1 }}>
      <View>
        <Image
          source={require('../../assets/images/logo.png')}
          style={style.LogoImage}
          resizeMode="contain"
        ></Image>
        <Text>Welcome </Text>
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

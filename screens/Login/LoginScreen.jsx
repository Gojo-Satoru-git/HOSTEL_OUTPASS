import React, { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../globalStyle/design';
import Button from '../../components/Button/Button';
import style from './style';
import { getFontfamily } from '../../assets/fonts/helper';
import { useSelector, useDispatch } from 'react-redux';
import { loginStudent } from '../../redux/Reducers/student';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../../Navigation/Routes';

const LoginScreen = () => {
  const [UserId, setUserid] = useState('');
  const [Password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.student);
  const navigation = useNavigation();
  const handleLogin = async () => {
    const resultAction = dispatch(
      loginStudent({ userId: UserId, password: Password }),
    );
    console.log(resultAction);
    navigation.navigate(Routes.Home);
  };

  return (
    <LinearGradient colors={Colors.Gradient} style={style.gradient}>
      <View style={style.LoginPageContainer}>
        <Image
          style={style.LogoImage}
          source={require('../../assets/images/logo.png')}
          resizeMode="contain"
        />
        <View style={style.LoginDetailsContainer}>
          <View style={style.LoginTitleContainer}>
            <Text style={style.LoginTitle}>LOGIN</Text>
          </View>
          <View style={style.InputContainer}>
            <TextInput
              style={style.InputField}
              placeholder="User ID"
              value={UserId}
              onChangeText={setUserid}
            />
          </View>
          <View style={style.InputContainer}>
            <TextInput
              style={style.InputField}
              placeholder="Password"
              value={Password}
              secureTextEntry
              onChangeText={setPassword}
            />
          </View>
          <View style={style.LoginButton}>
            <Button name="LOGIN" onPress={handleLogin} loading={loading} />
          </View>

          {error && <Text style={{ color: 'red' }}>{error}</Text>}

          <View style={style.SignUpOptionsContainer}>
            <Text style={{ color: Colors.Label }}>Don't have an account?</Text>
            <Pressable onPress={() => navigation.navigate(Routes.Register)}>
              <Text
                style={{
                  color: Colors.Button,
                  fontFamily: getFontfamily({ weight: 'SemiBold' }),
                }}
              >
                {' '}
                Sign up
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

export default LoginScreen;

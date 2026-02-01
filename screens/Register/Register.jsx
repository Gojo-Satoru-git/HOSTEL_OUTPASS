import React, { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../globalStyle/design';
import Button from '../../components/Button/Button';
import style from './style';
import { getFontfamily } from '../../assets/fonts/helper';
import { useSelector, useDispatch } from 'react-redux';
import { registerStudent } from '../../redux/Reducers/student';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../../Navigation/Routes';

const RegisterScreen = () => {
  const [UserId, setUserid] = useState('');
  const [Password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.student);

const handleRegister = async () => {
  const resultAction = await dispatch(
    registerStudent({ userId: UserId, password: Password }),
  );

  if (registerStudent.fulfilled.match(resultAction)) {
    console.log('Registration successful:', resultAction.payload);
    navigation.navigate(Routes.Login); // Navigate to LoginScreen after successful registration
  } else {
    console.error('Registration failed:', resultAction.payload);
  }
};
  const navigation = useNavigation();

  return (
    <LinearGradient colors={Colors.Gradient} style={style.gradient}>
      <View style={style.RegisterPageContainer}>
        <Image
          style={style.LogoImage}
          source={require('../../assets/images/logo.png')}
          resizeMode="contain"
        />
        <View style={style.RegisterDetailsContainer}>
          <View style={style.RegisterTitleContainer}>
            <Text style={style.RegisterTitle}>Register</Text>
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
          <View style={style.RegisterButton}>
            <Button
              name="Register"
              onPress={handleRegister}
              loading={loading}
            />
          </View>

          {error && <Text style={{ color: 'red' }}>{error}</Text>}

          <View style={style.SignUpOptionsContainer}>
            <Text style={{ color: Colors.Label }}>
              Already Have an account?
            </Text>
            <Pressable onPress={() => navigation.navigate(Routes.Login)}>
              <Text
                style={{
                  color: Colors.Button,
                  fontFamily: getFontfamily({ weight: 'SemiBold' }),
                }}
              >
                {' '}
                Sign in
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

export default RegisterScreen;

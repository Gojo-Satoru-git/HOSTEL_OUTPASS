import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { Routes } from './Routes';
import LoginScreen from '../screens/Login/LoginScreen';
import RegisterScreen from '../screens/Register/Register';
import HomeScreen from '../screens/Home/HomeScreen';

const Stack = createStackNavigator();

const MainNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName={Routes.Login}
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen component={LoginScreen} name={Routes.Login} />
      <Stack.Screen component={RegisterScreen} name={Routes.Register} />
      <Stack.Screen component={HomeScreen} name={Routes.Home} />
    </Stack.Navigator>
  );
};

export default MainNavigation;

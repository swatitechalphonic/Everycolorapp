import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import SplashScreens from '../Splash/SplashScreen';
import Login from '../Login/Login';
import SignUp from '../Login/SignUp';
import OTP from '../Login/OTP';
import CreateProfile from '../Login/CreateProfile';
import ForgotPassword from '../Login/ForgotPassword';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreens"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="SplashScreens" component={SplashScreens} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="OTP" component={OTP} />
      <Stack.Screen name="CreateProfile" component={CreateProfile} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Tabs" component={TabNavigator} />
    </Stack.Navigator>
  );
}

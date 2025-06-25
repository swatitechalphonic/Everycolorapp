/* eslint-disable react-native/no-inline-styles */

import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import gcss from '../GlobalCss/GCSS';
import Colors from '../Color';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  return (
    <SafeAreaView style={gcss?.F_1_B_W}>
      <View style={gcss?.F_1_B_W}>
        <View style={{ marginHorizontal: 20, marginTop: 60 }}>
          <Text style={{ fontSize: 35, fontWeight: '600' }}>Login</Text>
        </View>

        <Image
          source={require('../../assets/LoginImg.png')}
          style={{ width: '100%', height: 300 }}
          resizeMode="contain"
        />

        {/* Email Field */}
        <View style={{ margin: 12, marginTop: 30 }}>
          <Text>Email</Text>
          <TextInput
            style={{
              height: 40,
              borderWidth: 1,
              borderColor: Colors?.BorderC,
              padding: 10,
              borderRadius: 5,
            }}
            onChangeText={setEmail}
            value={email}
            placeholder="Enter Your Email"
            keyboardType="email-address"
          />
        </View>

        {/* Password Field */}
        <View style={{ margin: 12 }}>
          <Text>Password</Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: Colors?.BorderC,
              borderRadius: 5,
              paddingHorizontal: 10,
            }}
          >
            <TextInput
              style={{ flex: 1, height: 40 }}
              onChangeText={setPassword}
              value={password}
              placeholder="Enter Your Password"
              secureTextEntry={secure}
            />
            <TouchableOpacity onPress={() => setSecure(!secure)}>
              <Ionicons
                name={secure ? 'eye-off' : 'eye'}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={{
            backgroundColor: Colors?.AppLogoText,
            marginHorizontal: 40,
            padding: 15,
            alignItems: 'center',
            borderRadius: 30,
            marginTop: 20,
          }}
          onPress={() => navigation?.navigate('OTP')}
        >
          <Text
            style={{ fontSize: 16, color: Colors.TextWhite, fontWeight: '700' }}
          >
            Login
          </Text>
        </TouchableOpacity>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 10,
          }}
        >
          <Text>Haven’t an account?</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('SignUp')}>
            <Text
              style={{
                color: Colors?.AppLogoText,
                fontWeight: '700',
                paddingLeft: 5,
              }}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={{ alignItems: 'center', marginTop: 10 }}
          onPress={() => navigation?.navigate('ForgotPassword')}
        >
          <Text
            style={{
              color: Colors?.AppLogoText,
              fontWeight: '700',
              paddingLeft: 5,
            }}
          >
            Forgot Password
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Login;

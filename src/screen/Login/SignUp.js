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
import gcss from '../GlobalCss/GCSS';
import Colors from '../Color';

const SignUp = () => {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={gcss?.F_1_B_W}>
      <View style={gcss?.F_1_B_W}>
        <View style={{ marginHorizontal: 20, marginTop: 60 }}>
          <Text style={{ fontSize: 35, fontWeight: '600' }}>Sign Up</Text>
        </View>

        <Image
          source={require('../../assets/LoginImg.png')}
          style={{ width: '100%', height: 300 }}
          resizeMode="contain"
        />

        <View style={{ margin: 12, marginTops: 30 }}>
          <Text style={{ marginBottom: 5 }}>Phone Number</Text>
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
            placeholder="+91 9234567891"
            keyboardType="email-address"
          />
        </View>

        <TouchableOpacity
          style={{
            backgroundColor: Colors?.AppLogoText,
            marginHorizontal: 30,
            padding: 15,
            alignItems: 'center',
            borderRadius: 30,
            marginTop: 20,
          }}
        >
          <Text
            style={{ fontSize: 16, color: Colors.TextWhite, fontWeight: '700' }}
          >
            Sign up
          </Text>
        </TouchableOpacity>

        <View style={{ margin: 20, position: 'relative' }}>
          <View
            style={{
              borderTopWidth: 1,
              borderColor: Colors?.BorderC,
              height: 1,
            }}
          />

          <View
            style={{
              position: 'absolute',
              top: -10,
              left: '50%',
              transform: [{ translateX: -20 }],
              backgroundColor: 'white',
              paddingHorizontal: 10,
            }}
          >
            <Text>Or</Text>
          </View>

          <View
            style={{
              borderWidth: 1,
              borderRadius: 5,
              flexDirection: 'row',
              padding: 10,
              marginTop: 30,
              alignItems: 'center',
              borderColor: Colors?.BorderC,
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../assets/googleIC.png')}
              style={{ width: 25, height: 25, marginRight: 5 }}
            />
            <Text style={{ fontSize: 14, fontWeight: '600' }}>
              Login with Google
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;

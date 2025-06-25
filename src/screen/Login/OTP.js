// /* eslint-disable no-alert */
/* eslint-disable react-native/no-inline-styles */

import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Colors from '../Color';
import Icons from '../Icon/Icon';

const OTP = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = index => {
    if (index > 0 && otp[index] === '') {
      inputs.current[index - 1]?.focus();
    }
  };

  // const handleVerify = () => {
  //   const enteredOtp = otp.join('');
  //   alert(`Entered OTP: ${enteredOtp}`);
  // };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.innerContainer}>
          <Text style={styles.title}>OTP Verification</Text>

          <View>
            <Text style={{ color: Colors?.Mid_gray, marginHorizontal: 10 }}>
              The verification code has been sent to you at
            </Text>

            <View
              style={{
                flexDirection: 'row',
                marginTop: 5,
                marginHorizontal: 10,
                // justifyContent: 'center'
              }}
            >
              <Text>+91 88564123</Text>
              <Text
                style={{
                  color: Colors?.AppLogoText,
                  fontSize: 14,
                  fontWeight: '700',
                }}
              >
                Edit
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginVertical: 20,
                marginHorizontal: 10,
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: Colors?.Mid_gray }}>
                The code will become invalid in{' '}
              </Text>
              <Text
                style={{
                  color: Colors?.AppLogoText,
                  fontSize: 14,
                  fontWeight: '700',
                }}
              >
                1:00{' '}
              </Text>
            </View>
          </View>
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                style={styles.inputBox}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={text => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace') {
                    handleBackspace(index);
                  }
                }}
                ref={ref => (inputs.current[index] = ref)}
              />
            ))}
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: 10,
            }}
          >
            <Text style={{ color: Colors?.Mid_gray }}>
              {' '}
              Have you not received a code?
            </Text>
            <View style={{ flexDirection: 'row' }}>
              <Icons
                name="replay"
                type="MaterialIcons"
                size={18}
                color={Colors?.AppLogoText}
              />
              <Text
                style={{
                  color: Colors?.AppLogoText,
                  fontSize: 14,
                  fontWeight: '700',
                }}
              >
                Resend
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: Colors?.AppLogoText,
              marginHorizontal: 10,
              padding: 15,
              alignItems: 'center',
              borderRadius: 30,
              marginTop: 20,
            }}
            onPress={() => navigation?.navigate('CreateProfile')}
          >
            <Text
              style={{
                fontSize: 16,
                color: Colors.TextWhite,
                fontWeight: '700',
              }}
            >
              Verify
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  inputBox: {
    width: 50,
    height: 50,
    marginHorizontal: 4,
    fontSize: 20,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    textAlign: 'center',
    color: '#000',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 140,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 16 },
});

export default OTP;

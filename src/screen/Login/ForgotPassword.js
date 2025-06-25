/* eslint-disable no-alert */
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
  Modal,
  Pressable,
  Animated,
  Image,
} from 'react-native';
import Colors from '../Color';
import Icons from '../Icon/Icon';

const ForgotPassword = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleChangeOtp = (text, index) => {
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
  const handleSendOtp = () => {
    if (phone.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }
    // Simulate API call
    setStep(2);
  };
  const handleVerifyOtp = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 4) {
      alert('Please enter complete OTP');
      return;
    }
    // Simulate OTP verification
    setStep(3);
  };
  const handleResetPassword = () => {
    if (!newPassword || !confirmPassword) {
      alert('Please enter both password fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Simulate password reset
    // alert('Password reset successful!');
    setModalVisible(true);
    // navigation.navigate('Login'); // change to your desired screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Forgot Password</Text>

          {/* STEP 1: ENTER PHONE NUMBER */}
          {step === 1 && (
            <View style={{ paddingHorizontal: 10 }}>
              <Text
                style={{
                  fontSize: 14,
                  marginBottom: 8,
                  color: Colors?.Mid_gray,
                }}
              >
                Please enter the phone number we will send the OTP in this phone
                number.
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  marginTop: 8,
                  //   color: Colors?.Mid_gray,
                }}
              >
                Phone Number
              </Text>
              <TextInput
                placeholder="Enter mobile number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                style={styles.textInput}
              />
              <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
                <Text style={styles.buttonText}>Send OTP</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 2: ENTER OTP */}
          {step === 2 && (
            <View>
              <Text style={styles.label}>Enter OTP sent to {phone}</Text>
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={styles.inputBox}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={text => handleChangeOtp(text, index)}
                    onKeyPress={({ nativeEvent }) => {
                      if (nativeEvent.key === 'Backspace') {
                        handleBackspace(index);
                      }
                    }}
                    ref={ref => (inputs.current[index] = ref)}
                  />
                ))}
              </View>

              <View style={styles.resendContainer}>
                <Text style={{ color: Colors?.Mid_gray }}>
                  Didn’t get code?
                </Text>
                <TouchableOpacity
                  style={{ flexDirection: 'row', marginLeft: 5 }}
                >
                  <Icons
                    name="replay"
                    type="MaterialIcons"
                    size={18}
                    color={Colors?.AppLogoText}
                  />
                  <Text style={styles.resendText}> Resend</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
                <Text style={styles.buttonText}>Verify OTP</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 3: RESET PASSWORD */}
          {step === 3 && (
            <View>
              <Text style={styles.label}>Reset Your Password</Text>
              <TextInput
                placeholder="New Password"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
                style={styles.textInput}
              />
              <TextInput
                placeholder="Confirm Password"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                style={styles.textInput}
              />
              <TouchableOpacity
                style={styles.button}
                onPress={handleResetPassword}
              >
                <Text style={styles.buttonText}>Change Password</Text>
              </TouchableOpacity>
              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
              >
                <View style={styles.modalOverlay}>
                  <View style={styles.modalContainer}>
                    <Image
                      source={require('../../assets/GreenCheck.png')}
                      style={{ width: 120, height: 120 }}
                    />
                    <Text style={styles.modalTitle}>
                      Password updated Successfully!
                    </Text>

                    <TouchableOpacity
                      style={[styles.button, { marginTop: 20, width: '100%' }]}
                      onPress={() => {
                        setModalVisible(false);
                        navigation.goBack();
                      }}
                    >
                      <Text style={styles.buttonText}>Continue to Login</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            </View>
          )}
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
  textInput: {
    borderWidth: 1,
    borderColor: Colors?.BorderC || '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors?.AppLogoText || '#007bff',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors?.TextWhite || '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  inputBox: {
    width: 50,
    height: 50,
    marginHorizontal: 5,
    fontSize: 20,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    textAlign: 'center',
    color: '#000',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    alignItems: 'center',
  },
  resendText: {
    color: Colors?.AppLogoText || '#007bff',
    fontWeight: '700',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalContainer: {
    height: '50%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});

export default ForgotPassword;

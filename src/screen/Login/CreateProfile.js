/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import gcss from '../GlobalCss/GCSS';
import Colors from '../Color';

const CreateProfile = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  return (
    <SafeAreaView style={gcss?.F_1_B_W}>
      <View style={gcss?.F_1_B_W}>
        <View style={{ marginHorizontal: 20, marginTop: 60 }}>
          <Text style={{ fontSize: 35, fontWeight: '600' }}>
            Create Profile
          </Text>
        </View>

        <View style={{ ...gcss?.M_12, marginTop: 30 }}>
          <Text>First Name</Text>
          <TextInput
            style={gcss?.InputFiled}
            onChangeText={setEmail}
            value={email}
            placeholder="Enter Your Email"
            keyboardType="email-address"
          />
        </View>
        <View style={gcss?.M_12}>
          <Text>Last Name</Text>
          <TextInput
            style={gcss?.InputFiled}
            onChangeText={setEmail}
            value={email}
            placeholder="Enter Your Email"
            keyboardType="email-address"
          />
        </View>

        <View style={gcss?.M_12}>
          <Text>Phone Number</Text>
          <TextInput
            style={gcss?.InputFiled}
            onChangeText={setEmail}
            value={email}
            placeholder="Enter Your Email"
            keyboardType="email-address"
          />
        </View>

        {/* Email Field */}
        <View style={gcss?.M_12}>
          <Text>Email</Text>
          <TextInput
            style={gcss?.InputFiled}
            onChangeText={setEmail}
            value={email}
            placeholder="Enter Your Email"
            keyboardType="email-address"
          />
        </View>

        {/* Password Field */}
        <View style={gcss?.M_12}>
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
        <View style={gcss?.M_12}>
          <Text>Confirm Password</Text>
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

        <TouchableOpacity
          style={{
            backgroundColor: Colors?.AppLogoText,
            marginHorizontal: 20,
            padding: 15,
            alignItems: 'center',
            borderRadius: 30,
            marginTop: 20,
          }}
          onPress={() => navigation?.navigate('Tabs')}
        >
          <Text
            style={{ fontSize: 16, color: Colors.TextWhite, fontWeight: '700' }}
          >
            Create Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CreateProfile;

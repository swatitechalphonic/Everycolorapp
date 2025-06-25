/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Image, SafeAreaView, Text } from 'react-native';
import ProfileItem from './ReUseCode/ProfileItem';
import gcss from './GlobalCss/GCSS';
import Icons from './Icon/Icon';

const ProfileScreen = () => {
  return (
    <SafeAreaView style={gcss?.F_1_B_W}>
      <View style={gcss?.F_1_B_W}>
        <View style={{ flexDirection: 'row', margin: 10 }}>
          <Image
            source={require('../assets/googleIC.png')}
            style={{ width: 60, height: 60, marginLeft: 10 }}
          />

          <View style={{ justifyContent: 'center', marginLeft: 10 }}>
            <Text style={gcss.FS_18_FW_600}>UserName</Text>
            <Text style={gcss?.C_MG}>UserName123@gmail.com</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: 12,
            marginBottom: 16,
          }}
        >
          {/* Order Box */}
          <View
            style={{
              width: '50%',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: '#000',
              paddingVertical: 12,
              marginRight: 6,
              borderRadius: 8,
            }}
          >
            <Icons name="package" type="Feather" size={18} />
            <Text style={{ marginLeft: 8 }}>Order</Text>
          </View>

          {/* Wishlist Box */}
          <View
            style={{
              width: '50%',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: '#000',
              paddingVertical: 12,
              borderRadius: 8,
            }}
          >
            <Icons name="heart" type="Feather" size={18} />
            <Text style={{ marginLeft: 8 }}>Wishlist</Text>
          </View>
        </View>

        <ProfileItem label="Personal Details" iconName="user" />
        <ProfileItem label="My Case Study" iconName="settings" />
        <ProfileItem label="Saved" iconName="lock" />
        <ProfileItem label="Change Password" iconName="bell" />
        <ProfileItem label="Privacy Policy" iconName="shield" />
        <ProfileItem label="Help & Support" iconName="help-circle" />
        <ProfileItem label="Logout" iconName="log-out" />
      </View>
    </SafeAreaView>
  );
};
export default ProfileScreen;

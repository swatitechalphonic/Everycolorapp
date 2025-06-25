/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icons from '../Icon/Icon';
import Colors from '../Color';

const ProfileItem = ({ label, iconName, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        marginHorizontal: 12,
        padding: 15,
        borderBottomWidth: 1,
        borderColor: Colors?.BorderC,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Icons
        name={iconName}
        type="Feather"
        size={20}
        color={label === 'Logout' ? 'red' : 'black'}
      />

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          flex: 1,
          marginLeft: 10,
        }}
      >
        <Text style={{ color: label === 'Logout' ? 'red' : 'black' }}>
          {label}
        </Text>
        <Icons name="chevron-right" type="Feather" size={20} />
      </View>
    </TouchableOpacity>
  );
};

export default ProfileItem;

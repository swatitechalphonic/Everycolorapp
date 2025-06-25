/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  SafeAreaView,
  Image,
  TextInput,
  Platform,
} from 'react-native';
import Icons from './Icon/Icon';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: 12,
          }}
        >
          <Image
            source={require('../assets/logo.png')}
            style={{ width: 50, height: 50 }}
            resizeMode="contain"
          />
          <Icons name="notifications-outline" type="Ionicons" size={30} />
        </View>

        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 10,
            paddingHorizontal: 15,
            paddingVertical: Platform.OS === 'ios' ? 12 : 8,
            flexDirection: 'row',
            alignItems: 'center',
            margin: 15,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 3,
          }}
        >
          <Ionicons name="search" size={20} color="#999" />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search a chat or message"
            style={{
              flex: 1,
              marginLeft: 10,
              color: '#000',
              fontSize: 16,
            }}
            placeholderTextColor="#999"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

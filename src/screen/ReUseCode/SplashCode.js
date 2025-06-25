/* eslint-disable react-native/no-inline-styles */
// components/SplashScreen.js
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const SplashScreen = ({
  onNext,
  onSkip,
  mainImage,
  headline,
  description,
  dotImage,
}) => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TouchableOpacity
        onPress={onSkip}
        style={{ alignItems: 'flex-end', paddingHorizontal: 20 }}
      >
        <Text style={{ color: 'black' }}>Skip</Text>
      </TouchableOpacity>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Image
          style={{ width: 350, height: 350, resizeMode: 'contain' }}
          source={mainImage}
        />

        <Text style={{ fontSize: 24, fontWeight: 'bold', marginTop: 20 }}>
          {headline}
        </Text>

        <Text
          style={{ textAlign: 'center', marginHorizontal: 20, marginTop: 10,color:'#A8A8A9' }}
        >
          {description}
        </Text>

        <Image
          style={{ width: '13%', height: 10, marginVertical: 20 }}
          resizeMode="contain"
          source={dotImage}
        />

        <TouchableOpacity onPress={onNext} style={{ marginTop: 10 }}>
          <Image
            style={{ width: 50, height: 50 }}
            source={require('../../assets/SplashIconRight.png')}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;

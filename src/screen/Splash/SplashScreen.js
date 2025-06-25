/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';
import Colors from '../Color';

import SplashScreen from '../ReUseCode/SplashCode';
import gcss from '../GlobalCss/GCSS';

export default function SplashScreens({ navigation }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => setStep(2), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <View style={styles.centerContent1}>
              <Image
                style={styles.logo}
                source={require('../../assets/AppLogoWithName.png')}
                resizeMode="contain"
              />
            </View>
          </>
        );
      case 2:
        return (
          <SplashScreen
            onNext={() => setStep(3)}
            onSkip={() => navigation.replace('Login')}
            mainImage={require('../../assets/Splash1.png')}
            headline="Choose Products"
            description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."
            dotImage={require('../../assets/SplastDot.png')}
          />
        );
      case 3:
        return (
          <>
            <SplashScreen
              onNext={() => setStep(4)}
              onSkip={() => navigation.replace('Login')}
              mainImage={require('../../assets/Splash2.png')}
              headline="Make Payment"
              description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."
              dotImage={require('../../assets/SplashDot2.png')}
            />
          </>
        );
      case 4:
        return (
          <>
            <SplashScreen
              onNext={() => setStep(5)}
              onSkip={() => navigation.replace('Login')}
              mainImage={require('../../assets/Splash3.png')}
              headline="Get Your Order"
              description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."
              dotImage={require('../../assets/SplashDot3.png')}
            />
          </>
        );
      case 5:
        return (
          <>
            <ImageBackground
              source={require('../../assets/SplashBG4.png')}
              style={styles.fullscreenImage}
              resizeMode="cover"
            >
              <View style={styles.whiteOverlay} />

              <View style={gcss?.F_1_JS_FE}>
                <Text style={styles.appName}>
                  You want Authentic, here you go!
                </Text>
                <Text
                  style={{ ...styles.appName, fontSize: 15, fontWeight: '400' }}
                >
                  Find it here, buy it now!
                </Text>

                <TouchableOpacity
                  style={{
                    backgroundColor: 'red',
                    margin: 30,
                    alignSelf: 'center',
                    padding: 20,
                    paddingHorizontal: 80,
                    borderRadius: 10,
                  }}
                  onPress={() => navigation?.navigate('Login')}
                >
                  <Text
                    style={{
                      color: Colors.TextWhite,
                      fontWeight: '700',
                      fontSize: 18,
                    }}
                  >
                    Get Started
                  </Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </>
        );
      default:
        return null;
    }
  };

  return <View style={gcss?.F_1_B_W}>{renderStep()}</View>;
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 30,
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  fullscreenImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  whiteOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(37, 36, 36, 0.4)',
  },
  centerContent1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 20,
  },
  appName: {
    fontSize: 45,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    padding: 20,
  },
});

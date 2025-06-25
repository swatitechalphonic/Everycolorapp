// CustomIcon.js
import React from 'react';

// Import different icon sets
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Foundation from 'react-native-vector-icons/Foundation';
import Octicons from 'react-native-vector-icons/Octicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Map icon types to actual components
const ICON_TYPES = {
  MaterialIcons,
  FontAwesome,
  Ionicons,
  Feather,
  Entypo,
  Foundation,
  Octicons,
  AntDesign,
  FontAwesome5,
  FontAwesome6,
  MaterialCommunityIcons,
};

const Icons = ({type = 'MaterialIcons', name, size = 24, color = '#000'}) => {
  const IconComponent = ICON_TYPES[type];

  if (!IconComponent) {
    console.warn(`Unknown icon type: ${type}`);
    return null;
  }

  return <IconComponent name={name} size={size} color={color} />;
};

export default Icons;

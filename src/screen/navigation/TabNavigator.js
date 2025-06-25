import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../HomeScreen';
import ProfileScreen from '../ProfileScreen';
import Colors from '../Color';
import Icons from '../Icon/Icon';
import Order from '../Order/Order';
import Categories from '../Categories/Categories';
import Cart from '../Cart/Cart';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({ color, size }) => {
          let iconName = '';
          let iconType = 'Foundation';

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              iconType = 'Foundation';
              break;
            case 'Order':
              iconName = 'bag-check';
              iconType = 'Ionicons';
              break;
            case 'Categories':
              iconName = 'appstore1';
              iconType = 'AntDesign';
              break;
            case 'Cart':
              iconName = 'cart';
              iconType = 'Ionicons';
              break;
            case 'Notifications':
              iconName = 'notifications';
              iconType = 'Ionicons';
              break;
            case 'Profile':
              iconName = 'user';
              iconType = 'FontAwesome';
              break;
            default:
              iconName = 'circle';
              iconType = 'Feather';
          }

          return (
            <Icons type={iconType} name={iconName} color={color} size={size} />
          );
        },
        tabBarActiveTintColor: Colors?.Button,
        tabBarInactiveTintColor: Colors?.lite_gray,
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Order" component={Order} />
      <Tab.Screen name="Categories" component={Categories} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

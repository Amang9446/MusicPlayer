import { TAB_ICONS } from '../config/tabIcons';
import { Colors } from '../constants';
import {
  horizontalScale,
  normalize,
  verticalScale,
} from '../constants/responsive';
import { Home, Library, Profile, Search } from '../screens';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RouteProp } from '@react-navigation/native';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type BottomTabParamList = {
  Home: undefined;
  Library: undefined;
  Search: undefined;
  Profile: undefined;
};

const Tabs = createBottomTabNavigator<BottomTabParamList>();

const screenOptions = (
  route: RouteProp<BottomTabParamList, keyof BottomTabParamList>,
  insets: { bottom: number },
): BottomTabNavigationOptions => ({
  tabBarIcon: ({ focused, color, size }) => {
    const IconComponent = TAB_ICONS[route.name];
    if (!IconComponent) return null;

    return (
      <IconComponent
        size={size}
        color={color}
        variant={focused ? 'Bold' : 'Outline'}
      />
    );
  },

  tabBarActiveTintColor: Colors.white,
  tabBarInactiveTintColor: Colors.textSecondary,
  headerShown: false,
  tabBarStyle: {
    backgroundColor: Colors.surface,
    height:
      Platform.OS === 'ios'
        ? Math.min(horizontalScale(70) + insets.bottom, horizontalScale(90))
        : horizontalScale(70) + insets.bottom,
    paddingBottom: Platform.OS === 'ios' ? insets.bottom : 0,
    borderTopWidth: 0,
    elevation: 0,
  },
  tabBarIconStyle: {
    marginVertical: verticalScale(8),
  },
  tabBarLabelStyle: {
    fontSize: normalize(12),
    marginBottom: Platform.OS === 'ios' ? 0 : verticalScale(8),
  },
});
const BottomTabs = () => {
  const insets = useSafeAreaInsets();
  return (
    <Tabs.Navigator screenOptions={({ route }) => screenOptions(route, insets)}>
      <Tabs.Screen name="Home" component={Home} />
      <Tabs.Screen name="Library" component={Library} />
      <Tabs.Screen name="Search" component={Search} />
      <Tabs.Screen name="Profile" component={Profile} />
    </Tabs.Navigator>
  );
};

export default BottomTabs;

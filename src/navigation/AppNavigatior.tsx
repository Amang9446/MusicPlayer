import GetStarted from '../screens/get-started';
import BottomTabs from './BottomTabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMMKVBoolean } from 'react-native-mmkv';

const Stack = createNativeStackNavigator();
const AppNavigator = () => {
  const [isGetStarted, setIsGetStarted] = useMMKVBoolean('is_get_started');

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {isGetStarted ? (
          <Stack.Screen name="MainTabs" component={BottomTabs} />
        ) : (
          <Stack.Screen name="GetStarted">
            {props => (
              <GetStarted {...props} setIsGetStarted={setIsGetStarted} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

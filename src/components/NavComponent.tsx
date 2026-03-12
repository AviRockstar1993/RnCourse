import { Text, View, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AllExpanses from '../screens/AllExpanses';
import ManageExpanses from '../screens/ManageExpanses';
import RecentExpanses from '../screens/RecentExpanses';
import strings from '../constant/strings';
import GlobalStyles from '../constant/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import IconButtons from './UI/IconButtons';
import SelfSignature from '../screens/SelfSignature';

const Stack = createNativeStackNavigator();
const BottomTab = createBottomTabNavigator();

const ExpansesOverView: any = () => {
  return (
    <BottomTab.Navigator
      screenOptions={({ navigation }: any) => ({
        headerStyle: { backgroundColor: GlobalStyles.COBALTBLUE },
        headerTintColor: GlobalStyles.P_WHITE,
        tabBarStyle: { backgroundColor: GlobalStyles.COBALTBLUE },
        tabBarActiveTintColor: GlobalStyles.ORANGE,
        headerRight: ({ tintColor }) => (
          <IconButtons
            icon="add-outline"
            size={24}
            color={tintColor}
            onPress={() => {
              navigation.navigate(strings.ManageExpanses);
            }}
          />
        ),
      })}
    >
      <BottomTab.Screen
        name={strings.RecentExpanses}
        component={RecentExpanses}
        options={{
          title: strings.RecentExpanses,
          tabBarLabel: 'Recent',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
        }}
      />
      <BottomTab.Screen
        name={strings.AllExpanses}
        component={AllExpanses}
        options={{
          title: strings.AllExpanses,
          tabBarLabel: 'All',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
      <BottomTab.Screen
        name={strings.Signature}
        component={SelfSignature}
        options={{
          title: strings.Signature,
          tabBarLabel: 'Signature',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pencil-outline" size={size} color={color} />
          ),
        }}
      />
    </BottomTab.Navigator>
  );
};

const NavComponent = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: GlobalStyles.P_WHITE,
          headerStyle: { backgroundColor: GlobalStyles.COBALTBLUE },
        }}
      >
        <Stack.Screen
          name={strings.ExpansesOverView}
          component={ExpansesOverView}
          options={{
            headerShown: false,
            headerTintColor: GlobalStyles.P_WHITE,
            headerStyle: { backgroundColor: GlobalStyles.BLUE },
          }}
        />
        <Stack.Screen
          name={strings.ManageExpanses}
          component={ManageExpanses}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default NavComponent;

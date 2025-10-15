import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import VeteransChatScreen from './src/screens/VeteransChatScreen';
import FamilyChatScreen from './src/screens/FamilyChatScreen';
import HelpScreen from './src/screens/HelpScreen';
import AdminScreen from './src/screens/AdminScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
export default function App(){
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:'#111'},headerTintColor:'#fff'}}>
          <Stack.Screen name="Home" component={HomeScreen} options={{title:'The Watch'}}/>
          <Stack.Screen name="VeteransChat" component={VeteransChatScreen} options={{title:'Veterans Chat'}}/>
          <Stack.Screen name="FamilyChat" component={FamilyChatScreen} options={{title:'Family Chat'}}/>
          <Stack.Screen name="Help" component={HelpScreen} options={{title:'Help'}}/>
          <Stack.Screen name="Admin" component={AdminScreen} options={{title:'Alpha Panel'}}/>
          <Stack.Screen name="Profile" component={ProfileScreen} options={{title:'Profile'}}/>
          <Stack.Screen name="Login" component={LoginScreen} options={{title:'Login'}}/>
          <Stack.Screen name="Register" component={RegisterScreen} options={{title:'Register'}}/>
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
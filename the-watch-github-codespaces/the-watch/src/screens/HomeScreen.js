import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BigButton from '../components/BigButton';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }){
  const { user, profile } = useAuth();
  return (<View style={s.c}>
    <Text style={s.h1}>Welcome {profile?.name || 'brother'}</Text>
    <BigButton label="Veterans Chat" onPress={()=>navigation.navigate('VeteransChat')} />
    <BigButton label="Family Chat" onPress={()=>navigation.navigate('FamilyChat')} />
    <BigButton label="Help (DM On-Duty Alpha)" onPress={()=>navigation.navigate('Help')} />
    <BigButton label={user ? 'Profile' : 'Login / Register'} onPress={()=>navigation.navigate(user ? 'Profile' : 'Login')} />
    {(profile?.role==='alpha'||profile?.role==='admin') && <BigButton label="Alpha / Admin Panel" onPress={()=>navigation.navigate('Admin')} />}
  </View>);
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:16}, h1:{color:'#f9fafb',fontSize:24,fontWeight:'800',marginBottom:16} });
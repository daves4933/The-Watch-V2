import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
export default function ProfileScreen(){
  const { user, profile, logout } = useAuth();
  if(!user) return <View style={s.c}><Text style={s.t}>Not logged in.</Text></View>;
  return (<View style={s.c}>
      <Text style={s.h1}>Profile</Text>
      <Text style={s.t}>Name: {profile?.name}</Text>
      <Text style={s.t}>Email: {profile?.email}</Text>
      <Text style={s.t}>Role: {profile?.role}</Text>
      <Text style={s.t}>Posting: {profile?.canPost ? 'allowed' : 'muted'}</Text>
      <Button title="Logout" onPress={logout} />
  </View>);
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:16,gap:8}, h1:{color:'#f9fafb',fontSize:24,fontWeight:'800'}, t:{color:'#e5e7eb'} });
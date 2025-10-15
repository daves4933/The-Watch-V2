import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
export default function LoginScreen({ navigation }){
  const { login } = useAuth();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  return (<View style={s.c}>
    <Text style={s.h1}>Login</Text>
    <TextInput placeholder="Email" placeholderTextColor="#6b7280" style={s.i} value={email} onChangeText={setEmail} />
    <TextInput placeholder="Password" placeholderTextColor="#6b7280" style={s.i} value={password} onChangeText={setPassword} secureTextEntry />
    <Button title="Login" onPress={async()=>{try{await login({email,password}); navigation.navigate('Home');}catch(e){Alert.alert('Login failed', e.message);}}} />
    <Text style={s.l} onPress={()=>navigation.navigate('Register')}>Need an account? Register</Text>
  </View>);
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:16}, h1:{color:'#f9fafb',fontSize:24,fontWeight:'800',marginBottom:16}, i:{borderWidth:1,borderColor:'#1f2937',borderRadius:10,padding:12,color:'#e5e7eb',marginBottom:12}, l:{color:'#60a5fa',marginTop:12} });
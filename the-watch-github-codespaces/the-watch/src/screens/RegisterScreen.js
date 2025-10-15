import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
export default function RegisterScreen({ navigation }){
  const { register } = useAuth();
  const [form,setForm]=useState({ name:'', email:'', password:'', role:'veteran' });
  const set=(k,v)=>setForm(s=>({...s,[k]:v}));
  return (<View style={s.c}>
    <Text style={s.h1}>Create account</Text>
    <TextInput placeholder="Full name" placeholderTextColor="#6b7280" style={s.i} value={form.name} onChangeText={v=>set('name',v)} />
    <TextInput placeholder="Email" placeholderTextColor="#6b7280" style={s.i} value={form.email} onChangeText={v=>set('email',v)} />
    <TextInput placeholder="Password" placeholderTextColor="#6b7280" style={s.i} value={form.password} onChangeText={v=>set('password',v)} secureTextEntry />
    <View style={{flexDirection:'row',gap:12,marginVertical:8}}>
      <Button title={form.role==='veteran'?'Veteran ✅':'Veteran'} onPress={()=>set('role','veteran')} />
      <Button title={form.role==='family'?'Spouse/Family ✅':'Spouse/Family'} onPress={()=>set('role','family')} />
    </View>
    <Button title="Create account" onPress={async()=>{try{await register(form); navigation.navigate('Home');}catch(e){alert(e.message);}}} />
  </View>);
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:16}, h1:{color:'#f9fafb',fontSize:24,fontWeight:'800',marginBottom:16}, i:{borderWidth:1,borderColor:'#1f2937',borderRadius:10,padding:12,color:'#e5e7eb',marginBottom:12} });
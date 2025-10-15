import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
export default function BigButton({ label, onPress }){
  return (<TouchableOpacity style={s.btn} onPress={onPress} activeOpacity={0.85}><Text style={s.t}>{label}</Text></TouchableOpacity>);
}
const s = StyleSheet.create({ btn:{backgroundColor:'#1f2937',paddingVertical:20,borderRadius:16,marginVertical:8,alignItems:'center',borderWidth:1,borderColor:'#374151'}, t:{color:'#f9fafb',fontSize:18,fontWeight:'800'} });
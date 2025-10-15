import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';

export default function AdminScreen(){
  const { profile } = useAuth();
  const [users,setUsers]=useState([]);

  const load = async () => {
    const snap = await getDocs(collection(db,'users'));
    setUsers(snap.docs.map(d => d.data()));
  };
  useEffect(()=>{ load(); },[]);

  const toggleMute = async (u) => {
    try{ await updateDoc(doc(db,'users',u.id), { canPost: !u.canPost }); Alert.alert('OK', `${u.name} is now ${!u.canPost ? 'unmuted' : 'muted'}.`); load(); }
    catch(e){ Alert.alert('Error', e.message); }
  };
  const promoteAlpha = async (u) => {
    try{ await updateDoc(doc(db,'users',u.id), { role: 'alpha' }); load(); }
    catch(e){ Alert.alert('Error', e.message); }
  };
  const toggleOnDuty = async (u) => {
    try{ await updateDoc(doc(db,'users',u.id), { onDuty: !u.onDuty }); load(); }
    catch(e){ Alert.alert('Error', e.message); }
  };

  if (!(profile?.role==='alpha' || profile?.role==='admin')) return <View style={s.c}><Text style={s.den}>Alpha/Admin only.</Text></View>;

  return (
    <View style={s.c}>
      <Text style={s.h1}>Alpha / Admin Panel</Text>
      <FlatList data={users} keyExtractor={(u)=>u.id} renderItem={({item})=>(
        <View style={s.row}>
          <Text style={s.t}>{item.name} • {item.role} • {item.canPost ? 'can post' : 'muted'} • {item.onDuty ? 'on duty' : 'off duty'}</Text>
          <View style={{flexDirection:'row',gap:8,marginTop:6}}>
            <Button title={item.canPost ? 'Mute' : 'Unmute'} onPress={()=>toggleMute(item)} />
            {item.role!=='alpha' && <Button title="Promote to Alpha" onPress={()=>promoteAlpha(item)} />}
            <Button title={item.onDuty ? 'Set Off Duty' : 'Set On Duty'} onPress={()=>toggleOnDuty(item)} />
          </View>
        </View>
      )} />
    </View>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:12}, h1:{color:'#f9fafb',fontSize:22,fontWeight:'800',marginBottom:8}, t:{color:'#e5e7eb'}, row:{borderBottomWidth:1,borderBottomColor:'#111827',paddingVertical:8}, den:{color:'#f59e0b'} });
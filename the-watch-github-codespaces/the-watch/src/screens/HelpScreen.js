import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

export default function HelpScreen(){
  const { user } = useAuth();
  const [onDuty,setOnDuty]=useState(null);
  const [loading,setLoading]=useState(false);

  useEffect(()=>{
    (async()=>{
      try{
        const q = query(collection(db,'users'), where('onDuty','==',true));
        const snap = await getDocs(q);
        const alphas = snap.docs.map(d => d.data()).filter(x => ['alpha','admin'].includes(x.role));
        setOnDuty(alphas[0] || null);
      }catch(e){ console.warn(e); }
    })();
  },[]);

  const connect = async () => {
    if(!onDuty){ Alert.alert('No Alpha on duty','Try again later or call the helpline.'); return; }
    setLoading(true);
    try{
      await addDoc(collection(db,'help_threads'), {
        created_at: serverTimestamp(),
        veteran_id: user.uid,
        alpha_id: onDuty.id,
        status: 'open'
      });
      Alert.alert('Connected', `You are now connected with ${onDuty.name}. Check your DMs.`);
    }catch(e){ Alert.alert('Error', e.message); }
    finally{ setLoading(false); }
  };

  return (
    <View style={s.c}>
      <Text style={s.h1}>Need to talk?</Text>
      <Text style={s.t}>Press the button to open a private chat with the on-duty Alpha Sheepdog.</Text>
      <Button title={loading ? 'Connecting...' : 'Start Private Chat'} onPress={connect} />
      <Text style={s.meta}>On-duty: {onDuty ? onDuty.name : 'No one set'}</Text>
    </View>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:16,gap:12}, h1:{color:'#f9fafb',fontSize:24,fontWeight:'800'}, t:{color:'#e5e7eb'}, meta:{color:'#9ca3af',marginTop:8} });
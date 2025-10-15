import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
export default function VeteransChatScreen(){
  const { user, profile } = useAuth();
  const [messages,setMessages]=useState([]); const [text,setText]=useState('');
  useEffect(()=>{ const q=query(collection(db,'chats','veterans_chat','messages'),orderBy('created_at','asc')); return onSnapshot(q,snap=>setMessages(snap.docs.map(d=>({id:d.id,...d.data()})))); },[]);
  const send=async()=>{ if(!text.trim())return; if(profile?.canPost===false){Alert.alert('Muted','You can read but cannot post until you speak to an Alpha.'); return;} await addDoc(collection(db,'chats','veterans_chat','messages'),{text,userId:user.uid,name:profile?.name||'Unknown',created_at:serverTimestamp()}); setText(''); };
  return(<View style={s.c}>{profile?.canPost===false?<Text style={s.m}>You are currently muted. Please contact an Alpha Sheepdog.</Text>:null}
    <FlatList data={messages} keyExtractor={i=>i.id} renderItem={({item})=><Text style={s.msg}><Text style={s.n}>{item.name}:</Text> {item.text}</Text>} />
    <View style={s.row}><TextInput style={s.i} placeholder="Write a message..." placeholderTextColor="#6b7280" value={text} onChangeText={setText}/><Button title="Send" onPress={send}/></View>
  </View>);
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#0b0f14',padding:12}, msg:{color:'#e5e7eb',paddingVertical:6}, n:{color:'#93c5fd'}, row:{flexDirection:'row',gap:8,alignItems:'center'}, i:{flex:1,borderWidth:1,borderColor:'#1f2937',borderRadius:10,padding:10,color:'#e5e7eb'}, m:{color:'#f59e0b',marginBottom:8} });
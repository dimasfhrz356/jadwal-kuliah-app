import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SummaryScreen from './screens/SummaryScreen';
import MeetingListScreen from './screens/MeetingListScreen';
import WeeklyScheduleScreen from './screens/WeeklyScheduleScreen';

// ============================================================
// APP.JS — Entry point
// Menghubungkan 3 halaman (Ringkasan / Daftar Pertemuan / Jadwal
// per Hari) menggunakan React Navigation Native Stack.
// ============================================================

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="RingkasanMatkul"
        screenOptions={{
          headerStyle: { backgroundColor: '#4F46E5' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen
          name="RingkasanMatkul"
          component={SummaryScreen}
          options={{ title: 'Ringkasan Matkul' }}
        />
        <Stack.Screen
          name="DaftarPertemuan"
          component={MeetingListScreen}
          options={{ title: 'Daftar Pertemuan' }}
        />
        <Stack.Screen
          name="JadwalPerHari"
          component={WeeklyScheduleScreen}
          options={{ title: 'Jadwal Mingguan' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

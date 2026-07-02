import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { courses } from '../data/scheduleData';

// ============================================================
// HALAMAN A — RINGKASAN MATA KULIAH
// Teknik rendering: .map() pada array statis `courses`
// Setiap item menampilkan: nama matkul, kode, SKS, dosen pengampu
// Key unik: course.id (wajib, sesuai ketentuan II.A)
// ============================================================
export default function SummaryScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Jadwal Kuliah</Text>
      <Text style={styles.subHeader}>Mata Kuliah Semester Ini</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {courses.map((course) => (
          <View key={course.id} style={styles.card}>
            <Text style={styles.courseName}>{course.nama}</Text>
            <Text style={styles.courseDetail}>
              {course.kode} · {course.sks} SKS · {course.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.navRow}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('DaftarPertemuan')}
        >
          <Text style={styles.navButtonText}>Daftar Pertemuan →</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('JadwalPerHari')}
        >
          <Text style={styles.navButtonText}>Jadwal per Hari →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA', paddingTop: 16 },
  header: { fontSize: 22, fontWeight: '700', textAlign: 'center', color: '#1A1A2E' },
  subHeader: {
    fontSize: 14,
    color: '#6B7280',
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  courseName: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  courseDetail: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  navButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 12 },
});

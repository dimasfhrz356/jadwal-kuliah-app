import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { weeklySchedule } from '../data/scheduleData';

// ============================================================
// HALAMAN C — JADWAL PER HARI
// Teknik rendering: SectionList, dikelompokkan berdasarkan hari
// Setiap item: nama matkul, ruangan, jam mulai-selesai
// Header seksi (nama hari) wajib bergaya berbeda dari item biasa
// (ketentuan II.C)
// ============================================================

function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.hari}</Text>
    </View>
  );
}

function ScheduleItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.courseName}>{item.matkul}</Text>
      <Text style={styles.detail}>
        Ruang {item.ruangan} · {item.jamMulai} – {item.jamSelesai}
      </Text>
    </View>
  );
}

export default function WeeklyScheduleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal per Hari</Text>

      <SectionList
        sections={weeklySchedule}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ScheduleItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        ListHeaderComponent={
          <Text style={styles.listTitle}>Jadwal Kuliah Mingguan</Text>
        }
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA' },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 14,
    color: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  list: { paddingBottom: 24 },
  // Header seksi (nama hari) — gaya berbeda dari item: latar gelap,
  // teks putih, huruf kapital, agar jelas terpisah dari kartu jadwal.
  sectionHeader: {
    backgroundColor: '#4F46E5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  courseName: { fontSize: 14, fontWeight: '700', color: '#1A1A2E' },
  detail: { fontSize: 12, color: '#6B7280', marginTop: 3 },
});

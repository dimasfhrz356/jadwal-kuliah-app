import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { meetings } from '../data/scheduleData';

// ============================================================
// HALAMAN B — DAFTAR PERTEMUAN
// Teknik rendering: FlatList pada array statis `meetings` (20 item)
// Wajib mengimplementasikan 4 props (ketentuan II.B):
//   - keyExtractor
//   - ItemSeparatorComponent
//   - ListHeaderComponent
//   - ListEmptyComponent
// ============================================================

// Ganti array ini ke [] untuk melihat tampilan ListEmptyComponent
const DATA_PERTEMUAN = meetings;

function MeetingItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.detail}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

function ListHeader() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Total {DATA_PERTEMUAN.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🗂️</Text>
      <Text style={styles.emptyText}>Belum ada data pertemuan</Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export default function MeetingListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Daftar Pertemuan</Text>

      <FlatList
        data={DATA_PERTEMUAN}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MeetingItem item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={
          DATA_PERTEMUAN.length === 0 ? styles.emptyList : styles.list
        }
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
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  emptyList: { flexGrow: 1 },
  listHeader: { paddingVertical: 14 },
  listHeaderTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  listHeaderSubtitle: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
  },
  title: { fontSize: 14, fontWeight: '700', color: '#1A1A2E' },
  detail: { fontSize: 12, color: '#6B7280', marginTop: 3 },
  separator: { height: 10 },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: { fontSize: 40, marginBottom: 8 },
  emptyText: { fontSize: 14, color: '#9CA3AF' },
});

import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  // Logs de ejemplo para ver en la consola
  console.log('✅ Mensaje normal: Pantalla Home cargada correctamente');
  console.warn('⚠️ Advertencia: Este es un warning de ejemplo');
  console.error('❌ Error: Este es un error de ejemplo (no afecta la app)');
  
  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <Text style={styles.greeting}>¡Hola! </Text>
          <Text style={styles.subtitle}>¿Qué quieres hacer hoy?</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.actionsGrid}>
            <ActionCard
              icon="add-circle"
              title="Crear Nuevo"
              colors={['#3b82f6', '#2563eb']}
            />
            <ActionCard
              icon="search"
              title="Buscar"
              colors={['#8b5cf6', '#7c3aed']}
            />
            <ActionCard
              icon="notifications"
              title="Notificaciones"
              colors={['#ef4444', '#dc2626']}
            />
            <ActionCard
              icon="settings"
              title="Configuración"
              colors={['#10b981', '#059669']}
            />
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actividad Reciente</Text>
          <ActivityItem
            icon="checkmark-circle"
            title="Tarea completada"
            time="Hace 2 horas"
            color="#10b981"
          />
          <ActivityItem
            icon="star"
            title="Nueva insignia desbloqueada"
            time="Hace 5 horas"
            color="#eab308"
          />
          <ActivityItem
            icon="people"
            title="Nuevo seguidor"
            time="Hace 1 día"
            color="#3b82f6"
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function ActionCard({ icon, title, colors }: { icon: any; title: string; colors: readonly [string, string, ...string[]] }) {
  return (
    <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
      <LinearGradient colors={colors} style={styles.actionGradient}>
        <Ionicons name={icon} size={32} color="white" />
        <Text style={styles.actionTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

function ActivityItem({ icon, title, time, color }: { icon: any; title: string; time: string; color: string }) {
  return (
    <View style={styles.activityItem}>
      <View style={[styles.activityIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{title}</Text>
        <Text style={styles.activityTime}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  headerCard: {
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#d1d5db',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  actionTitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 14,
    color: '#9ca3af',
  },
});


import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Profile() {
  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.iconGlassmorphism}>
            <LinearGradient
              colors={['#00ff88', '#10b981']}
              style={styles.avatar}
            >
              <Ionicons name="person" size={60} color="white" />
            </LinearGradient>
          </View>
          <Text style={styles.name}>Usuario Demo</Text>
          <Text style={styles.email}>usuario@alex-store.com</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatItem label="Proyectos" value="12" icon="folder" />
          <StatItem label="Seguidores" value="1.2K" icon="people" />
          <StatItem label="Logros" value="8" icon="trophy" />
        </View>

        {/* Menu Options */}
        <View style={styles.section}>
          <MenuItem
            icon="person-circle"
            title="Editar Perfil"
            subtitle="Actualiza tu información"
            colors={['#3b82f6', '#2563eb']}
          />
          <MenuItem
            icon="notifications"
            title="Notificaciones"
            subtitle="Configura tus alertas"
            colors={['#8b5cf6', '#7c3aed']}
          />
          <MenuItem
            icon="shield-checkmark"
            title="Privacidad y Seguridad"
            subtitle="Gestiona tu privacidad"
            colors={['#10b981', '#059669']}
          />
          <MenuItem
            icon="help-circle"
            title="Ayuda y Soporte"
            subtitle="¿Necesitas ayuda?"
            colors={['#eab308', '#f59e0b']}
          />
          <MenuItem
            icon="information-circle"
            title="Acerca de"
            subtitle="Versión 1.0.0"
            colors={['#64748b', '#475569']}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7}>
          <LinearGradient
            colors={['#ef4444', '#dc2626']}
            style={styles.logoutGradient}
          >
            <Ionicons name="log-out" size={24} color="white" />
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function StatItem({ label, value, icon }: { label: string; value: string; icon: any }) {
  return (
    <View style={styles.statItem}>
      <Ionicons name={icon} size={24} color="#eab308" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MenuItem({ icon, title, subtitle, colors }: { icon: any; title: string; subtitle: string; colors: readonly [string, string, ...string[]] }) {
  return (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
      <LinearGradient colors={colors} style={styles.menuIcon}>
        <Ionicons name={icon} size={24} color="white" />
      </LinearGradient>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
    </TouchableOpacity>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  iconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 60,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#eab308',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#9ca3af',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
    fontFamily: 'System',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 136, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  menuSubtitle: {
    fontSize: 15,
    color: '#9ca3af',
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 255, 136, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  logoutButton: {
    marginTop: 12,
    marginBottom: 32,
    borderRadius: 12,
    overflow: 'hidden',
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    gap: 12,
  },
  logoutText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});


import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const { width } = Dimensions.get('window');

export default function AdminPanel() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');

  const adminStats = {
    totalUsers: 1247,
    totalOrders: 892,
    totalRevenue: 125000,
    pendingOrders: 23
  };

  const recentOrders = [
    { id: 1, customer: 'Juan Pérez', product: 'iPhone 15 Pro', amount: 45000, status: 'pending' },
    { id: 2, customer: 'María García', product: 'MacBook Air M3', amount: 65000, status: 'shipped' },
    { id: 3, customer: 'Carlos López', product: 'AirPods Pro 2', amount: 8500, status: 'delivered' },
    { id: 4, customer: 'Ana Martínez', product: 'Samsung Galaxy S24', amount: 42000, status: 'processing' }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'processing': return '#3b82f6';
      case 'shipped': return '#8b5cf6';
      case 'delivered': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'processing': return 'Procesando';
      case 'shipped': return 'Enviado';
      case 'delivered': return 'Entregado';
      default: return 'Desconocido';
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión del panel administrativo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cerrar Sesión', 
          style: 'destructive',
          onPress: () => router.push('/')
        }
      ]
    );
  };

  const renderDashboard = () => (
    <View style={styles.tabContent}>
      {/* Header con saludo */}
      <View style={styles.dashboardHeader}>
        <Text style={styles.dashboardTitle}>¡Bienvenido de vuelta!</Text>
        <Text style={styles.dashboardSubtitle}>Aquí tienes un resumen de tu tienda</Text>
      </View>
      
      {/* Estadísticas principales */}
      <View style={styles.mainStatsContainer}>
        <View style={styles.mainStatCard}>
          
          <View style={styles.mainStatContent}>
            <Text style={styles.mainStatValue}>{adminStats.totalUsers.toLocaleString()}</Text>
            <Text style={styles.mainStatLabel}>Usuarios Totales</Text>
            <Text style={styles.mainStatChange}>+12% este mes</Text>
          </View>
        </View>

        <View style={styles.mainStatCard}>
        
          <View style={styles.mainStatContent}>
            <Text style={styles.mainStatValue}>{formatPrice(adminStats.totalRevenue)}</Text>
            <Text style={styles.mainStatLabel}>Ingresos Totales</Text>
            <Text style={styles.mainStatChange}>+8% este mes</Text>
          </View>
        </View>
      </View>

      {/* Estadísticas secundarias */}
      <View style={styles.secondaryStatsGrid}>
        <View style={styles.secondaryStatCard}>
          <View style={styles.secondaryStatIconContainer}>
            <Ionicons name="bag" size={20} color="#3b82f6" />
          </View>
         
          <Text style={styles.secondaryStatValue}>{adminStats.totalOrders.toLocaleString()}</Text>
          <Text style={styles.secondaryStatLabel}>Pedidos</Text>
        </View>

        <View style={styles.secondaryStatCard}>
          <View style={styles.secondaryStatIconContainer}>
            <Ionicons name="time" size={20} color="#ef4444" />
          </View>
          <Text style={styles.secondaryStatValue}>{adminStats.pendingOrders}</Text>
          <Text style={styles.secondaryStatLabel}>Pendientes</Text>
        </View>

        <View style={styles.secondaryStatCard}>
          <View style={styles.secondaryStatIconContainer}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
          </View>
          <Text style={styles.secondaryStatValue}>98%</Text>
          <Text style={styles.secondaryStatLabel}>Satisfacción</Text>
        </View>

        <View style={styles.secondaryStatCard}>
          <View style={styles.secondaryStatIconContainer}>
            <Ionicons name="trending-up" size={20} color="#8b5cf6" />
          </View>
          <Text style={styles.secondaryStatValue}>+15%</Text>
          <Text style={styles.secondaryStatLabel}>Crecimiento</Text>
        </View>
      </View>

      {/* Pedidos Recientes */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pedidos Recientes</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>Ver todos</Text>
            <Ionicons name="chevron-forward" size={16} color="#00ff88" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.ordersContainer}>
          {recentOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View style={styles.orderCustomerInfo}>
                  <Text style={styles.orderCustomer}>{order.customer}</Text>
                  <Text style={styles.orderProduct}>{order.product}</Text>
                </View>
                <View style={styles.orderAmountContainer}>
                  <Text style={styles.orderAmount}>{formatPrice(order.amount)}</Text>
                </View>
              </View>
              <View style={styles.orderFooter}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                    {getStatusText(order.status)}
                  </Text>
                </View>
                <Text style={styles.orderDate}>Hace 2 horas</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderProducts = () => (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Gestión de Productos</Text>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={() => router.push('/add-product')}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.primaryButtonText}>Agregar Producto</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={() => router.push('/products')}
        >
          <Ionicons name="list" size={20} color="#00ff88" />
          <Text style={styles.secondaryButtonText}>Ver Inventario</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="pricetag" size={24} color="#f59e0b" />
          <Text style={styles.actionCardText}>Actualizar Precios</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="trending-up" size={24} color="#10b981" />
          <Text style={styles.actionCardText}>Aplicar Descuentos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="analytics" size={24} color="#3b82f6" />
          <Text style={styles.actionCardText}>Ver Estadísticas</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderUsers = () => (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Gestión de Usuarios</Text>
      
      <View style={styles.userStats}>
        <View style={styles.userStatCard}>
          <Ionicons name="person-add" size={24} color="#10b981" />
          <Text style={styles.userStatNumber}>+47</Text>
          <Text style={styles.userStatLabel}>Nuevos esta semana</Text>
        </View>
        
        <View style={styles.userStatCard}>
          <Ionicons name="people" size={24} color="#3b82f6" />
          <Text style={styles.userStatNumber}>1,247</Text>
          <Text style={styles.userStatLabel}>Usuarios activos</Text>
        </View>
      </View>

      <View style={styles.userActions}>
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="mail" size={24} color="#8b5cf6" />
          <Text style={styles.actionCardText}>Enviar Notificaciones</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="shield-checkmark" size={24} color="#ef4444" />
          <Text style={styles.actionCardText}>Gestionar Permisos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="download" size={24} color="#f59e0b" />
          <Text style={styles.actionCardText}>Exportar Datos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderSettings = () => (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Configuración</Text>
      
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Configuración General</Text>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="storefront" size={24} color="#00ff88" />
          <Text style={styles.settingText}>Información de la Tienda</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="card" size={24} color="#3b82f6" />
          <Text style={styles.settingText}>Métodos de Pago</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="car" size={24} color="#8b5cf6" />
          <Text style={styles.settingText}>Configuración de Envío</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Seguridad</Text>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="key" size={24} color="#f59e0b" />
          <Text style={styles.settingText}>Cambiar Contraseña</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="shield" size={24} color="#ef4444" />
          <Text style={styles.settingText}>Configuración de Seguridad</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      
    </View>
  );

  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.backgroundGlassmorphism}>
        {/* Header */}
        <View style={styles.header}>
          
          
        
          
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>

        {/* Bottom Navigation Bar */}
        <View style={styles.bottomNavigationBar}>
          <TouchableOpacity 
            style={[styles.bottomNavItem, activeTab === 'dashboard' && styles.bottomNavItemActive]}
            onPress={() => setActiveTab('dashboard')}
          >
            <View style={[styles.bottomNavIconContainer, activeTab === 'dashboard' && styles.bottomNavIconContainerActive]}>
              <Ionicons name="grid" size={20} color={activeTab === 'dashboard' ? '#00ff88' : '#9ca3af'} />
            </View>
            <Text style={[styles.bottomNavText, activeTab === 'dashboard' && styles.bottomNavTextActive]}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.bottomNavItem, activeTab === 'products' && styles.bottomNavItemActive]}
            onPress={() => setActiveTab('products')}
          >
            <View style={[styles.bottomNavIconContainer, activeTab === 'products' && styles.bottomNavIconContainerActive]}>
              <Ionicons name="bag" size={20} color={activeTab === 'products' ? '#00ff88' : '#9ca3af'} />
            </View>
            <Text style={[styles.bottomNavText, activeTab === 'products' && styles.bottomNavTextActive]}>
              Productos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.bottomNavItem, activeTab === 'users' && styles.bottomNavItemActive]}
            onPress={() => setActiveTab('users')}
          >
            <View style={[styles.bottomNavIconContainer, activeTab === 'users' && styles.bottomNavIconContainerActive]}>
              <Ionicons name="people" size={20} color={activeTab === 'users' ? '#00ff88' : '#9ca3af'} />
            </View>
            <Text style={[styles.bottomNavText, activeTab === 'users' && styles.bottomNavTextActive]}>
              Usuarios
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.bottomNavItem, activeTab === 'settings' && styles.bottomNavItemActive]}
            onPress={() => setActiveTab('settings')}
          >
            <View style={[styles.bottomNavIconContainer, activeTab === 'settings' && styles.bottomNavIconContainerActive]}>
              <Ionicons name="settings" size={20} color={activeTab === 'settings' ? '#00ff88' : '#9ca3af'} />
            </View>
            <Text style={[styles.bottomNavText, activeTab === 'settings' && styles.bottomNavTextActive]}>
              Config
            </Text>
          </TouchableOpacity>
        </View>


        {/* Content */}
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'settings' && renderSettings()}
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGlassmorphism: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 0,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  adminIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
    fontFamily: 'System',
    letterSpacing: 1.2,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 15,
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#9ca3af',
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 136, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  tabNavigation: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  tabButtonActive: {
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9ca3af',
  },
  tabButtonTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginBottom: 80, // Espacio para la barra de navegación inferior
  },
  contentContainer: {
    paddingBottom: 20,
  },
  tabContent: {
    paddingBottom: 20,
  },
  tabTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
  },
  // Estilos del Dashboard mejorado
  dashboardHeader: {
    marginBottom: 24,
  },
  dashboardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  dashboardSubtitle: {
    fontSize: 16,
    color: '#9ca3af',
    lineHeight: 22,
  },
  mainStatsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  mainStatCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  mainStatIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
  },
  mainStatContent: {
    flex: 1,
  },
  mainStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  mainStatLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 4,
  },
  mainStatChange: {
    fontSize: 12,
    color: '#00ff88',
    fontWeight: '600',
  },
  secondaryStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  secondaryStatCard: {
    width: (width - 64) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
  },
  secondaryStatIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  secondaryStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  secondaryStatLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    color: '#00ff88',
    fontWeight: '600',
  },
  ordersContainer: {
    gap: 12,
  },
  orderCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderCustomerInfo: {
    flex: 1,
  },
  orderCustomer: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  orderProduct: {
    fontSize: 14,
    color: '#9ca3af',
  },
  orderAmountContainer: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ff88',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionButtons: {
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00ff88',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00ff88',
  },
  quickActions: {
    marginBottom: 24,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 12,
  },
  actionCardText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  userStats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  userStatCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
  },
  userStatNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 8,
    marginBottom: 4,
  },
  userStatLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  userActions: {
    marginBottom: 24,
  },
  settingsSection: {
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 12,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: 'white',
  },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
  },
  // Estilos para la barra de navegación inferior
  bottomNavigationBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 46, 26, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 16,
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 20,
  },
  bottomNavItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  bottomNavItemActive: {
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderRadius: 12,
    marginHorizontal: 2,
  },
  bottomNavIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  bottomNavIconContainerActive: {
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderColor: 'rgba(0, 255, 136, 0.4)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  bottomNavText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9ca3af',
    textAlign: 'center',
  },
  bottomNavTextActive: {
    color: '#00ff88',
  },
});

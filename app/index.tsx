import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Alert, Modal, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const { width, height } = Dimensions.get('window');

export default function Welcome() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showWelcomeBackModal, setShowWelcomeBackModal] = useState(false);

  const handleGetStarted = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setShowInfoModal(false);
    setShowWelcomeBackModal(false);
  };

  const handleExplore = () => {
    setShowModal(false);
    router.push('/products');
  };

  const handleMoreInfo = () => {
    setShowModal(false);
    setShowInfoModal(true);
  };

  const handleLogin = () => {
    setShowModal(false);
    setShowWelcomeBackModal(true);
  };

  const handleGoToLogin = () => {
    setShowWelcomeBackModal(false);
    router.push('/login');
  };

  const handleRegister = () => {
    setShowModal(false);
    router.push('/register');
  };


  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.backgroundGlassmorphism}>
        <View style={styles.content}>
        {/* Logo/Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconGlassmorphism}>
            <LinearGradient
              colors={['#00ff88', '#10b981']}
              style={styles.iconGradient}
            >
              <Ionicons name="flash" size={72} color="white" />
            </LinearGradient>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Experimenta el Futuro</Text>
        <Text style={styles.subtitle}>de la Vida Inteligente</Text>
        <Text style={styles.description}>Compra los últimos gadgets que redefinen la comodidad y la innovación.</Text>
        
        {/* ALEX-STORE Brand */}
        <View style={styles.brandContainer}>
          <LinearGradient
            colors={['#00ff88', '#00cc6a', '#00ff88']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.brandGradient}
          >
            <Text style={styles.brandText}>ALEX-STORE</Text>
          </LinearGradient>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <FeatureItem 
            icon="phone-portrait" 
            text="Poder y Precisión" 
            colors={['#f97316', '#ea580c']} 
            description="Mantente conectado con estilo usando smartphones diseñados para velocidad, claridad y rendimiento."
          />
          <FeatureItem 
            icon="watch" 
            text="Tu Estilo de Vida. Más Inteligente." 
            colors={['#374151', '#111827']} 
            description="Desde seguimiento de fitness hasta notificaciones instantáneas, wearables que se mueven contigo."
          />
          <FeatureItem 
            icon="car" 
            text="Completa tu Vida Tecnológica" 
            colors={['#374151', '#111827']} 
            description="Potencia tus gadgets con accesorios que combinan función y estilo."
          />
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <View style={styles.buttonGlassmorphism}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>Comenzar Ahora</Text>
              <View style={styles.buttonIcon}>
                <Ionicons name="arrow-forward" size={18} color="#1f2937" />
              </View>
            </View>
          </View>
        </TouchableOpacity>

        </View>
      </View>

      {/* Modal Principal Transparente */}
      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCloseModal}>
          <Pressable style={styles.modalContainer} onPress={(e) => e.stopPropagation()}>
            <LinearGradient
              colors={['rgba(15, 46, 26, 0.95)', 'rgba(30, 75, 46, 0.95)', 'rgba(45, 90, 61, 0.95)']}
              style={styles.modalContent}
            >
              {/* Header del Modal */}
              <View style={styles.modalHeader}>
                <View style={styles.modalTitleContainer}>
                  <LinearGradient
                    colors={['#ffffff', '#f0f0f0', '#ffffff']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.welcomeGradient}
                  >
                    <Text style={styles.welcomeText}>¡Bienvenido a</Text>
                  </LinearGradient>
                  <LinearGradient
                    colors={['#00ff88', '#00cc6a', '#00ff88']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.modalBrandGradient}
                  >
                    <Text style={styles.modalBrandText}>ALEX-STORE</Text>
                  </LinearGradient>
                  <LinearGradient
                    colors={['#ffffff', '#f0f0f0', '#ffffff']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.welcomeGradient}
                  >
                    <Text style={styles.welcomeText}>!</Text>
                  </LinearGradient>
                </View>
                <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
                  <Ionicons name="close" size={22} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Contenido del Modal */}
              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>
                  ¡Descubre la tecnología del futuro! Accede a gadgets exclusivos, ofertas especiales y la mejor experiencia de compra.
                </Text>
                
            
              </View>

              {/* Botones del Modal */}
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.modalButtonSecondary} onPress={handleExplore}>
                  <Text style={styles.modalButtonSecondaryText}>Solo explorar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonPrimary} onPress={handleLogin}>
                  <Text style={styles.modalButtonPrimaryText}>Ya tengo cuenta</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonAccent} onPress={handleRegister}>
                  <Text style={styles.modalButtonAccentText}>Crear cuenta GRATIS</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonInfo} onPress={handleMoreInfo}>
                  <Text style={styles.modalButtonInfoText}>Más información</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Modal de Información Transparente */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCloseModal}>
          <Pressable style={styles.modalContainer} onPress={(e) => e.stopPropagation()}>
            <LinearGradient
              colors={['rgba(15, 46, 26, 0.95)', 'rgba(30, 75, 46, 0.95)', 'rgba(45, 90, 61, 0.95)']}
              style={styles.modalContent}
            >
              {/* Header del Modal de Info */}
              <View style={styles.modalHeader}>
                <View style={styles.modalTitleContainer}>
                  <Text style={styles.modalTitle}> Acerca de </Text>
                  <LinearGradient
                    colors={['#00ff88', '#00cc6a', '#00ff88']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.modalBrandGradient}
                  >
                    <Text style={styles.modalBrandText}>ALEX-STORE</Text>
                  </LinearGradient>
                </View>
                <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
                  <Ionicons name="close" size={22} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Contenido del Modal de Info */}
              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>
                  ALEX-STORE es tu tienda de tecnología premium donde encontrarás:
                </Text>
                
              

                <Text style={styles.modalQuestion}>¿Te interesa conocer más?</Text>
              </View>

              {/* Botones del Modal de Info */}
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.modalButtonPrimary} onPress={() => { setShowInfoModal(false); router.push('/products'); }}>
                  <View style={styles.modalButtonGlassmorphism}>
                    <Ionicons name="eye" size={18} color="#00ff88" />
                    <Text style={styles.modalButtonPrimaryText}>Ver productos</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonAccent} onPress={() => { setShowInfoModal(false); router.push('/register'); }}>
                  <View style={styles.modalButtonGlassmorphism}>
                    <Ionicons name="person-add" size={20} color="#fff" />
                    <Text style={styles.modalButtonAccentText}>Crear cuenta</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonSecondary} onPress={() => { setShowInfoModal(false); router.push('/login'); }}>
                  <View style={styles.modalButtonGlassmorphism}>
                    <Ionicons name="log-in" size={20} color="#00ff88" />
                    <Text style={styles.modalButtonSecondaryText}>Iniciar sesión</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Modal de Bienvenida de Vuelta */}
      <Modal
        visible={showWelcomeBackModal}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCloseModal}>
          <Pressable style={styles.modalContainer} onPress={(e) => e.stopPropagation()}>
            <LinearGradient
              colors={['rgba(15, 46, 26, 0.95)', 'rgba(30, 75, 46, 0.95)', 'rgba(45, 90, 61, 0.95)']}
              style={styles.modalContent}
            >
              {/* Header del Modal de Bienvenida */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}> ¡Gracias por estar aquí de nuevo!</Text>
                <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
                  <Ionicons name="close" size={22} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Contenido del Modal de Bienvenida */}
              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>
                  ¡Qué bueno verte de vuelta! Sabemos que tienes mucho que hacer, así que te hemos preparado todo para que puedas acceder rápidamente a tu cuenta.
                </Text>
                
              

                <Text style={styles.modalQuestion}>¿Listo para continuar?</Text>
              </View>

              {/* Botones del Modal de Bienvenida */}
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.modalButtonPrimary} onPress={handleGoToLogin}>
                  <View style={styles.modalButtonGlassmorphism}>
                    <Ionicons name="log-in" size={20} color="#00ff88" />
                    <Text style={styles.modalButtonPrimaryText}>Iniciar sesión</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalButtonSecondary} onPress={() => { setShowWelcomeBackModal(false); router.push('/products'); }}>
                  <View style={styles.modalButtonGlassmorphism}>
                    <Ionicons name="eye" size={18} color="#00ff88" />
                    <Text style={styles.modalButtonSecondaryText}>Solo explorar</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Pressable>
        </Pressable>
      </Modal>
    </LinearGradient>
  );
}

function FeatureItem({ icon, text, colors, description }: { icon: any; text: string; colors: readonly [string, string, ...string[]]; description: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconGlassmorphism}>
        <LinearGradient
          colors={colors}
          style={styles.featureIcon}
        >
          <Ionicons name={icon} size={28} color="white" />
        </LinearGradient>
      </View>
      <View style={styles.featureContent}>
        <Text style={styles.featureText}>{text}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 16,
    paddingTop: 30,
    // Enhanced background glow effect
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 35,
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 50,
    padding: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 12,
  },
  iconGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    // Enhanced neon glow effect
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.9,
    shadowRadius: 30,
    elevation: 18,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: 'white',
    marginBottom: 2,
    textAlign: 'center',
    fontFamily: 'System',
    letterSpacing: 1.0,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 255, 136, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 16,
  },
  subtitle: {
    fontSize: 36,
    fontWeight: '900',
    color: 'white',
    marginBottom: 6,
    textAlign: 'center',
    fontFamily: 'System',
    letterSpacing: 1.0,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 255, 136, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 16,
  },
  description: {
    fontSize: 15,
    color: '#e8e8e0',
    textAlign: 'center',
    marginBottom: 10,
    paddingHorizontal: 16,
    lineHeight: 22,
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.4,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 255, 136, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  // Estilos para ALEX-STORE con estilo Apple
  brandContainer: {
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  brandGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  brandText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 2,
    textAlign: 'center',
    fontFamily: 'System', // Usa la fuente del sistema (SF Pro en iOS)
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(15, 15, 35, 0.3)',
    padding: 10,
    borderRadius: 14,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
  featureIconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 6,
    marginRight: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 18,
    elevation: 10,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    // Neon glow effect for icons
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 8,
  },
  featureContent: {
    flex: 1,
  },
  featureText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
    fontFamily: 'System',
    letterSpacing: 0.2,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 255, 136, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  featureDescription: {
    fontSize: 12,
    color: '#9ca3af',
    lineHeight: 16,
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.1,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 255, 136, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 0,
    marginBottom: 8,
  },
  buttonGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 16,
    backgroundColor: 'rgba(243, 244, 246, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    minHeight: 52,
    // Enhanced glassmorphism effect for button
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginRight: 8,
    fontFamily: 'System',
    letterSpacing: 0.4,
    // Enhanced Apple-style glow
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  buttonIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(31, 41, 55, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    // Neon glow effect for button icon
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 6,
  },
  // Estilos para Modales Transparentes
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  modalContent: {
    padding: 0,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    flex: 1,
    fontFamily: 'System',
    letterSpacing: 0.6,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    flex: 1,
  },
  modalBrandGradient: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  modalBrandText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 1.5,
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  welcomeGradient: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 1.2,
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    padding: 24,
    paddingTop: 16,
  },
  modalDescription: {
    fontSize: 15,
    color: '#e8e8e0',
    lineHeight: 22,
    marginBottom: 18,
    textAlign: 'center',
    fontFamily: 'System',
    fontWeight: '500',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0, 255, 136, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  benefitsContainer: {
    marginBottom: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  benefitText: {
    fontSize: 13,
    color: '#e8e8e0',
    marginLeft: 12,
    flex: 1,
    fontFamily: 'System',
    fontWeight: '500',
    letterSpacing: 0.2,
    textShadowColor: 'rgba(0, 255, 136, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  modalQuestion: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginTop: 8,
    fontFamily: 'System',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0, 255, 136, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  modalButtons: {
    padding: 24,
    paddingTop: 0,
    gap: 12,
  },
  modalButtonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
    width: '50%',
  },
  modalButtonPrimaryText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 8,
    fontFamily: 'System',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    borderRadius: 0,
  },
  modalButtonAccent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
    width: '50%',
  },
  modalButtonAccentText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 8,
    fontFamily: 'System',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    borderRadius: 0,
    alignSelf: 'center',
  },
  modalButtonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    width: '50%',
  
  },
  modalButtonSecondaryText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 8,
    fontFamily: 'System',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    borderRadius: 0,
    
  },
  modalButtonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
    width: '50%',
  },
  modalButtonInfoText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 8,
    fontFamily: 'System',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    borderRadius: 0,
  },
  modalButtonGlassmorphism: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 4,
    borderWidth: 0,
    borderColor: 'transparent',
    gap: 8,
  },
});


import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    countryCode: '+1', // Código de país por defecto
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Personal Info, 2: Account Info
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  // Mostrar notificación de bienvenida al cargar la pantalla
  useEffect(() => {
    const timer = setTimeout(() => {
      Alert.alert(
        ' ¡Bienvenido a ALEX-STORE!',
        '¡Excelente elección! Al crear tu cuenta obtienes:\n\n 10% de descuento en tu primera compra\n Acceso a ofertas exclusivas\n Notificaciones de nuevos productos\n Programa de puntos y recompensas',
        [
          {
            text: '¡Empezar!',
            style: 'default',
            onPress: () => console.log('Usuario listo para registrarse')
          }
        ],
        { cancelable: false }
      );
    }, 500); // Pequeño delay para que se cargue la pantalla

    return () => clearTimeout(timer);
  }, []);

  // Lista de países con códigos
  const countries = [
    { code: '+1', name: 'Estados Unidos', flag: '🇺🇸' },
    { code: '+1', name: 'Canadá', flag: '🇨🇦' },
    { code: '+52', name: 'México', flag: '🇲🇽' },
    { code: '+34', name: 'España', flag: '🇪🇸' },
    { code: '+54', name: 'Argentina', flag: '🇦🇷' },
    { code: '+56', name: 'Chile', flag: '🇨🇱' },
    { code: '+57', name: 'Colombia', flag: '🇨🇴' },
    { code: '+51', name: 'Perú', flag: '🇵🇪' },
    { code: '+58', name: 'Venezuela', flag: '🇻🇪' },
    { code: '+55', name: 'Brasil', flag: '🇧🇷' },
    { code: '+44', name: 'Reino Unido', flag: '🇬🇧' },
    { code: '+33', name: 'Francia', flag: '🇫🇷' },
    { code: '+49', name: 'Alemania', flag: '🇩🇪' },
    { code: '+39', name: 'Italia', flag: '🇮🇹' },
    { code: '+86', name: 'China', flag: '🇨🇳' },
    { code: '+81', name: 'Japón', flag: '🇯🇵' },
    { code: '+82', name: 'Corea del Sur', flag: '🇰🇷' },
    { code: '+91', name: 'India', flag: '🇮🇳' },
    { code: '+61', name: 'Australia', flag: '🇦🇺' },
    { code: '+7', name: 'Rusia', flag: '🇷🇺' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCountrySelect = (country: { code: string; name: string; flag: string }) => {
    setFormData(prev => ({ ...prev, countryCode: country.code }));
    setShowCountryPicker(false);
  };

  const getSelectedCountry = () => {
    return countries.find(country => country.code === formData.countryCode) || countries[0];
  };

  const handleNextStep = () => {
    if (step === 1 && formData.firstName && formData.lastName && formData.email) {
      setStep(2);
    }
  };

  const handleRegister = () => {
    if (formData.password === formData.confirmPassword && formData.password.length >= 6) {
      // Aquí puedes agregar la lógica de registro
      console.log('Register:', formData);
      
      // Mostrar notificación de éxito
      Alert.alert(
        '🎉 ¡Cuenta Creada Exitosamente!',
        `¡Bienvenido ${formData.firstName}! Tu cuenta ha sido creada correctamente.\n\n✨ Tu descuento del 10% ya está activo\n🚀 ¡Comienza a explorar nuestros productos!`,
        [
          {
            text: '¡Comenzar a Comprar!',
            style: 'default',
            onPress: () => router.push('/(tabs)')
          }
        ],
        { cancelable: false }
      );
    }
  };

  const isStep1Valid = formData.firstName.trim() && formData.lastName.trim() && formData.email.trim();
  const isStep2Valid = formData.password === formData.confirmPassword && formData.password.length >= 6;

  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity 
            style={styles.overlay} 
            activeOpacity={1} 
            onPress={() => setShowCountryPicker(false)}
          >
            <View style={styles.backgroundGlassmorphism}>
              <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.iconGlassmorphism}>
                <LinearGradient
                  colors={['#00ff88', '#10b981']}
                  style={styles.iconGradient}
                >
                  <Ionicons name="person-add" size={60} color="white" />
                </LinearGradient>
              </View>
              <Text style={styles.title}>
                {step === 1 ? 'Crear Cuenta' : 'Configurar Contraseña'}
              </Text>
              <Text style={styles.subtitle}>
                {step === 1 
                  ? 'Completa tu información personal'
                  : 'Crea una contraseña segura para tu cuenta'
                }
              </Text>
            </View>

            {/* Progress Indicator */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressStep, step >= 1 && styles.progressStepActive]}>
                <Text style={[styles.progressStepText, step >= 1 && styles.progressStepTextActive]}>1</Text>
              </View>
              <View style={[styles.progressLine, step >= 2 && styles.progressLineActive]} />
              <View style={[styles.progressStep, step >= 2 && styles.progressStepActive]}>
                <Text style={[styles.progressStepText, step >= 2 && styles.progressStepTextActive]}>2</Text>
              </View>
            </View>

            {/* Form */}
            <View style={styles.form}>
              {step === 1 ? (
                // Paso 1: Información Personal
                <>
                  <View style={styles.inputContainer}>
                    <Ionicons name="person" size={20} color="#9ca3af" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Nombre"
                      placeholderTextColor="#9ca3af"
                      value={formData.firstName}
                      onChangeText={(value) => handleInputChange('firstName', value)}
                      autoCapitalize="words"
                      autoComplete="given-name"
                    />
                  </View>

                  <View style={styles.inputContainer}>
                    <Ionicons name="person" size={20} color="#9ca3af" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Apellido"
                      placeholderTextColor="#9ca3af"
                      value={formData.lastName}
                      onChangeText={(value) => handleInputChange('lastName', value)}
                      autoCapitalize="words"
                      autoComplete="family-name"
                    />
                  </View>

                  <View style={styles.inputContainer}>
                    <Ionicons name="mail" size={20} color="#9ca3af" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Correo electrónico"
                      placeholderTextColor="#9ca3af"
                      value={formData.email}
                      onChangeText={(value) => handleInputChange('email', value)}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoComplete="email"
                    />
                  </View>

                  {/* Phone Input with Country Code */}
                  <View style={styles.phoneContainer}>
                    <Text style={styles.phoneLabel}>Teléfono (opcional)</Text>
                    <View style={styles.phoneInputContainer}>
                      {/* Country Code Selector */}
                      <TouchableOpacity
                        style={styles.countryCodeButton}
                        onPress={() => setShowCountryPicker(!showCountryPicker)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.countryFlag}>{getSelectedCountry().flag}</Text>
                        <Text style={styles.countryCode}>{formData.countryCode}</Text>
                        <Ionicons name="chevron-down" size={16} color="#9ca3af" />
                      </TouchableOpacity>
                      
                      {/* Phone Number Input */}
                      <View style={styles.phoneNumberContainer}>
                        <Ionicons name="call" size={20} color="#9ca3af" style={styles.inputIcon} />
                        <TextInput
                          style={styles.phoneInput}
                          placeholder="Número de teléfono"
                          placeholderTextColor="#9ca3af"
                          value={formData.phone}
                          onChangeText={(value) => handleInputChange('phone', value)}
                          keyboardType="phone-pad"
                          autoComplete="tel"
                        />
                      </View>
                    </View>

                    {/* Country Picker Dropdown */}
                    {showCountryPicker && (
                      <View style={styles.countryPicker}>
                        <ScrollView style={styles.countryList} showsVerticalScrollIndicator={false}>
                          {countries.map((country, index) => (
                            <TouchableOpacity
                              key={index}
                              style={[
                                styles.countryItem,
                                country.code === formData.countryCode && styles.countryItemSelected
                              ]}
                              onPress={() => handleCountrySelect(country)}
                              activeOpacity={0.7}
                            >
                              <Text style={styles.countryItemFlag}>{country.flag}</Text>
                              <Text style={[
                                styles.countryItemName,
                                country.code === formData.countryCode && styles.countryItemNameSelected
                              ]}>
                                {country.name}
                              </Text>
                              <Text style={[
                                styles.countryItemCode,
                                country.code === formData.countryCode && styles.countryItemCodeSelected
                              ]}>
                                {country.code}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </ScrollView>
                      </View>
                    )}
                  </View>

                  <TouchableOpacity
                    style={[styles.primaryButton, !isStep1Valid && styles.primaryButtonDisabled]}
                    onPress={handleNextStep}
                    activeOpacity={0.8}
                    disabled={!isStep1Valid}
                  >
                    <View style={styles.primaryButtonGlassmorphism}>
                      <LinearGradient
                        colors={isStep1Valid ? ['#00ff88', '#10b981'] : ['#6b7280', '#4b5563']}
                        style={styles.primaryGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                      >
                        <Text style={styles.primaryButtonText}>Continuar</Text>
                        <Ionicons name="arrow-forward" size={20} color="white" />
                      </LinearGradient>
                    </View>
                  </TouchableOpacity>
                </>
              ) : (
                // Paso 2: Información de Cuenta
                <>
                  <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed" size={20} color="#9ca3af" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Contraseña"
                      placeholderTextColor="#9ca3af"
                      value={formData.password}
                      onChangeText={(value) => handleInputChange('password', value)}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoComplete="new-password"
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons 
                        name={showPassword ? "eye-off" : "eye"} 
                        size={20} 
                        color="#9ca3af" 
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed" size={20} color="#9ca3af" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Confirmar contraseña"
                      placeholderTextColor="#9ca3af"
                      value={formData.confirmPassword}
                      onChangeText={(value) => handleInputChange('confirmPassword', value)}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                      autoComplete="new-password"
                    />
                    <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <Ionicons 
                        name={showConfirmPassword ? "eye-off" : "eye"} 
                        size={20} 
                        color="#9ca3af" 
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Password Requirements */}
                  <View style={styles.requirementsContainer}>
                    <Text style={styles.requirementsTitle}>Requisitos de contraseña:</Text>
                    <View style={styles.requirementItem}>
                      <Ionicons 
                        name={formData.password.length >= 6 ? "checkmark-circle" : "ellipse-outline"} 
                        size={16} 
                        color={formData.password.length >= 6 ? "#00ff88" : "#9ca3af"} 
                      />
                      <Text style={[
                        styles.requirementText,
                        { color: formData.password.length >= 6 ? "#00ff88" : "#9ca3af" }
                      ]}>
                        Mínimo 6 caracteres
                      </Text>
                    </View>
                    <View style={styles.requirementItem}>
                      <Ionicons 
                        name={formData.password === formData.confirmPassword && formData.password.length > 0 ? "checkmark-circle" : "ellipse-outline"} 
                        size={16} 
                        color={formData.password === formData.confirmPassword && formData.password.length > 0 ? "#00ff88" : "#9ca3af"} 
                      />
                      <Text style={[
                        styles.requirementText,
                        { color: formData.password === formData.confirmPassword && formData.password.length > 0 ? "#00ff88" : "#9ca3af" }
                      ]}>
                        Las contraseñas coinciden
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={[styles.primaryButton, !isStep2Valid && styles.primaryButtonDisabled]}
                    onPress={handleRegister}
                    activeOpacity={0.8}
                    disabled={!isStep2Valid}
                  >
                    <View style={styles.primaryButtonGlassmorphism}>
                      <LinearGradient
                        colors={isStep2Valid ? ['#00ff88', '#10b981'] : ['#6b7280', '#4b5563']}
                        style={styles.primaryGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                      >
                        <Text style={styles.primaryButtonText}>Crear Cuenta</Text>
                        <Ionicons name="checkmark" size={20} color="white" />
                      </LinearGradient>
                    </View>
                  </TouchableOpacity>
                </>
              )}

              {/* Back Button */}
            
            </View>
            </View>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  overlay: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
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
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
    marginBottom: 6,
    textAlign: 'center',
    fontFamily: 'System',
    letterSpacing: 1.0,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    paddingHorizontal: 20,
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 255, 136, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  progressStep: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(156, 163, 175, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: '#00ff88',
  },
  progressStepText: {
    color: '#9ca3af',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressStepTextActive: {
    color: 'white',
  },
  progressLine: {
    width: 60,
    height: 2,
    backgroundColor: 'rgba(156, 163, 175, 0.3)',
    marginHorizontal: 10,
  },
  progressLineActive: {
    backgroundColor: '#00ff88',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 15, 35, 0.8)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 16,
  },
  primaryButton: {
    width: '100%',
    marginBottom: 16,
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  primaryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 12,
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
    gap: 8,
    minHeight: 56,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  primaryButtonGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  requirementsContainer: {
    backgroundColor: 'rgba(15, 15, 35, 0.8)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  requirementsTitle: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  requirementText: {
    fontSize: 14,
    marginLeft: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  backButtonText: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: '600',
  },
  backButtonGlassmorphism: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 8,
  },
  // Phone Input Styles
  phoneContainer: {
    marginBottom: 12,
  },
  phoneLabel: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    marginLeft: 4,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 15, 35, 0.8)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  countryCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 255, 255, 0.1)',
    minWidth: 100,
  },
  countryFlag: {
    fontSize: 18,
    marginRight: 8,
  },
  countryCode: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 4,
  },
  phoneNumberContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  phoneInput: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    marginLeft: 12,
  },
  // Country Picker Styles
  countryPicker: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 15, 35, 0.95)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 4,
    maxHeight: 200,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  countryList: {
    maxHeight: 200,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  countryItemSelected: {
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
  },
  countryItemFlag: {
    fontSize: 18,
    marginRight: 12,
  },
  countryItemName: {
    flex: 1,
    color: '#9ca3af',
    fontSize: 16,
  },
  countryItemNameSelected: {
    color: '#00ff88',
    fontWeight: '600',
  },
  countryItemCode: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '500',
  },
  countryItemCodeSelected: {
    color: '#00ff88',
    fontWeight: '600',
  },
});

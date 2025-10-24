import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  // Validación de email
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validación de formulario
  const validateForm = () => {
    const newErrors = { email: '', password: '' };
    let isValid = true;

    if (!email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
      isValid = false;
    } else if (!validateEmail(email)) {
      newErrors.email = 'Ingresa un correo electrónico válido';
      isValid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'La contraseña es requerida';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Simulación de autenticación
  const authenticateUser = async (email: string, password: string) => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Credenciales de prueba (en una app real, esto vendría de un servidor)
    const validCredentials = [
      { email: 'admin@alex-store.com', password: '123456', isAdmin: true },
      { email: 'administrador@alex-store.com', password: 'admin123', isAdmin: true },
      { email: 'usuario@alex-store.com', password: 'password', isAdmin: false },
      { email: 'demo@alex-store.com', password: 'demo123', isAdmin: false }
    ];

    const user = validCredentials.find(cred => 
      cred.email === email.toLowerCase() && cred.password === password
    );

    return user ? { isValid: true, isAdmin: user.isAdmin } : { isValid: false, isAdmin: false };
  }

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({ email: '', password: '' });

    try {
      const authResult = await authenticateUser(email, password);

      if (authResult.isValid) {
        // Login exitoso - navegación según tipo de usuario
        console.log('Login exitoso, navegando...');
        
        if (authResult.isAdmin) {
          console.log('Usuario administrador, navegando al panel administrativo...');
          router.push('/admin-panel');
        } else {
          console.log('Usuario regular, navegando a Home...');
          router.push('/(tabs)');
        }
      } else {
        // Credenciales incorrectas
        Alert.alert(
          'Error de autenticación',
          'Correo electrónico o contraseña incorrectos',
          [{ text: 'Intentar de nuevo' }]
        );
      }
    } catch (error) {
      // Error de red o servidor
      Alert.alert(
        'Error de conexión',
        'No se pudo conectar con el servidor. Intenta de nuevo.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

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
        <View style={styles.backgroundGlassmorphism}>
          <View style={styles.content}>
          {/* Back Button */}
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <View style={styles.backButtonGlassmorphism}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </View>
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconGlassmorphism}>
              <LinearGradient
                colors={['#00ff88', '#10b981']}
                style={styles.iconGradient}
              >
                <Ionicons name="person" size={60} color="white" />
              </LinearGradient>
            </View>
            <Text style={styles.title}>Iniciar Sesión</Text>
            <Text style={styles.subtitle}>Ingresa tus credenciales</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputIconGlassmorphism}>
                <Ionicons name="mail" size={20} color="#e8e8e0" />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Correo electrónico"
                placeholderTextColor="#e8e8e0"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isLoading}
              />
            </View>
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputIconGlassmorphism}>
                <Ionicons name="lock-closed" size={20} color="#e8e8e0" />
              </View>
              <TextInput
                style={styles.input}
                      placeholder="Contraseña"
                      placeholderTextColor="#e8e8e0"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors(prev => ({ ...prev, password: '' }));
                  }
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
                editable={!isLoading}
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                <View style={styles.inputIconGlassmorphism}>
                  <Ionicons 
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#e8e8e0"
                  />
                </View>
              </TouchableOpacity>
            </View>
            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

            {/* Forgot Password */}
            <TouchableOpacity 
              style={styles.forgotPassword}
              onPress={() => router.push('/forgot-password')}
              activeOpacity={0.8}
            >
              <View style={styles.forgotPasswordGlassmorphism}>
                <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
              </View>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isLoading ? ['#6b7280', '#4b5563'] : ['#00ff88', '#10b981']}
                style={styles.loginGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <>
                    <Text style={styles.loginButtonText}>Ingresar</Text>
                    <Ionicons name="arrow-forward" size={20} color="white" />
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>o continúa con</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Login */}
            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialButton}>
                <View style={styles.socialIconGlassmorphism}>
                  <LinearGradient
                    colors={['#3b82f6', '#2563eb']}
                    style={styles.socialGradient}
                  >
                    <Ionicons name="logo-google" size={24} color="white" />
                  </LinearGradient>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <View style={styles.socialIconGlassmorphism}>
                  <LinearGradient
                    colors={['#8b5cf6', '#7c3aed']}
                    style={styles.socialGradient}
                  >
                    <Ionicons name="logo-facebook" size={24} color="white" />
                  </LinearGradient>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <View style={styles.socialIconGlassmorphism}>
                  <LinearGradient
                    colors={['#10b981', '#059669']}
                    style={styles.socialGradient}
                  >
                    <Ionicons name="logo-apple" size={24} color="white" />
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            </View>

                     {/* Register Link */}
                     <View style={styles.registerContainer}>
                       <Text style={styles.registerText}>¿No tienes cuenta? </Text>
                       <TouchableOpacity onPress={() => router.push('/register')}>
                         <Text style={styles.registerLink}>Regístrate</Text>
                       </TouchableOpacity>
                     </View>

                     {/* Admin Credentials Info - COMENTADO */}
                     {/* <View style={styles.adminInfoContainer}>
                       <Text style={styles.adminInfoTitle}>🔐 Acceso Administrativo</Text>
                       <Text style={styles.adminInfoText}>
                         Para acceder al panel administrativo:
                       </Text>
                       <Text style={styles.adminCredentials}>
                         admin@crea.app / 123456
                       </Text>
                       <Text style={styles.adminCredentials}>
                         administrador@crea.app / admin123
                       </Text>
                     </View> */}
                   </View>
                 </View>
               </View>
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
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 5,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  iconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 60,
    padding: 8,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 8,
  },
  iconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#f8f8f0',
    marginBottom: 8,
    fontFamily: 'System',
    letterSpacing: 1.2,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 15,
  },
  subtitle: {
    fontSize: 18,
    color: '#e8e8e0',
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 136, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputIconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 8,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#f8f8f0',
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  forgotPasswordText: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 255, 136, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  loginButton: {
    width: '100%',
    marginBottom: 24,
  },
  loginGradient: {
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
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
    marginBottom: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(156, 163, 175, 0.3)',
  },
  dividerText: {
    color: '#9ca3af',
    paddingHorizontal: 16,
    fontSize: 14,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  socialButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
  },
  socialGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconGlassmorphism: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 34,
    padding: 4,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  registerLink: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Botón de regreso
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backButtonGlassmorphism: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Estilos para información de credenciales administrativas
  adminInfoContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  adminInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 8,
    textAlign: 'center',
  },
  adminInfoText: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 12,
    textAlign: 'center',
  },
  adminCredentials: {
    fontSize: 12,
    color: '#e8e8e0',
    fontFamily: 'monospace',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
    textAlign: 'center',
  },
});


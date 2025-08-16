import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Dimensions,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

function LoginScreen() {
  const navigation = useNavigation();
  const [userType, setUserType] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [shakeAnimation] = useState(new Animated.Value(0));
  const [isLoading, setIsLoading] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    if (!email.trim()) {
      triggerShake();
      Alert.alert('Validation Error', 'Please enter your email');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      triggerShake();
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }
    
    if (!password) {
      triggerShake();
      Alert.alert('Validation Error', 'Please enter your password');
      return;
    }

    simulateLogin();
  };

  const simulateLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('Dashboard', { 
        email, 
        userType,
        userName: email.split('@')[0]
      });
    }, 1500);
  };

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true
      })
    ]).start();
  };

  const toggleSecureEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      <View style={styles.backgroundContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [
                  { translateX: shakeAnimation },
                  { translateY: slideAnim }
                ]
              }
            ]}>
              {/* Header Section with Icon */}
              <View style={styles.header}>
                <View style={styles.logoContainer}>
                  <MaterialIcons 
                    name="school" 
                    size={60} 
                    color="#fff" 
                  />
                </View>
                <Text style={styles.title}>School Portal</Text>
                <Text style={styles.subtitle}>Welcome back! Please sign in</Text>
              </View>

              {/* User Type Selector */}
              <View style={styles.userTypeContainer}>
                <TouchableOpacity
                  style={[
                    styles.userTypeButton,
                    userType === 'student' && styles.studentSelected,
                  ]}
                  onPress={() => setUserType('student')}
                  activeOpacity={0.8}
                >
                  <MaterialIcons 
                    name="person" 
                    size={20} 
                    color={userType === 'student' ? '#fff' : '#667eea'} 
                  />
                  <Text
                    style={[
                      styles.userTypeText,
                      userType === 'student' && styles.userTypeTextSelected,
                    ]}
                  >
                    Student
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.userTypeButton,
                    userType === 'teacher' && styles.teacherSelected,
                  ]}
                  onPress={() => setUserType('teacher')}
                  activeOpacity={0.8}
                >
                  <MaterialIcons 
                    name="person-outline" 
                    size={20} 
                    color={userType === 'teacher' ? '#fff' : '#667eea'} 
                  />
                  <Text
                    style={[
                      styles.userTypeText,
                      userType === 'teacher' && styles.userTypeTextSelected,
                    ]}
                  >
                    Teacher
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Login Form */}
              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Email Address</Text>
                  <View style={styles.inputContainer}>
                    <MaterialIcons 
                      name="email" 
                      size={20} 
                      color="#667eea" 
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder={`${userType === 'student' ? 'student' : 'teacher'}@school.edu`}
                      placeholderTextColor="#999"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      value={email}
                      onChangeText={setEmail}
                      editable={!isLoading}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputContainer}>
                    <MaterialIcons 
                      name="lock" 
                      size={20} 
                      color="#667eea" 
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Enter your password"
                      placeholderTextColor="#999"
                      secureTextEntry={secureTextEntry}
                      value={password}
                      onChangeText={setPassword}
                      editable={!isLoading}
                    />
                    <TouchableOpacity 
                      onPress={toggleSecureEntry} 
                      style={styles.eyeButton}
                      disabled={isLoading}
                    >
                      <MaterialIcons 
                        name={secureTextEntry ? 'visibility-off' : 'visibility'} 
                        size={20} 
                        color="#667eea" 
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity 
                  style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
                  onPress={handleLogin}
                  activeOpacity={0.8}
                  disabled={isLoading}
                >
                  <View style={[styles.loginButtonContainer, isLoading && styles.loginButtonContainerDisabled]}>
                    {isLoading ? (
                      <View style={styles.loadingContainer}>
                        <MaterialIcons 
                          name="refresh" 
                          size={20} 
                          color="#fff" 
                          style={[styles.loadingIcon, styles.rotatingIcon]}
                        />
                        <Text style={styles.loginButtonText}>Signing In...</Text>
                      </View>
                    ) : (
                      <View style={styles.loginContent}>
                        <MaterialIcons 
                          name="login" 
                          size={20} 
                          color="#fff" 
                          style={styles.loginIcon}
                        />
                        <Text style={styles.loginButtonText}>Sign In</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>

                {/* Biometric Login Option */}
                <TouchableOpacity style={styles.biometricButton}>
                  <MaterialIcons 
                    name="fingerprint" 
                    size={24} 
                    color="#667eea" 
                  />
                  <Text style={styles.biometricText}>Use Fingerprint</Text>
                </TouchableOpacity>
              </View>

              {/* Footer Links */}
              <View style={styles.footer}>
                <TouchableOpacity 
                  style={styles.forgotPasswordButton}
                  onPress={() => navigation.navigate('ForgotPassword')}
                  disabled={isLoading}
                >
                  <MaterialIcons 
                    name="help-outline" 
                    size={16} 
                    color="#fff" 
                    style={styles.footerIcon}
                  />
                  <Text style={styles.footerLink}>Forgot Password?</Text>
                </TouchableOpacity>
                
                <View style={styles.signupContainer}>
                  <Text style={styles.footerText}>Don't have an account?</Text>
                  <TouchableOpacity 
                    style={styles.signupButton}
                    onPress={() => navigation.navigate('Register')}
                    disabled={isLoading}
                  >
                    <Text style={[styles.footerLink, styles.signupLink]}>Sign Up</Text>
                    <MaterialIcons 
                      name="arrow-forward" 
                      size={16} 
                      color="#fff" 
                      style={styles.signupIcon}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundContainer: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    minHeight: height,
  },
  content: {
    maxWidth: 500,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
    textAlign: 'center',
  },
  userTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  studentSelected: {
    backgroundColor: '#667eea',
  },
  teacherSelected: {
    backgroundColor: '#764ba2',
  },
  userTypeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
    marginLeft: 8,
  },
  userTypeTextSelected: {
    color: '#fff',
  },
  form: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e1e8ed',
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    minHeight: 50,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
  },
  eyeButton: {
    padding: 8,
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
    elevation: 5,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  loginButtonContainer: {
    backgroundColor: '#667eea',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  loginButtonContainerDisabled: {
    backgroundColor: '#bdc3c7',
  },
  loginButtonDisabled: {
    elevation: 0,
    shadowOpacity: 0,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingIcon: {
    marginRight: 8,
  },
  rotatingIcon: {
    // Note: Add rotation animation if needed using Animated.createAnimatedComponent
  },
  loginContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginIcon: {
    marginRight: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    paddingVertical: 12,
  },
  biometricText: {
    color: '#667eea',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
  },
  forgotPasswordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  footerIcon: {
    marginRight: 6,
  },
  footerLink: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  signupContainer: {
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  signupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  signupLink: {
    fontWeight: '700',
  },
  signupIcon: {
    marginLeft: 4,
  },
});

export default LoginScreen;
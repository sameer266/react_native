import React, { useEffect, useState } from 'react';
import { 
  View, 
  ActivityIndicator, 
  StyleSheet, 
  Text, 
  Animated, 
  StatusBar,
  Dimensions,
  Platform 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

export default function LoadingScreen({ navigation }) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [rotateAnim] = useState(new Animated.Value(0));
  const [progressAnim] = useState(new Animated.Value(0));
  const [loadingText, setLoadingText] = useState('Initializing...');

  useEffect(() => {
    // Start entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous rotation animation
    const rotationAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );
    rotationAnimation.start();

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2800,
      useNativeDriver: false,
    }).start();

    // Loading text updates
    const textUpdates = [
      { time: 500, text: 'Loading resources...' },
      { time: 1200, text: 'Setting up environment...' },
      { time: 2000, text: 'Almost ready...' },
      { time: 2600, text: 'Welcome to School Portal!' },
    ];

    const timers = textUpdates.map(({ time, text }) =>
      setTimeout(() => setLoadingText(text), time)
    );

    // Navigate to login after loading
    const navigationTimer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        navigation.replace('Login');
      });
    }, 3000);

    return () => {
      // Cleanup timers
      timers.forEach(timer => clearTimeout(timer));
      clearTimeout(navigationTimer);
      rotationAnimation.stop();
    };
  }, [navigation]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3498db" />
      
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}
      >
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Animated.View 
            style={[
              styles.logoWrapper,
              {
                transform: [{ rotate: rotateInterpolate }]
              }
            ]}
          >
            <View style={styles.logoBackground}>
              <Icon name="school" size={isTablet ? 80 : 60} color="#fff" />
            </View>
          </Animated.View>
          
          <Text style={styles.appName}>School Portal</Text>
          <Text style={styles.appTagline}>Learn • Connect • Achieve</Text>
        </View>

        {/* Loading Section */}
        <View style={styles.loadingContainer}>
          <View style={styles.spinnerContainer}>
            <ActivityIndicator size={isTablet ? "large" : "large"} color="#fff" />
            <View style={styles.spinnerOverlay}>
              <Icon name="book-open-outline" size={isTablet ? 32 : 24} color="#3498db" />
            </View>
          </View>
          
          <Text style={styles.loadingText}>{loadingText}</Text>
          
          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <Animated.View 
                style={[
                  styles.progressFill,
                  {
                    width: progressWidth
                  }
                ]} 
              />
            </View>
            <View style={styles.progressDots}>
              {[0, 1, 2].map((index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.progressDot,
                    {
                      opacity: progressAnim.interpolate({
                        inputRange: [index * 0.33, (index + 1) * 0.33],
                        outputRange: [0.3, 1],
                        extrapolate: 'clamp',
                      })
                    }
                  ]}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Features Preview */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Icon name="book-account" size={20} color="#ecf0f1" />
            <Text style={styles.featureText}>Classes</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="assignment" size={20} color="#ecf0f1" />
            <Text style={styles.featureText}>Assignments</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="grade" size={20} color="#ecf0f1" />
            <Text style={styles.featureText}>Grades</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="message-text" size={20} color="#ecf0f1" />
            <Text style={styles.featureText}>Messages</Text>
          </View>
        </View>
      </Animated.View>

      {/* Background Elements */}
      <View style={styles.backgroundElements}>
        <View style={[styles.backgroundCircle, styles.circle1]} />
        <View style={[styles.backgroundCircle, styles.circle2]} />
        <View style={[styles.backgroundCircle, styles.circle3]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    zIndex: 2,
    paddingHorizontal: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: isTablet ? 60 : 50,
  },
  logoWrapper: {
    marginBottom: 20,
  },
  logoBackground: {
    width: isTablet ? 140 : 120,
    height: isTablet ? 140 : 120,
    borderRadius: isTablet ? 70 : 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  appName: {
    fontSize: isTablet ? 36 : 32,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Avenir Next' : 'Roboto',
    letterSpacing: 1,
  },
  appTagline: {
    fontSize: isTablet ? 18 : 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    alignItems: 'center',
    marginBottom: isTablet ? 50 : 40,
  },
  spinnerContainer: {
    position: 'relative',
    marginBottom: 25,
  },
  spinnerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: isTablet ? 18 : 16,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 30,
  },
  progressContainer: {
    width: isTablet ? 280 : 240,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 3,
  },
  progressDots: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: isTablet ? 400 : 320,
  },
  featureItem: {
    alignItems: 'center',
    opacity: 0.8,
  },
  featureText: {
    fontSize: isTablet ? 14 : 12,
    color: '#ecf0f1',
    marginTop: 8,
    fontWeight: '500',
  },
  backgroundElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  backgroundCircle: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 1000,
  },
  circle1: {
    width: 200,
    height: 200,
    top: -100,
    right: -100,
  },
  circle2: {
    width: 150,
    height: 150,
    bottom: -75,
    left: -75,
  },
  circle3: {
    width: 100,
    height: 100,
    top: height * 0.3,
    left: -50,
  },
});
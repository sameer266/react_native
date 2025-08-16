import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  Alert,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
  Platform,
  Animated,
  BackHandler
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;
const SIDEBAR_WIDTH = isTablet ? 300 : 280;

function DashboardScreen({ route, navigation }) {
  const { email, userType, userName } = route.params;
  const isTeacher = userType === 'teacher';
  
  // State management
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [activeScreen, setActiveScreen] = useState('Dashboard');
  
  // Animation refs
  const sidebarAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Initialize fade animation on mount
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // Handle Android back button
  useEffect(() => {
    const backAction = () => {
      if (sidebarVisible) {
        closeSidebar();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [sidebarVisible]);

  // Sidebar animation functions
  const openSidebar = () => {
    setSidebarVisible(true);
    Animated.parallel([
      Animated.timing(sidebarAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(sidebarAnim, {
        toValue: -SIDEBAR_WIDTH,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setSidebarVisible(false);
    });
  };

  const toggleSidebar = () => {
    if (sidebarVisible) {
      closeSidebar();
    } else {
      openSidebar();
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout', 
      'Are you sure you want to logout?',
      [
        { 
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Logout',
          onPress: () => {
            closeSidebar();
            navigation.replace('Login');
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  const navigateToScreen = (screenName, routeName) => {
    setActiveScreen(screenName);
    closeSidebar();
    
    // Add delay to ensure smooth animation
    setTimeout(() => {
      if (routeName && routeName !== 'Dashboard') {
        navigation.navigate(routeName, { email, userType, userName });
      }
    }, 300);
  };

  // Sidebar configuration
  const sidebarItems = isTeacher ? [
    { icon: 'view-dashboard', name: 'Dashboard', route: 'Dashboard', color: '#667eea' },
    { icon: 'book-account', name: 'My Classes', route: 'Classes', color: '#3498db' },
    { icon: 'calendar-check', name: 'Attendance', route: 'Attendance', color: '#2ecc71' },
    { icon: 'note-plus', name: 'Assignments', route: 'CreateAssignment', color: '#e74c3c' },
    { icon: 'clipboard-check', name: 'Grade Book', route: 'GradeSubmissions', color: '#f39c12' },
    { icon: 'account-group', name: 'Students', route: 'Students', color: '#1abc9c' },
    { icon: 'message-text', name: 'Messages', route: 'Messages', color: '#9b59b6' },
    { icon: 'chart-line', name: 'Reports', route: 'Reports', color: '#34495e' },
  ] : [
    { icon: 'view-dashboard', name: 'Dashboard', route: 'Dashboard', color: '#667eea' },
    { icon: 'book-open', name: 'My Courses', route: 'Courses', color: '#3498db' },
    { icon: 'calendar-check', name: 'Schedule', route: 'Schedule', color: '#2ecc71' },
    { icon: 'assignment', name: 'Assignments', route: 'Assignments', color: '#e74c3c' },
    { icon: 'grade', name: 'Grades', route: 'Grades', color: '#f39c12' },
    { icon: 'library-books', name: 'Library', route: 'Library', color: '#1abc9c' },
    { icon: 'message-text', name: 'Messages', route: 'Messages', color: '#9b59b6' },
    { icon: 'account-circle', name: 'Profile', route: 'Profile', color: '#34495e' },
  ];

  // Dashboard data
  const stats = isTeacher ? [
    { icon: 'book-account', value: '8', label: 'Classes', color: '#3498db' },
    { icon: 'account-group', value: '156', label: 'Students', color: '#2ecc71' },
    { icon: 'note-plus', value: '12', label: 'Assignments', color: '#e74c3c' },
    { icon: 'chart-line', value: '94%', label: 'Attendance', color: '#f39c12' },
  ] : [
    { icon: 'book-open', value: '5', label: 'Courses', color: '#3498db' },
    { icon: 'assignment', value: '3', label: 'Pending', color: '#e74c3c' },
    { icon: 'grade', value: '4.8', label: 'GPA', color: '#f39c12' },
    { icon: 'calendar-check', value: '95%', label: 'Attendance', color: '#2ecc71' },
  ];

  const recentActivities = isTeacher ? [
    { icon: 'file-document', title: 'Assignment created: Math Quiz', time: '2 hours ago', color: '#3498db' },
    { icon: 'account-group', title: 'New student enrolled in Class 10A', time: '4 hours ago', color: '#2ecc71' },
    { icon: 'message', title: 'Message from parent - John Doe', time: '6 hours ago', color: '#9b59b6' },
    { icon: 'clipboard-check', title: 'Graded 15 assignments', time: '1 day ago', color: '#f39c12' },
  ] : [
    { icon: 'assignment', title: 'Assignment submitted: Math Quiz', time: '2 hours ago', color: '#3498db' },
    { icon: 'message', title: 'New message from teacher', time: '5 hours ago', color: '#9b59b6' },
    { icon: 'grade', title: 'Grade received: Science Project - A+', time: '1 day ago', color: '#f39c12' },
    { icon: 'calendar', title: 'Upcoming: History Exam tomorrow', time: '2 days ago', color: '#e74c3c' },
  ];

  const upcomingEvents = [
    { 
      day: '15', 
      month: 'NOV', 
      title: isTeacher ? 'Faculty Meeting' : 'Math Exam',
      time: '10:00 AM',
      color: '#e74c3c'
    },
    { 
      day: '18', 
      month: 'NOV', 
      title: isTeacher ? 'Parent Conference' : 'Science Project Due',
      time: '2:00 PM',
      color: '#3498db'
    },
    { 
      day: '22', 
      month: 'NOV', 
      title: isTeacher ? 'Grade Submission' : 'History Presentation',
      time: '11:00 AM',
      color: '#2ecc71'
    },
  ];

  // Render sidebar item with proper highlighting
  const renderSidebarItem = (item, index) => {
    const isActive = activeScreen === item.name;
    
    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.sidebarItem,
          isActive && styles.sidebarItemActive
        ]}
        onPress={() => navigateToScreen(item.name, item.route)}
        activeOpacity={0.7}
      >
        <View style={[
          styles.sidebarIconContainer,
          { backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)' }
        ]}>
          <Icon 
            name={item.icon} 
            size={22} 
            color={isActive ? '#ffffff' : 'rgba(255,255,255,0.8)'} 
          />
        </View>
        <Text style={[
          styles.sidebarItemText,
          { color: isActive ? '#ffffff' : 'rgba(255,255,255,0.8)' }
        ]}>
          {item.name}
        </Text>
        {isActive && <View style={styles.activeIndicator} />}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={toggleSidebar}
          activeOpacity={0.7}
        >
          <Icon name="menu" size={24} color="#2c3e50" />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{activeScreen}</Text>
          <Text style={styles.headerSubtitle}>Welcome back, {userName}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => navigation.navigate('Notifications')}
          activeOpacity={0.7}
        >
          <Icon name="bell-outline" size={22} color="#2c3e50" />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <Animated.View style={[styles.mainContent, { opacity: fadeAnim }]}>
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          scrollEnabled={!sidebarVisible}
        >
          {/* User Info Card */}
          <View style={styles.userCard}>
            <View style={styles.userCardContent}>
              <View style={styles.avatarContainer}>
                <Image
                  source={{ uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=667eea&color=fff&size=128` }}
                  style={styles.avatar}
                />
                <View style={styles.onlineIndicator} />
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{userName}</Text>
                <View style={styles.userTypeContainer}>
                  <Icon 
                    name={isTeacher ? 'teach' : 'account-school'} 
                    size={16} 
                    color={isTeacher ? '#e74c3c' : '#3498db'} 
                  />
                  <Text style={[styles.userType, { color: isTeacher ? '#e74c3c' : '#3498db' }]}>
                    {isTeacher ? 'Teacher' : 'Student'}
                  </Text>
                </View>
                <Text style={styles.userEmail}>{email}</Text>
              </View>
            </View>
          </View>

          {/* Stats Grid */}
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <TouchableOpacity key={index} style={styles.statCard} activeOpacity={0.8}>
                <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                  <Icon name={stat.icon} size={24} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quick Actions */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsContainer}>
              <TouchableOpacity 
                style={[styles.quickActionCard, { backgroundColor: '#3498db' }]}
                onPress={() => navigation.navigate(isTeacher ? 'CreateAssignment' : 'Assignments')}
                activeOpacity={0.8}
              >
                <Icon name={isTeacher ? 'note-plus' : 'assignment'} size={28} color="#fff" />
                <Text style={styles.quickActionText}>
                  {isTeacher ? 'Create Assignment' : 'View Assignments'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.quickActionCard, { backgroundColor: '#2ecc71' }]}
                onPress={() => navigation.navigate('Messages')}
                activeOpacity={0.8}
              >
                <Icon name="message-text" size={28} color="#fff" />
                <Text style={styles.quickActionText}>Messages</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Upcoming Events */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <View style={styles.eventsContainer}>
              {upcomingEvents.map((event, index) => (
                <TouchableOpacity key={index} style={styles.eventCard} activeOpacity={0.8}>
                  <View style={[styles.eventDate, { backgroundColor: event.color }]}>
                    <Text style={styles.eventDay}>{event.day}</Text>
                    <Text style={styles.eventMonth}>{event.month}</Text>
                  </View>
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventTime}>{event.time}</Text>
                  </View>
                  <Icon name="chevron-right" size={20} color="#bdc3c7" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <View style={styles.activityContainer}>
              {recentActivities.map((activity, index) => (
                <TouchableOpacity key={index} style={styles.activityItem} activeOpacity={0.8}>
                  <View style={[styles.activityIcon, { backgroundColor: `${activity.color}15` }]}>
                    <Icon name={activity.icon} size={20} color={activity.color} />
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </Animated.View>

      {/* Sidebar Overlay */}
      {sidebarVisible && (
        <Animated.View 
          style={[
            styles.overlay,
            { opacity: overlayAnim }
          ]}
        >
          <TouchableOpacity 
            style={styles.overlayTouchable}
            onPress={closeSidebar}
            activeOpacity={1}
          />
        </Animated.View>
      )}

      {/* Sidebar */}
      <Animated.View 
        style={[
          styles.sidebar,
          { 
            transform: [{ translateX: sidebarAnim }],
            width: SIDEBAR_WIDTH 
          }
        ]}
      >
        <View style={styles.sidebarHeader}>
          <View style={styles.sidebarUserInfo}>
            <Image
              source={{ uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=ffffff&color=667eea&size=128` }}
              style={styles.sidebarAvatar}
            />
            <View style={styles.sidebarUserDetails}>
              <Text style={styles.sidebarUserName}>{userName}</Text>
              <Text style={styles.sidebarUserType}>{isTeacher ? 'Teacher' : 'Student'}</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.closeSidebarButton}
            onPress={closeSidebar}
            activeOpacity={0.7}
          >
            <Icon name="close" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          style={styles.sidebarContent} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sidebarScrollContent}
        >
          <View style={styles.sidebarItemsContainer}>
            {sidebarItems.map((item, index) => renderSidebarItem(item, index))}
          </View>
          
          <View style={styles.sidebarDivider} />
          
          <TouchableOpacity 
            style={styles.logoutItem}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <View style={styles.logoutIconContainer}>
              <Icon name="logout" size={22} color="#e74c3c" />
            </View>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 1,
  },
  menuButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  headerCenter: {
    flex: 1,
    marginLeft: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#7f8c8d',
    marginTop: 2,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  mainContent: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  userCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  userCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#667eea',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2ecc71',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 6,
  },
  userTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  userType: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  userEmail: {
    fontSize: 13,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 15,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  statIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2c3e50',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 13,
    color: '#7f8c8d',
    fontWeight: '600',
    textAlign: 'center',
  },
  sectionContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
    fontSize: 15,
  },
  eventsContainer: {
    gap: 15,
  },
  eventCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  eventDate: {
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginRight: 18,
    minWidth: 60,
  },
  eventDay: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  eventMonth: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 13,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  activityContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 13,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 998,
  },
  overlayTouchable: {
    flex: 1,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    backgroundColor: '#667eea',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
    zIndex: 999,
  },
  sidebarHeader: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sidebarUserInfo: {
    flex: 1,
    marginRight: 15,
  },
  sidebarAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  sidebarUserDetails: {
    marginTop: 5,
  },
  sidebarUserName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  sidebarUserType: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  closeSidebarButton: {
    padding: 10,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sidebarContent: {
    flex: 1,
  },
  sidebarScrollContent: {
    paddingVertical: 10,
  },
  sidebarItemsContainer: {
    paddingHorizontal: 10,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginVertical: 2,
    borderRadius: 12,
    position: 'relative',
  },
  sidebarItemActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sidebarIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  sidebarItemText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  activeIndicator: {
    position: 'absolute',
    right: 0,
    top: '50%',
    width: 4,
    height: 24,
    borderRadius: 2,
    backgroundColor: '#ffffff',
    marginTop: -12,
  },
  sidebarDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 10,
    },
    logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    },
    logoutIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: 'rgba(231,76,60,0.2)',
    }
});

export default DashboardScreen;
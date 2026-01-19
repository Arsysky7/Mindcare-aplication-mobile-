import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/authStore';
import { useMoodStore } from '../store/moodStore';
import { useAppointmentStore } from '../store/appointmentStore';

// Auth Screens
import SplashScreen from '../screens/Auth/SplashScreen';
import OnboardingScreen from '../screens/Auth/OnboardingScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

// Main Screens
import HomeScreen from '../screens/Home/HomeScreen';
import JournalListScreen from '../screens/Journal/JournalListScreen';
import AddJournalScreen from '../screens/Journal/AddJournalScreen';
import CounselorListScreen from '../screens/Counselor/CounselorListScreen';
import CounselorDetailScreen from '../screens/Counselor/CounselorDetailScreen';
import BookingScreen from '../screens/Counselor/BookingScreen';
import AppointmentsScreen from '../screens/Appointments/AppointmentsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import ForumScreen from '../screens/Forum/ForumScreen';

// Emergency Screens
import CrisisAssessmentScreen from '../screens/Emergency/CrisisAssessmentScreen';
import EmergencySupportScreen from '../screens/Emergency/EmergencySupportScreen';
import BreathingExerciseScreen from '../screens/Emergency/BreathingExerciseScreen';

import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: COLORS.borderLight,
          backgroundColor: COLORS.white,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Journal"
        component={JournalListScreen}
        options={{
          tabBarLabel: 'Journal',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>📔</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Counselor"
        component={CounselorListScreen}
        options={{
          tabBarLabel: 'Counselor',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>👤</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Forum"
        component={ForumScreen}
        options={{
          tabBarLabel: 'Forum',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>💬</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Main App Navigator
export default function AppNavigator() {
  const { isAuthenticated, hasCompletedOnboarding, isLoading, loadUser } = useAuthStore();
  const { loadJournals } = useMoodStore();
  const { loadAppointments } = useAppointmentStore();

  useEffect(() => {
    loadUser();
    loadJournals();
    loadAppointments();
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {!hasCompletedOnboarding ? (
          // Onboarding Flow
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : !isAuthenticated ? (
          // Auth Flow
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          // Main App Flow
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="AddJournal" component={AddJournalScreen} />
            <Stack.Screen name="CounselorDetail" component={CounselorDetailScreen} />
            <Stack.Screen name="Booking" component={BookingScreen} />
            <Stack.Screen name="Appointments" component={AppointmentsScreen} />

            {/* Emergency Screens */}
            <Stack.Screen
              name="CrisisAssessment"
              component={CrisisAssessmentScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="EmergencySupport"
              component={EmergencySupportScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="BreathingExercise"
              component={BreathingExerciseScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

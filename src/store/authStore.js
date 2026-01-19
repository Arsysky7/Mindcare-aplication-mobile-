import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Authentication Store
 * Manages user authentication state
 */
export const useAuthStore = create((set, get) => ({
  // State
  user: null,
  isAuthenticated: false,
  isLoading: true,
  hasCompletedOnboarding: false,

  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: async (email, password) => {
    try {
      // TODO: Replace with actual API call
      // Simulated login
      const user = {
        id: '1',
        name: 'John Doe',
        email,
        phone: '+62 812 3456 7890',
        avatar: null,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  },

  register: async (userData) => {
    try {
      // TODO: Replace with actual API call
      // Simulated registration
      const user = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        avatar: null,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
      return { success: true, user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem('user');
      set({ user: null, isAuthenticated: false });
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  },

  loadUser: async () => {
    try {
      set({ isLoading: true });
      const userStr = await AsyncStorage.getItem('user');
      const onboardingCompleted = await AsyncStorage.getItem('onboardingCompleted');

      if (userStr) {
        const user = JSON.parse(userStr);
        set({
          user,
          isAuthenticated: true,
          hasCompletedOnboarding: onboardingCompleted === 'true',
          isLoading: false
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Load user error:', error);
      set({ isLoading: false });
    }
  },

  completeOnboarding: async () => {
    try {
      await AsyncStorage.setItem('onboardingCompleted', 'true');
      set({ hasCompletedOnboarding: true });
    } catch (error) {
      console.error('Complete onboarding error:', error);
    }
  },

  updateProfile: async (updates) => {
    try {
      const currentUser = get().user;
      if (!currentUser) return { success: false, error: 'No user logged in' };

      const updatedUser = { ...currentUser, ...updates };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      set({ user: updatedUser });
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error: error.message };
    }
  },
}));

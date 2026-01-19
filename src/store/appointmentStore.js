import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAMPLE_APPOINTMENTS } from '../constants/data';

/**
 * Appointment Store
 * Manages counselor appointments and consultations
 */
export const useAppointmentStore = create((set, get) => ({
  // State
  appointments: [],
  isLoading: false,

  // Actions
  loadAppointments: async () => {
    try {
      set({ isLoading: true });
      const appointmentsStr = await AsyncStorage.getItem('appointments');

      if (appointmentsStr) {
        const appointments = JSON.parse(appointmentsStr);
        set({ appointments, isLoading: false });
      } else {
        // Load sample data on first launch
        await AsyncStorage.setItem('appointments', JSON.stringify(SAMPLE_APPOINTMENTS));
        set({ appointments: SAMPLE_APPOINTMENTS, isLoading: false });
      }
    } catch (error) {
      console.error('Load appointments error:', error);
      set({ isLoading: false });
    }
  },

  bookAppointment: async (appointmentData) => {
    try {
      const newAppointment = {
        id: Date.now().toString(),
        ...appointmentData,
        status: 'upcoming',
        paymentStatus: 'pending',
        createdAt: new Date().toISOString(),
      };

      const currentAppointments = get().appointments;
      const updatedAppointments = [newAppointment, ...currentAppointments];

      await AsyncStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      set({ appointments: updatedAppointments });

      return { success: true, appointment: newAppointment };
    } catch (error) {
      console.error('Book appointment error:', error);
      return { success: false, error: error.message };
    }
  },

  updateAppointment: async (id, updates) => {
    try {
      const currentAppointments = get().appointments;
      const updatedAppointments = currentAppointments.map((appointment) =>
        appointment.id === id ? { ...appointment, ...updates } : appointment
      );

      await AsyncStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      set({ appointments: updatedAppointments });

      return { success: true };
    } catch (error) {
      console.error('Update appointment error:', error);
      return { success: false, error: error.message };
    }
  },

  cancelAppointment: async (id) => {
    try {
      const result = await get().updateAppointment(id, { status: 'cancelled' });
      return result;
    } catch (error) {
      console.error('Cancel appointment error:', error);
      return { success: false, error: error.message };
    }
  },

  completeAppointment: async (id) => {
    try {
      const result = await get().updateAppointment(id, { status: 'completed' });
      return result;
    } catch (error) {
      console.error('Complete appointment error:', error);
      return { success: false, error: error.message };
    }
  },

  rescheduleAppointment: async (id, newDate, newTime) => {
    try {
      const result = await get().updateAppointment(id, {
        date: newDate,
        time: newTime,
        status: 'rescheduled',
      });
      return result;
    } catch (error) {
      console.error('Reschedule appointment error:', error);
      return { success: false, error: error.message };
    }
  },

  getUpcomingAppointments: () => {
    const appointments = get().appointments;
    return appointments
      .filter((apt) => apt.status === 'upcoming')
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  },

  getCompletedAppointments: () => {
    const appointments = get().appointments;
    return appointments
      .filter((apt) => apt.status === 'completed')
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  getCancelledAppointments: () => {
    const appointments = get().appointments;
    return appointments
      .filter((apt) => apt.status === 'cancelled')
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  getTodayAppointments: () => {
    const appointments = get().appointments;
    const today = new Date().toDateString();

    return appointments.filter((apt) => {
      const aptDate = new Date(apt.date).toDateString();
      return aptDate === today && apt.status === 'upcoming';
    });
  },
}));

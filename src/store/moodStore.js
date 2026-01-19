import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAMPLE_JOURNALS } from '../constants/data';

/**
 * Mood Journal Store
 * Manages mood tracking and journal entries
 */
export const useMoodStore = create((set, get) => ({
  // State
  journals: [],
  isLoading: false,
  selectedDate: null,

  // Actions
  loadJournals: async () => {
    try {
      set({ isLoading: true });
      const journalsStr = await AsyncStorage.getItem('journals');

      if (journalsStr) {
        const journals = JSON.parse(journalsStr);
        set({ journals, isLoading: false });
      } else {
        // Load sample data on first launch
        await AsyncStorage.setItem('journals', JSON.stringify(SAMPLE_JOURNALS));
        set({ journals: SAMPLE_JOURNALS, isLoading: false });
      }
    } catch (error) {
      console.error('Load journals error:', error);
      set({ isLoading: false });
    }
  },

  addJournal: async (journalData) => {
    try {
      const newJournal = {
        id: Date.now().toString(),
        ...journalData,
        timestamp: new Date().toISOString(),
      };

      const currentJournals = get().journals;
      const updatedJournals = [newJournal, ...currentJournals];

      await AsyncStorage.setItem('journals', JSON.stringify(updatedJournals));
      set({ journals: updatedJournals });

      return { success: true, journal: newJournal };
    } catch (error) {
      console.error('Add journal error:', error);
      return { success: false, error: error.message };
    }
  },

  updateJournal: async (id, updates) => {
    try {
      const currentJournals = get().journals;
      const updatedJournals = currentJournals.map((journal) =>
        journal.id === id ? { ...journal, ...updates } : journal
      );

      await AsyncStorage.setItem('journals', JSON.stringify(updatedJournals));
      set({ journals: updatedJournals });

      return { success: true };
    } catch (error) {
      console.error('Update journal error:', error);
      return { success: false, error: error.message };
    }
  },

  deleteJournal: async (id) => {
    try {
      const currentJournals = get().journals;
      const updatedJournals = currentJournals.filter((journal) => journal.id !== id);

      await AsyncStorage.setItem('journals', JSON.stringify(updatedJournals));
      set({ journals: updatedJournals });

      return { success: true };
    } catch (error) {
      console.error('Delete journal error:', error);
      return { success: false, error: error.message };
    }
  },

  getJournalsByDate: (date) => {
    const journals = get().journals;
    const targetDate = new Date(date).toDateString();

    return journals.filter((journal) => {
      const journalDate = new Date(journal.date).toDateString();
      return journalDate === targetDate;
    });
  },

  getJournalsByMonth: (month, year) => {
    const journals = get().journals;

    return journals.filter((journal) => {
      const journalDate = new Date(journal.date);
      return (
        journalDate.getMonth() === month && journalDate.getFullYear() === year
      );
    });
  },

  getMoodStats: () => {
    const journals = get().journals;
    const stats = {
      total: journals.length,
      byMood: {},
      byTag: {},
    };

    journals.forEach((journal) => {
      // Count by mood
      if (stats.byMood[journal.mood]) {
        stats.byMood[journal.mood]++;
      } else {
        stats.byMood[journal.mood] = 1;
      }

      // Count by tags
      if (journal.tags) {
        journal.tags.forEach((tag) => {
          if (stats.byTag[tag]) {
            stats.byTag[tag]++;
          } else {
            stats.byTag[tag] = 1;
          }
        });
      }
    });

    return stats;
  },

  setSelectedDate: (date) => set({ selectedDate: date }),
}));

import { create } from 'zustand';

/**
 * Emergency Store - State Management for Emergency Features
 * Handles SOS functionality, crisis assessment, and emergency contacts
 */
export const useEmergencyStore = create((set, get) => ({
  // Emergency State
  isEmergencyActive: false,
  crisisLevel: null, // 'high', 'medium', 'low'

  // Crisis Assessment Data
  assessmentAnswers: {
    inImmediateDanger: null,
    hasHarmThoughts: null,
    isAlone: null,
  },

  // Emergency Contacts
  emergencyContacts: [
    {
      id: 1,
      name: 'Ibu',
      phone: '081234567890',
      relationship: 'Parent',
      notified: false,
    },
  ],

  // Crisis Resources
  crisisResources: {
    hotlines: [
      {
        id: 1,
        name: 'Crisis Hotline Indonesia',
        number: '119 ext 8',
        description: 'Gratis 24/7',
        available: true,
      },
      {
        id: 2,
        name: 'Sejiwa',
        number: '119',
        description: '24 jam, setiap hari',
        available: true,
      },
    ],
    nearbyHospitals: [
      {
        id: 1,
        name: 'RS Cipto Mangunkusumo',
        distance: '2.3km',
        address: 'Jl. Diponegoro No.71, Jakarta Pusat',
        phone: '(021) 31900001',
      },
    ],
  },

  // Actions
  activateEmergency: () => {
    set({ isEmergencyActive: true });
  },

  deactivateEmergency: () => {
    set({
      isEmergencyActive: false,
      crisisLevel: null,
      assessmentAnswers: {
        inImmediateDanger: null,
        hasHarmThoughts: null,
        isAlone: null,
      },
    });
  },

  submitAssessment: (answers) => {
    set({ assessmentAnswers: answers });

    // Determine crisis level based on answers
    const { inImmediateDanger, hasHarmThoughts, isAlone } = answers;
    let level = 'low';

    if (inImmediateDanger || hasHarmThoughts) {
      level = 'high';
    } else if (isAlone) {
      level = 'medium';
    }

    set({ crisisLevel: level });
    return level;
  },

  notifyContact: (contactId) => {
    set((state) => ({
      emergencyContacts: state.emergencyContacts.map((contact) =>
        contact.id === contactId
          ? { ...contact, notified: true }
          : contact
      ),
    }));
  },

  addEmergencyContact: (contact) => {
    set((state) => ({
      emergencyContacts: [...state.emergencyContacts, contact],
    }));
  },

  removeEmergencyContact: (contactId) => {
    set((state) => ({
      emergencyContacts: state.emergencyContacts.filter(
        (contact) => contact.id !== contactId
      ),
    }));
  },

  updateEmergencyContact: (contactId, updatedData) => {
    set((state) => ({
      emergencyContacts: state.emergencyContacts.map((contact) =>
        contact.id === contactId
          ? { ...contact, ...updatedData }
          : contact
      ),
    }));
  },
}));

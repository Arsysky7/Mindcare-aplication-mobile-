# MindCare - Mental Health Mobile App

Aplikasi kesehatan mental berbasis React Native yang modern dan user-friendly.

## 🎯 Fitur Utama

- ✅ **Daily Mood Tracking** - Catat mood harian dengan emoji
- ✅ **Mood Journal** - Jurnal digital dengan kalender dan analytics
- ✅ **Find Counselor** - Cari dan booking psikolog profesional
- ✅ **Video Consultation** - Konsultasi via video, voice, atau chat
- ✅ **Appointments** - Kelola jadwal konsultasi
- ✅ **Community Forum** - Dukungan dari komunitas
- ✅ **Profile & Settings** - Kelola profil dan preferensi

## 🚀 Teknologi Stack

- **Framework**: React Native (Expo SDK 51+)
- **Navigation**: React Navigation v6
- **State Management**: Zustand
- **UI Components**: Custom components + React Native Paper
- **Storage**: AsyncStorage
- **Notifications**: Expo Notifications
- **Video Calls**: React Native WebRTC
- **Calendar**: React Native Calendars
- **Date Handling**: date-fns

## 📁 Struktur Project

```
mindcare-app/
├── src/
│   ├── components/       # Reusable components
│   │   ├── common/       # Button, Input, Card, dll
│   │   ├── mood/         # MoodSelector
│   │   └── counselor/    # CounselorCard, dll
│   ├── screens/          # App screens
│   │   ├── Auth/         # Login, Register, Onboarding
│   │   ├── Home/         # Dashboard
│   │   ├── Journal/      # Mood journal screens
│   │   ├── Counselor/    # Counselor list, detail, booking
│   │   ├── Appointments/ # Appointment management
│   │   ├── Profile/      # User profile
│   │   └── Forum/        # Community forum
│   ├── navigation/       # Navigation configuration
│   ├── store/            # Zustand stores
│   ├── constants/        # Theme, colors, data
│   ├── services/         # API services
│   └── utils/            # Helper functions
├── assets/               # Images, fonts
├── App.js               # Main app entry
└── package.json
```



### TODO - SCREENS YANG PERLU DIBUAT 📝

#### Auth Screens
1. **OnboardingScreen** (`src/screens/Auth/OnboardingScreen.js`)
   - 3 swipeable slides dengan ilustrasi
   - Skip button
   - Next/Get Started buttons

2. **LoginScreen** (`src/screens/Auth/LoginScreen.js`)
   - Email & password inputs
   - Social login buttons (Google, Apple, Facebook)
   - Forgot password link
   - Register link

3. **RegisterScreen** (`src/screens/Auth/RegisterScreen.js`)
   - Full name, email, phone, password inputs
   - Terms & conditions checkbox
   - Login link

#### Main Screens
4. **HomeScreen** (`src/screens/Home/HomeScreen.js`)
   - Greeting header
   - Mood selector widget
   - Upcoming appointments card
   - Quick actions (Journal, Find Doctor, Articles)
   - Recent journals preview

5. **JournalListScreen** (`src/screens/Journal/JournalListScreen.js`)
   - Mini calendar dengan mood emojis
   - List jurnal entries (grouped by date)
   - FAB button untuk add entry

6. **AddJournalScreen** (`src/screens/Journal/AddJournalScreen.js`)
   - Mood selector
   - Textarea untuk notes
   - Tag selector
   - Date & time picker
   - Save button

7. **CounselorListScreen** (`src/screens/Counselor/CounselorListScreen.js`)
   - Search bar
   - Filter chips (All, Psychologist, Psychiatrist, Counselor)
   - Counselor cards dengan status online/offline
   - Rating, price, methods

8. **CounselorDetailScreen** (`src/screens/Counselor/CounselorDetailScreen.js`)
   - Full profile info
   - About, education, experience
   - Available methods & pricing
   - Book appointment button

9. **BookingScreen** (`src/screens/Counselor/BookingScreen.js`)
   - Calendar untuk pilih tanggal
   - Time slots
   - Method selection (video/voice/chat)
   - Notes (optional)
   - Payment summary
   - Confirm & pay button

10. **AppointmentsScreen** (`src/screens/Appointments/AppointmentsScreen.js`)
    - Tabs: Upcoming / Completed / Cancelled
    - Appointment cards
    - Join session / Reschedule / Cancel buttons

11. **ProfileScreen** (`src/screens/Profile/ProfileScreen.js`)
    - User info display & edit
    - Settings options
    - Logout button

12. **ForumScreen** (`src/screens/Forum/ForumScreen.js`)
    - Forum posts list
    - Create post FAB
    - Categories

### TODO - ADDITIONAL COMPONENTS 🎨

#### Mood Components
- `MoodCalendar.js` - Kalender dengan mood indicators
- `MoodChart.js` - Chart untuk mood analytics
- `JournalCard.js` - Card untuk journal entry

#### Counselor Components
- `CounselorCard.js` - Card untuk counselor profile
- `FilterChips.js` - Filter chips component
- `RatingStars.js` - Star rating display

#### Appointment Components
- `AppointmentCard.js` - Card untuk appointment
- `TimeSlotPicker.js` - Time slot selection
- `PaymentMethodSelector.js` - Payment method selection

### TODO - SERVICES & UTILITIES 🔧

#### Services
- `api.js` - API client configuration
- `auth.service.js` - Authentication API calls
- `counselor.service.js` - Counselor API calls
- `appointment.service.js` - Appointment API calls
- `notification.service.js` - Push notification setup

#### Utilities
- `dateUtils.js` - Date formatting helpers
- `validation.js` - Form validation
- `formatters.js` - Currency, text formatters

## 🎨 Design System

### Colors
- **Primary**: #6366F1 (Indigo)
- **Secondary**: #8B5CF6 (Purple)
- **Accent**: #10B981 (Green)
- **Moods**: Each mood has unique color

### Typography
- **Font Sizes**: 12px - 48px
- **Weights**: Regular (400), Medium (500), SemiBold (600), Bold (700)

### Spacing
- Based on 8px grid system
- xs(4), sm(8), md(16), lg(24), xl(32), 2xl(40), 3xl(48), 4xl(64)

## 📱 Running the App

### Prerequisites
```bash
# Install Node.js 18+ and npm
# Install Expo CLI
npm install -g expo-cli
```

### Installation
```bash
cd mindcare-app
npm install
```

### Run on Android Emulator
```bash
# Start Android Studio Emulator first
npm run android
```

### Run on iOS (macOS only)
```bash
npm run ios
```

### Run on Web
```bash
npm run web
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run on device dengan Expo Go
# Install Expo Go app from Play Store/App Store
# Scan QR code from terminal
npm start
```

## 📝 Next Steps

1. **Complete Auth Screens**
   - Implement OnboardingScreen dengan react-native-swiper atau FlatList
   - Implement LoginScreen dengan form validation
   - Implement RegisterScreen dengan terms checkbox

2. **Complete Main Screens**
   - Start dengan HomeScreen (paling penting)
   - Lalu JournalListScreen & AddJournalScreen
   - Kemudian Counselor-related screens

3. **Add Missing Components**
   - Buat components sesuai list di atas
   - Test each component individually

4. **Integrate APIs**
   - Setup API client dengan axios/fetch
   - Replace sample data dengan real API calls
   - Add loading states & error handling

5. **Add Advanced Features**
   - Push notifications dengan Expo Notifications
   - Video consultation dengan WebRTC
   - Payment integration (Midtrans/Xendit)
   - Deep linking untuk appointments

6. **Polish & Optimize**
   - Add animations dengan React Native Reanimated
   - Optimize performance
   - Add error boundaries
   - Add analytics (Amplitude/Mixpanel)

7. **Build & Deploy**
   - Build APK untuk Android
   - Setup EAS Build untuk production
   - Deploy to Play Store & App Store

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

## 👨‍💻 Author

| | |
|--|--|
| **Nama** | Syahdinata Dwi Fachril |
| **NIM** | 20230801502 |
| **Universitas** | Universitas Esa Unggul |
| **Email** | arilsyah25@gmail.com |
| **Mata Kuliah** | Perancangan Aplikasi Mobile |
| **Dosen Pengampu** | Ibu Dewi Setiowati, S.Kom., M.Kom |

## 🤝 Contributing

This is a student project for Mobile Application Design course.

## 📄 License

Private - Academic Project

---

**Developed with ❤️ for Mental Health Awareness**

**© 2025 Syahdinata Dwi Fachril - Universitas Esa Unggul**

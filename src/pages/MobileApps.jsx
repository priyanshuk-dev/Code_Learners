import {
  BookOpen,
  Cpu,
  Layers,
  Smartphone,
  TabletSmartphone,
  Terminal,
  Video,
  Zap,
} from 'lucide-react';
import TrackPageLayout from '../components/TrackPageLayout';

export default function MobileApps() {
  return (
    <TrackPageLayout
      badge="Career Track"
      title="Mobile App"
      gradientTitle="Development"
      subtitle="Build fast native and cross-platform iOS and Android applications using Swift, Kotlin, React Native, and Flutter."
      pillars={[
        { icon: <Smartphone size={16} />, label: 'iOS & Android' },
        { icon: <Layers size={16} />, label: 'Cross-Platform' },
        { icon: <Zap size={16} />, label: '60+ FPS Native Feel' },
      ]}
      stackTags={['Swift', 'Kotlin', 'React Native', 'Flutter', 'Expo', 'Firebase', 'REST APIs']}
      technologies={[
        {
          icon: <Smartphone size={24} />,
          name: 'Swift & SwiftUI',
          desc: "Apple's modern declarative UI toolkit and fast native language for iOS, iPadOS, and macOS.",
          tags: ['SwiftUI', 'Xcode', 'iOS SDK', 'Combine'],
        },
        {
          icon: <TabletSmartphone size={24} />,
          name: 'Kotlin & Jetpack Compose',
          desc: 'Google’s preferred Android language with modern declarative UI and coroutines.',
          tags: ['Compose', 'Android Studio', 'Coroutines', 'Material 3'],
        },
        {
          icon: <Layers size={24} />,
          name: 'React Native & Expo',
          desc: 'Ship iOS and Android apps from a single React + JavaScript/TypeScript codebase.',
          tags: ['Expo', 'React Navigation', 'Native Modules', 'OTA Updates'],
        },
        {
          icon: <Zap size={24} />,
          name: 'Flutter & Dart',
          desc: 'Google’s cross-platform framework rendering custom high-FPS interfaces across mobile and web.',
          tags: ['Dart', 'Widgets', 'Hot Reload', 'Cross-Platform'],
        },
        {
          icon: <Cpu size={24} />,
          name: 'Local Storage & Offline Sync',
          desc: 'Keep apps responsive offline with SQLite, AsyncStorage, or encrypted device storage.',
          tags: ['SQLite', 'Offline-First', 'Keychain', 'Caching'],
        },
      ]}
      roles={[
        {
          icon: <Smartphone size={24} />,
          title: 'iOS Developer',
          bullets: [
            'Craft native iPhone & iPad experiences in SwiftUI and UIKit',
            'Integrate Apple Pay, push notifications, and HealthKit/CoreData',
            'Manage TestFlight betas and App Store Connect releases',
          ],
        },
        {
          icon: <TabletSmartphone size={24} />,
          title: 'Android Developer',
          bullets: [
            'Build adaptive Android apps with Kotlin and Jetpack Compose',
            'Optimize battery usage, background workers, and screen sizes',
            'Publish signed app bundles to Google Play Console',
          ],
        },
        {
          icon: <Layers size={24} />,
          title: 'Cross-Platform Engineer',
          bullets: [
            'Maintain one shared codebase for iOS & Android with React Native or Flutter',
            'Bridge native camera, GPS, and biometric APIs cleanly',
            'Accelerate feature launches for mobile-first startups',
          ],
        },
      ]}
      roadmap={[
        {
          title: 'Choose Native or Cross-Platform (Weeks 1–4)',
          items: [
            'Learn JavaScript/React (for React Native) or Dart (for Flutter)',
            'Set up Expo Go on your phone or Android Studio / Xcode emulators',
            'Build layouts, navigation stacks, and reusable UI components',
          ],
        },
        {
          title: 'Data, Auth & Device APIs (Weeks 5–10)',
          items: [
            'Fetch live APIs and manage loading/error states gracefully',
            'Persist user sessions, preferences, and local SQLite data',
            'Integrate camera, location, notifications, and animations',
          ],
        },
        {
          title: 'Testing & Store Publishing (Weeks 11–14)',
          items: [
            'Profile rendering performance and memory across real devices',
            'Generate signed Android AAB & iOS builds with EAS or Fastlane',
            'Publish to TestFlight, Play Internal Testing, and production',
          ],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official Platform Docs',
          links: [
            { label: 'React Native Docs', url: 'https://reactnative.dev/' },
            { label: 'Flutter Docs', url: 'https://flutter.dev/' },
            { label: 'Apple Developer', url: 'https://developer.apple.com/' },
            { label: 'Android Developers', url: 'https://developer.android.com/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Guided Practice & Courses',
          links: [
            { label: 'Kodeco (formerly RayWenderlich)', url: 'https://www.kodeco.com/' },
            { label: 'Expo Documentation', url: 'https://docs.expo.dev/' },
            { label: 'Coursera Mobile Tracks', url: 'https://www.coursera.org/' },
            { label: 'LeetCode', url: 'https://leetcode.com/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Video Creators',
          links: [
            { label: 'CodeWithChris (iOS)', url: 'https://www.youtube.com/c/CodeWithChris' },
            { label: 'Programming with Mosh', url: 'https://www.youtube.com/c/ProgrammingWithMosh' },
            { label: 'The Net Ninja', url: 'https://www.youtube.com/c/TheNetNinja' },
            { label: 'Design+Code', url: 'https://www.youtube.com/c/DesignCodeTeam' },
          ],
        },
      ]}
      marketStats={[
        { value: '6.8B+', label: 'Global Smartphone Users' },
        { value: '250B+', label: 'Annual App Downloads' },
        { value: '2x Faster', label: 'Cross-Platform Shipping' },
        { value: 'High', label: 'Product Studio Demand' },
      ]}
    />
  );
}

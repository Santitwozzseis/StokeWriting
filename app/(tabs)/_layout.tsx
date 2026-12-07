import { Tabs } from 'expo-router';
import { BookOpen, PenLine } from 'lucide-react-native';

const colors = {
  ink: '#102032',
  muted: '#82909C',
  paper: '#FBFAF7',
  teal: '#1B8A80',
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: '#E8E7E1',
          height: 74,
          paddingTop: 8,
          paddingBottom: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          letterSpacing: 0.2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Practice',
          tabBarIcon: ({ color, size }) => <PenLine color={color} size={size} strokeWidth={2.2} />,
        }}
      />
      <Tabs.Screen
        name="dictionary"
        options={{
          title: 'Dictionary',
          tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} strokeWidth={2.2} />,
        }}
      />
    </Tabs>
  );
}

import { Tabs } from 'expo-router';

export default function OngletLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil' }}
      />

      <Tabs.Screen
        name="taches"
        options={{ title: 'Tâches' }}
      />

      <Tabs.Screen
        name="deadlines"
        options={{ title: 'Échéances' }}
      />
    </Tabs>
  );
}
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen
        name="myCollectionPage"
        options={{
          title: 'My Collection',
        }}
      />
      <Tabs.Screen
        name="scannerPage"
        options={{
          title: 'Scan Record',
        }}
      />
    </Tabs>
  );
}
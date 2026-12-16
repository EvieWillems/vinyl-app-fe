import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function RecordPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View>
      <Text>Record {id}</Text>
    </View>
  );
}

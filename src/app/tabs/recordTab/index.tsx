import RecordList from "@/components/RecordList";
import { View } from "react-native";

export default function recordTab() {
  const userId = "1";
  return (
    <View>
      <RecordList userId={userId} />
    </View>
  );
}

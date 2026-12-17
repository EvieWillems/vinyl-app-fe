import RecordList from "@/components/RecordList";
import { View } from "react-native";

export default function recordTab() {
  // const {userState} = useLogin()

  // if (!userState.status === "status")
  const userId = "3";
  return (
    <View>
      <RecordList userId={userId} />
    </View>
  );
}

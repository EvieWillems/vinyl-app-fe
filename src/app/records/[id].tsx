import useRecord from "@/hooks/useRecord";
import { Stack, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function RecordPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recordState = useRecord(id);

  if (recordState.status === "loading")
    return <ActivityIndicator testID="record-loading" />;
  if (recordState.status === "error") return <Text>{recordState.message}</Text>;

  const { record } = recordState;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: record.title }} />
      <Image source={{ uri: record.cover_url }} style={styles.image} />
      <Text style={styles.boldText}>{record.title}</Text>
      <Text style={styles.boldText}>{record.artist}</Text>
      <Text>
        {record.country}, {record.year}
      </Text>
      <Text>{record.genres.join(", ")}</Text>
      <View style={styles.tracklist}>
        {record.tracklist.map((track) => (
          <View key={track.position + track.title} style={styles.trackRow}>
            <Text style={styles.trackPosition}>{track.position}</Text>
            <Text style={styles.trackTitle}>{track.title}</Text>
            {track.duration ? (
              <Text style={styles.trackDuration}>{track.duration}</Text>
            ) : null}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 120,
    alignItems: "center",
  },
  centred: {
    textAlign: "center",
  },
  boldText: {
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 25,
  },
  tracklist: {
    width: "100%",
    paddingHorizontal: 24,
    marginTop: 20,
  },
  trackRow: {
    flexDirection: "row",
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  trackPosition: {
    width: 32,
    color: "#888",
  },
  trackTitle: {
    flex: 1,
  },
  trackDuration: {
    color: "#888",
    marginLeft: 8,
  },
});

import usePrivacyStatus from "@/hooks/usePrivacyStatus";
import { Switch, Text, View } from "react-native";

interface PrivacyToggleProps {
    initialValue: boolean;
}

export default function PrivacyToggle(props: PrivacyToggleProps) {
    const { initialValue } = props
    const { isPublic, loading, error, togglePrivacy } = usePrivacyStatus(initialValue)
    return (
        <View>
            <Text>Set Public</Text>
            <Switch
                value={isPublic}
                onValueChange={(value) => togglePrivacy(value)}
                trackColor={{
                false: "#767577",
                true: "#6ecc7d",
                }}
                thumbColor={isPublic ? "#ffffff" : "#f4f3f4"}
            />
        </View>
    )
}
 
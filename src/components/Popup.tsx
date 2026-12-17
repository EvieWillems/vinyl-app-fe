import { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, Text } from "react-native";

export type PopupContent = {
  title: string;
  message?: string;
  tone?: "error" | "success" | "info";
  buttonLabel?: string;
};

type Props = {
  content: PopupContent | null;
  onClose: () => void;
  children?: ReactNode; 
};

const toneColor = { error: "#b00020", success: "#1b7f3b", info: "#111" };

export function Popup({ content, onClose, children }: Props) {
  const tone = content?.tone ?? "info";

  return (
    <Modal
      visible={content !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <Text style={[styles.title, { color: toneColor[tone] }]}>
            {content?.title}
          </Text>
          {content?.message ? (
            <Text style={styles.message}>{content.message}</Text>
          ) : null}
          {children}
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>{content?.buttonLabel ?? "OK"}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "80%",
    maxWidth: 320,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#fff",
    gap: 8,
  },
  title: { fontSize: 16, fontWeight: "600" },
  message: { fontSize: 14, color: "#444" },
  button: {
    alignSelf: "flex-end",
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#111",
  },
  pressed: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
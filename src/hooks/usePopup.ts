import { useCallback, useState } from "react";
import type { PopupContent } from "../components/Popup";

export function usePopup() {
  const [content, setContent] = useState<PopupContent | null>(null);

  const show = useCallback((c: PopupContent) => setContent(c), []);
  const showError = useCallback(
    (message: string, title = "Something went wrong") =>
      setContent({ title, message, tone: "error" }),
    [],
  );
  const close = useCallback(() => setContent(null), []);

  return { content, show, showError, close };
}
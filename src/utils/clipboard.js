import * as Clipboard from "expo-clipboard";

// Copies `text` and, if a toast is passed (from useAppToast), shows a success
// toast. Resolves to true if it was copied.
export const copyToClipboard = async (
  text,
  toast = null,
  label = "Copied to Clipboard",
  description = "Copied to clipboard.",
) => {
  if (!text) return false;
  try {
    await Clipboard.setStringAsync(String(text));
    if (toast?.show) {
      toast.show({
        label,
        description,
        variant: "success",
      });
    }
    return true;
  } catch (err) {
    console.warn("copyToClipboard error:", err);
    return false;
  }
};

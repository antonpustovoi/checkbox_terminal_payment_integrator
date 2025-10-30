import { Snackbar as ReactNativePaperSnackbar } from "react-native-paper";
import { snackbarStore as useSnackbarStore } from "../../stores";

export function Snackbar() {
  const message = useSnackbarStore((state) => state.message);

  const variant = useSnackbarStore((state) => state.variant);

  return (
    <ReactNativePaperSnackbar
      visible={Boolean(message)}
      onDismiss={() => useSnackbarStore.setState({ message: "" })}
      action={{ label: "Закрити" }}
      theme={{
        colors: {
          inverseSurface: variant === "success" ? "#388E3C" : "#D32F2F",
          inverseOnSurface: "#FFF",
          inversePrimary: "#FFF",
        },
      }}
    >
      {message}
    </ReactNativePaperSnackbar>
  );
}

Snackbar.open = (message: string, variant?: "success" | "error") =>
  useSnackbarStore.setState({ message, variant: variant ?? "error" });

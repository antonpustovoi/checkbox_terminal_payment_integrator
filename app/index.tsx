import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MD3DarkTheme, PaperProvider } from "react-native-paper";
import { App } from "./components/App";
import { COLORS } from "./utils";

const queryClient = new QueryClient();

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: COLORS.GREEN,
  },
};

export default function Index() {
  return (
    <PaperProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </PaperProvider>
  );
}

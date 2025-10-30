import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Configuration, ServerPolling } from "./interfaces";

export const configurationStore = create<Configuration>()(
  persist(
    () => ({
      host: "",
      token: "",
      clid: "",
      secret: "",
      interval: "1000",
    }),
    {
      name: "config",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export const serverPollingStore = create<ServerPolling>(() => ({
  isPolling: false,
  data: null,
  updatedAt: null,
}));

export const snackbarStore = create(() => ({
  message: "",
  variant: "success",
}));

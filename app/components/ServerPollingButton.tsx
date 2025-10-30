import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import * as Q from "../queries";
import {
  configurationStore as useConfigurationStore,
  serverPollingStore as useServerPollingStore,
} from "../stores";
import { COLORS } from "../utils";
import { ContainedButton } from "./shared/ContainedButton";
import { Snackbar } from "./shared/Snackbar";

export function ServerPollingButton() {
  const isPolling = useServerPollingStore((state) => state.isPolling);

  const interval = useConfigurationStore((state) => Number(state.interval));

  const { mutateAsync: fetchPollData } = useMutation({
    mutationFn: Q.fetchPollData,
  });

  const { mutateAsync: registerClient, isPending: isRegistering } = useMutation(
    {
      mutationFn: Q.registerClient,
      onError: (error) => Snackbar.open(error.message, "error"),
    }
  );

  const { mutateAsync: unregisterClient, isPending: isUnregistering } =
    useMutation({
      mutationFn: Q.unregisterClient,
      onError: (error) => Snackbar.open(error.message, "error"),
    });

  useEffect(() => {
    if (!isPolling) return;
    fetchPollData();
    if (interval) {
      const intervalId = setInterval(fetchPollData, interval);
      return () => clearInterval(intervalId);
    }
  }, [isPolling, interval, fetchPollData]);

  const isDisabled = isRegistering || isUnregistering;

  const getButtonText = () => {
    if (isRegistering) return "Підключення...";
    if (isUnregistering) return "Від'єднання...";
    return isPolling ? "Від'єднатись від сервера" : "Підключитись";
  };

  const handlePress = async () => {
    try {
      if (isPolling) {
        await unregisterClient();
        useServerPollingStore.setState({
          isPolling: false,
          data: null,
          updatedAt: null,
        });
      } else {
        await registerClient();
        useServerPollingStore.setState({ isPolling: true });
      }
    } catch (error: any) {
      Snackbar.open(error.message, "error");
    }
  };

  return (
    <ContainedButton
      color={isPolling ? COLORS.GREY : COLORS.GREEN}
      onPress={handlePress}
      disabled={isDisabled}
    >
      {getButtonText()}
    </ContainedButton>
  );
}

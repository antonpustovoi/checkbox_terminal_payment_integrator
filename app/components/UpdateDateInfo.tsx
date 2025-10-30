import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMutation } from "@tanstack/react-query";
import { View } from "react-native";
import { Button } from "react-native-paper";
import * as Q from "../queries";
import { serverPollingStore as useServerPollingStore } from "../stores";
import { COLORS } from "../utils";
import { BoldText } from "./shared/BoldText";

export function UpdateDateInfo() {
  const isPolling = useServerPollingStore((state) => state.isPolling);

  const updatedAt = useServerPollingStore((state) => state.updatedAt);

  const { mutateAsync: fetchPollData } = useMutation({
    mutationFn: Q.fetchPollData,
  });

  if (!isPolling) return null;

  return (
    <View style={{ gap: 8, alignItems: "center" }}>
      <BoldText>Дата оновлення:</BoldText>
      <BoldText size={16}>
        {updatedAt ? new Date(updatedAt).toLocaleString() : "—"}
      </BoldText>
      <Button
        icon={() => (
          <MaterialIcons name="update" size={24} color={COLORS.GREEN} />
        )}
        onPress={() => fetchPollData()}
      >
        Оновити зараз
      </Button>
    </View>
  );
}

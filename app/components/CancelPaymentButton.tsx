import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMutation } from "@tanstack/react-query";
import { Button } from "react-native-paper";
import * as Q from "../queries";
import { COLORS } from "../utils";
import { Snackbar } from "./shared/Snackbar";

export function CancelPaymentButton() {
  const {
    mutateAsync: sendPurchaseResult,
    isPending: isPurchaseResultSending,
  } = useMutation({ mutationFn: Q.sendPurchaseResult });

  const { mutateAsync: fetchPollData, isPending: isPollDataFetching } =
    useMutation({ mutationFn: Q.fetchPollData });

  const isDisabled = isPurchaseResultSending || isPollDataFetching;

  const handlePress = async () => {
    try {
      await sendPurchaseResult({
        success: false,
        error: "Оплата скасована з терміналу",
      });
      await fetchPollData();
    } catch (error: any) {
      Snackbar.open(error.message, "error");
    }
  };

  return (
    <Button
      icon={() => <MaterialIcons name="close" size={20} color={COLORS.GREEN} />}
      onPress={handlePress}
      disabled={isDisabled}
    >
      Скасувати оплату
    </Button>
  );
}

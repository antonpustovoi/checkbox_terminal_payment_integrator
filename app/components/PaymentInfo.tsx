import { View } from "react-native";
import { serverPollingStore as useServerPollingStore } from "../stores";
import { COLORS } from "../utils";
import { CancelPaymentButton } from "./CancelPaymentButton";
import { GetPaymentButton } from "./GetPaymentButton";
import { BoldText } from "./shared/BoldText";

export function PaymentInfo() {
  const isPolling = useServerPollingStore((state) => state.isPolling);

  const data = useServerPollingStore((state) => state.data);

  const amount = data?.amount ?? 0;

  if (!isPolling)
    return (
      <View style={{ margin: "auto" }}>
        <BoldText>Підключення до серверу відсутнє</BoldText>
      </View>
    );

  const formattedAmount = Number(amount / 100).toLocaleString("ua", {
    minimumFractionDigits: 2,
  });

  return (
    <View style={{ gap: 8, alignItems: "center", top: -36 }}>
      <BoldText size={16}>Cума до оплати:</BoldText>
      <BoldText size={24} color={COLORS.GREEN}>
        {formattedAmount} грн.
      </BoldText>
      {Boolean(amount) && <GetPaymentButton />}
      {Boolean(amount) && <CancelPaymentButton />}
    </View>
  );
}

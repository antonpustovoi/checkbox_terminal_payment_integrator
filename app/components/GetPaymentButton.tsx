import {
  ResultCode,
  startActivityAsync,
} from "@/modules/expo-intent-launcher/src/IntentLauncher";
import { useMutation } from "@tanstack/react-query";
import { CheckboxPaymentResult, TerminalPaymentResult } from "../interfaces";
import * as Q from "../queries";
import {
  configurationStore,
  serverPollingStore as useServerPollingStore,
} from "../stores";
import { ContainedButton } from "./shared/ContainedButton";
import { Snackbar } from "./shared/Snackbar";

export function GetPaymentButton() {
  const data = useServerPollingStore((state) => state.data);

  const { mutateAsync: sendPrivatBankApiRequest, isPending } = useMutation({
    mutationFn: Q.sendPrivatBankApiRequest,
  });

  const { mutateAsync: sendPurchaseResult } = useMutation({
    mutationFn: Q.sendPurchaseResult,
  });

  const handlePress = async () => {
    if (!data) return;
    const { token } = configurationStore.getState();
    try {
      let response = await sendPrivatBankApiRequest({
        path: "/token",
        payload: {
          operation: "pay",
          amount: data.amount / 100,
          purpose: "Оплата за товари та послуги",
          client_token: token,
        },
      });
      if (!response.success)
        throw new Error(
          "Помилка отримання токена. Перевірте правильність введених данних в налаштуваннях застосунку"
        );
      const url = new URL("nfcterminal://executor");
      url.search = new URLSearchParams({ token: response.jwt }).toString();
      const intentResult = await startActivityAsync(
        "android.intent.action.VIEW",
        { data: url.toString() }
      );
      if (intentResult.resultCode === ResultCode.Canceled)
        throw new Error("Оплата скасована");
      response = await sendPrivatBankApiRequest({
        path: "/check",
        payload: {
          jwt: response.jwt,
        },
      });
      if (!response.success) {
        const message = `Помилка оплати. Код ${response.status}: ${response.message}`;
        throw new Error(message);
      }
      const result = response.pay as TerminalPaymentResult;
      const payload = {
        success: true,
        result: {
          merchant_id: result.merchant,
          card_mask: result.masked_pan,
          rrn: result.rrn,
          auth_code: result.approval_code,
          date_time: result.date,
          payment_system: result.payment_system,
          bank_name: "Приватбанк",
        },
      } as CheckboxPaymentResult;
      await sendPurchaseResult(payload);
      Snackbar.open("Оплата успішна", "success");
    } catch (error: any) {
      console.log(error);
      Snackbar.open(error.message, "error");
    }
  };

  return (
    <ContainedButton onPress={handlePress} disabled={isPending}>
      {isPending ? "Підготовка..." : "Оплатити"}
    </ContainedButton>
  );
}

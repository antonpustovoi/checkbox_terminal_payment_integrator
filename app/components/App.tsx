import { Appbar, Surface } from "react-native-paper";
import { ConfigurationButton } from "./ConfigurationButton/ConfigurationButton";
import { PaymentInfo } from "./PaymentInfo";
import { ServerPollingButton } from "./ServerPollingButton";
import { BoldText } from "./shared/BoldText";
import { Snackbar } from "./shared/Snackbar";
import { UpdateDateInfo } from "./UpdateDateInfo";

export function App() {
  return (
    <>
      <Appbar.Header
        style={{ flexDirection: "column", justifyContent: "center" }}
      >
        <BoldText size={20}>Checkbox + Термінал</BoldText>
        <BoldText>Платіжний інтегратор</BoldText>
        <ConfigurationButton />
      </Appbar.Header>
      <Surface
        style={{
          flex: 1,
          padding: 12,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <UpdateDateInfo />
        <PaymentInfo />
        <ServerPollingButton />
      </Surface>
      <Snackbar />
    </>
  );
}

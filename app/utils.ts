import notifee, {
  AndroidImportance,
  AuthorizationStatus,
} from "@notifee/react-native";
import {
  getDeviceName,
  getManufacturer,
  getModel,
  getUniqueId,
} from "react-native-device-info";

export enum COLORS {
  GREEN = "#62d545",
  GREY = "#707070",
}

export const startForegroundService = async () => {
  const settings = await notifee.getNotificationSettings();
  if (settings.authorizationStatus === AuthorizationStatus.DENIED) return;
  const channelId = await notifee.createChannel({
    id: "default",
    name: "Default Channel",
    importance: AndroidImportance.HIGH,
  });
  await notifee.displayNotification({
    title: "Checkbox + Термінал — платіжний інтегратор",
    body: "З'єднання з сервером встановлено",
    android: {
      channelId,
      asForegroundService: true,
      ongoing: true,
      importance: AndroidImportance.HIGH,
    },
  });
};

export const getDeviceInfo = async () => {
  const id = await getUniqueId();
  const deviceName = await getDeviceName();
  const manufacturer = await getManufacturer();
  const model = getModel();
  const longDeviceName = `${deviceName} (Manufacturer: ${manufacturer}, Model: ${model})`;
  return { id, longDeviceName };
};

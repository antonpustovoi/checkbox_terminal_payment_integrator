import isEqual from "react-fast-compare";
import { sha1 } from "react-native-sha256";
import { Snackbar } from "./components/shared/Snackbar";
import {
  configurationStore,
  serverPollingStore as useServerPollingStore,
} from "./stores";
import { getDeviceInfo } from "./utils";

const getJSON = async (promise: Promise<Response>) => (await promise).json();

const apiGet = (url: string) => getJSON(fetch(url, { method: "GET" }));

const apiPost = (url: string, data?: object) =>
  getJSON(
    fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    })
  );

const getBasePath = async () => {
  const { id } = await getDeviceInfo();
  const { host } = configurationStore.getState();
  return `http://${host}/api/pos/${id}`;
};

export const registerClient = async () => {
  const path = await getBasePath();
  const { longDeviceName } = await getDeviceInfo();
  return apiPost(`${path}/register`, { deviceName: longDeviceName });
};

export const unregisterClient = async () => {
  const path = await getBasePath();
  return apiPost(`${path}/unregister`);
};

export const fetchPollData = async () => {
  try {
    const path = await getBasePath();
    const response = await apiGet(`${path}/purchase/amount`);
    if (!useServerPollingStore.getState().isPolling) return;
    const data = { amount: response.data };
    useServerPollingStore.setState((state) => ({
      data: isEqual(state.data, data) ? state.data : data,
      updatedAt: Date.now(),
    }));
  } catch (error: any) {
    Snackbar.open(error.message, "error");
  }
};

export const sendPurchaseResult = async (payload: object) => {
  const path = await getBasePath();
  return apiPost(`${path}/purchase/result`, payload);
};

export const sendPrivatBankApiRequest = async (data: {
  path: string;
  payload: object;
}) => {
  const { path, payload } = data;
  const { clid, secret } = configurationStore.getState();
  const signed = Math.trunc(Date.now() / 1000);
  const signature = await sha1(
    `${signed}${secret}${JSON.stringify(payload)}${secret}`
  );
  return apiPost(
    `https://dio.privatbank.ua/api/nfcpos/integrators${path}.php?clid=${clid}&signed=${signed}&signature=${signature}`,
    payload
  );
};

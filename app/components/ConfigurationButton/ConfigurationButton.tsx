import { Configuration } from "@/app/interfaces";
import { configurationStore } from "@/app/stores";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { KeyboardAvoidingView, View } from "react-native";

import { Dialog, IconButton, Portal } from "react-native-paper";
import { ConfigurationDialogContent } from "./ConfigurationDialogContent";

export function ConfigurationButton() {
  const [isVisible, setIsVisible] = useState(false);

  const openDialog = () => setIsVisible(true);

  const closeDialog = () => setIsVisible(false);

  const handleSubmit = (nextConfig: Configuration) => {
    configurationStore.setState(nextConfig);
    closeDialog();
  };

  return (
    <View style={{ position: "absolute", right: 0 }}>
      <IconButton
        icon={() => <MaterialIcons name="settings" size={24} color="#FFF" />}
        onPress={openDialog}
      />
      <Portal>
        <KeyboardAvoidingView behavior="height" style={{ flex: 1 }}>
          <Dialog visible={isVisible} onDismiss={closeDialog}>
            <ConfigurationDialogContent
              initialValues={configurationStore.getState()}
              onSubmit={handleSubmit}
              onClose={closeDialog}
            />
          </Dialog>
        </KeyboardAvoidingView>
      </Portal>
    </View>
  );
}

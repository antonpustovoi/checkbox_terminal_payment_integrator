import { useState } from "react";
import { Button, Dialog, TextInput } from "react-native-paper";
import { Configuration } from "../../interfaces";

interface ConfigurationDialogContentProps {
  initialValues: Configuration;
  onSubmit(config: Configuration): void;
  onClose(): void;
}

export function ConfigurationDialogContent(
  props: ConfigurationDialogContentProps
) {
  const { initialValues, onSubmit, onClose } = props;

  const [values, setValues] = useState<Configuration>(initialValues);

  const renderInput = (
    label: string,
    field: keyof typeof values,
    type?: "default" | "numeric"
  ) => (
    <TextInput
      mode="outlined"
      label={label}
      value={values[field]}
      keyboardType={type}
      onChangeText={(value) =>
        setValues((values) => ({ ...values, [field]: value }))
      }
    />
  );

  return (
    <>
      <Dialog.Title>Налаштування</Dialog.Title>
      <Dialog.Content style={{ gap: 8 }}>
        {renderInput("Адреса сервера", "host")}
        {renderInput("Токен Інтеграції", "token")}
        {renderInput("CLID", "clid")}
        {renderInput("Secret", "secret")}
        {renderInput("Інтервал опитування", "interval", "numeric")}
      </Dialog.Content>
      <Dialog.Actions>
        <Button onPress={onClose}>Закрити</Button>
        <Button onPress={() => onSubmit(values)}>Зберегти</Button>
      </Dialog.Actions>
    </>
  );
}

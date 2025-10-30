import { COLORS } from "@/app/utils";
import { Button, ButtonProps, Text } from "react-native-paper";

interface ContainedButtonProps extends ButtonProps {
  color?: string;
}

export function ContainedButton(props: ContainedButtonProps) {
  const { children, color, ...restButtonProps } = props;

  return (
    <Button
      mode="contained"
      style={{
        width: "100%",
        borderRadius: 12,
      }}
      theme={{
        colors: {
          primary: color ?? COLORS.GREEN,
        },
      }}
      {...restButtonProps}
    >
      <Text
        style={{
          fontSize: 16,
          height: 32,
          fontWeight: "bold",
          verticalAlign: "middle",
          color: "#FFF",
        }}
      >
        {children}
      </Text>
    </Button>
  );
}

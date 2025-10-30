import { Text, TextProps } from "react-native-paper";

interface BoldTextProps extends TextProps<string> {
  size?: number;
  color?: string;
}

export function BoldText(props: BoldTextProps) {
  const { size, color = "#FFF", ...restTextProps } = props;

  return (
    <Text
      style={{
        fontWeight: "bold",
        fontSize: size,
        color,
      }}
      {...restTextProps}
    />
  );
}

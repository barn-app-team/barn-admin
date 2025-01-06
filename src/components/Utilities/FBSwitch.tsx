import { Switch, SwitchProps } from "@mantine/core";
import { forwardRef } from "react";

const FBSwitch = forwardRef<HTMLInputElement, SwitchProps>((props, ref) => {
  return <Switch size="sm" color="orange" {...props} ref={ref} />;
});

export default FBSwitch;

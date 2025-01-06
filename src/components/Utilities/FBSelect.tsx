import { Select, SelectProps } from "@mantine/core";
import { forwardRef } from "react";

const FBSelect = forwardRef<HTMLInputElement, SelectProps>((props, ref) => {
  return (
    <Select
      {...props}
      withAsterisk={false}
      styles={() => ({
        label: { marginBottom: "0.2rem", color: "var(--grey-color-600)" },
        input: {
          height: "3rem",
          borderColor: "var(--grey-color-300)",
        },
        item: {
          "&[data-selected]": {
            "&, &:hover": {
              backgroundColor: "var(--primary-color-200)",
            },
          },
          "&[data-hovered]": {},
        },
      })}
      ref={ref}
    />
  );
});

export default FBSelect;

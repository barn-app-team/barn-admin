import { forwardRef } from "react";
import { TextInput, TextInputProps } from "@mantine/core";

type FBInputProps = {
  img?: string;
  description?: string;
} & TextInputProps;

const FBInput = forwardRef<HTMLInputElement, FBInputProps>(
  ({ img, description, ...props }, ref) => {
    return (
      <div className="relative">
        <TextInput
          ref={ref}
          withAsterisk={false}
          styles={{
            label: { marginBottom: "0.2rem", color: "var(--grey-color-600)" },
            input: {
              height: "3rem",
              borderColor: "var(--grey-color-300)",
            },
          }}
          {...props}
          description={description}
          inputWrapperOrder={["label", "input", "description", "error"]}
          // rightSection={
          //   img && <img src={img} alt="mail-icon" className="w-[20px]" />
          // }
        />
      </div>
    );
  }
);

export default FBInput;

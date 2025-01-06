import { forwardRef } from "react";
import { DateInput, DateInputProps } from "@mantine/dates";

type FBDateInputProps = {
  description?: string;
} & DateInputProps;

const FBDateInput = forwardRef<HTMLInputElement, FBDateInputProps>(
  ({ description, ...props }, ref) => {
    return (
      <div className="relative">
        <DateInput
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
        />
      </div>
    );
  }
);

export default FBDateInput;

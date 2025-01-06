import React from "react";
import { Button, ButtonProps } from "@mantine/core";
import classNames from "classnames";

interface ExtendedButtonProps
  extends Omit<ButtonProps, "color">,
    React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "primary";
}

const FBButton: React.FC<ExtendedButtonProps> = ({
  children,
  variant = "primary",
  className,
  ...props
}) => {
  const buttonStyles = classNames(className, {
    "hover:opacity-80 transition": true,
    "bg-[var(--primary-color)] text-white hover:bg-[var(--primary-color)]":
      variant === "primary",
    "bg-transparent border border-[var(--grey-color-500)] hover:bg-transparent text-[var(--grey-color-500)]":
      variant === "outline",
  });

  return (
    <Button className={buttonStyles} {...props}>
      {children}
    </Button>
  );
};

export default FBButton;

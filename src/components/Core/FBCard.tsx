import React, { memo, ReactNode } from "react";
import { useMediaQuery } from "react-responsive";

type FBCardProps = {
  children: ReactNode;
  className?: string;
  width?: number;
};

const FBCard: React.FC<FBCardProps> = memo(({ children, className, width }) => {
  const isLargeScreen = useMediaQuery({ minWidth: 992 });

  const cardStyles: React.CSSProperties = {
    width: "fit-content",
  };

  if (isLargeScreen && width) {
    cardStyles.width = `${width}px`;
  }

  return (
    <div
      style={cardStyles}
      className={`p-6 shadow bg-white rounded-md ${
        className ? className : ""
      } h-full`}
    >
      {children}
    </div>
  );
});

export default FBCard;

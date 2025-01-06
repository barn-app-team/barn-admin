import React from "react";
import FBCard from "./Core/FBCard";

import img from "../assets/empty-state-1.png";

type EmptyStateProps = {
  title: string;
};

const EmptyState: React.FC<EmptyStateProps> = ({ title }) => {
  return (
    <FBCard className="!w-full h-[calc(100vh_-_280px)]">
      <div className="flex flex-col justify-center items-center gap-4 h-full">
        <img src={img} alt="empty-state" className="w-[150px]" />
        <h2 className="font-bold text-2xl">{title}</h2>
      </div>
    </FBCard>
  );
};

export default EmptyState;

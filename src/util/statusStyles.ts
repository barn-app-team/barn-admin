export type Status = "active" | "inactive" | "pending" | string;

export const StatusStyles = (status: Status): string => {
  switch (status) {
    case "active":
    case "successful":
      return "bg-[#E7F6EC] text-[#036B26]";
    case "inactive":
    case "failed":
      return "bg-[#FBEAE9] text-[#9E0A05]";
    case "pending":
      return "bg-yellow-500 text-white";
    default:
      return "";
  }
};

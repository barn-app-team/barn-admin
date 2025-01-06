import { Loader } from "@mantine/core";

const Loading = () => {
  return (
    <div className="flex items-center justify-center h-[calc(100vh_-_200px)]">
      <Loader color="var(--primary-color)" size="xl" />
    </div>
  );
};

export default Loading;

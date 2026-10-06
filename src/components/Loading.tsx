import { Loader } from "@mantine/core";

const Loading = () => {
  return (
    <div className="flex h-[calc(100vh_-_200px)] items-center justify-center">
      <Loader color="var(--primary-color)" size="xl" />
    </div>
  );
};

export default Loading;

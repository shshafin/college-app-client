import { ReactNode } from "react";

const layout = ({
  children,
  recentPosts,
}: {
  children: ReactNode;
  c: ReactNode;
}) => {
  return (
    <>
      {children}
      {c}
    </>
  );
};

export default layout;

import { ReactNode } from "react";

const layout = ({
  children,
  recentPosts,
}: {
  children: ReactNode;
  colleges: ReactNode;
}) => {
  return (
    <>
      {children}
      {colleges}
    </>
  );
};

export default layout;

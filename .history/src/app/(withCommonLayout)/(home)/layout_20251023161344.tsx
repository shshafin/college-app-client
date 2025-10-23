import { ReactNode } from "react";

const layout = ({
  children,
  recentPosts,
}: {
  children: ReactNode;
  colle: ReactNode;
}) => {
  return (
    <>
      {children}
      {colle}
    </>
  );
};

export default layout;

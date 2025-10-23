import { ReactNode } from "react";

const layout = ({
  children,
  recentPosts,
}: {
  children: ReactNode;
  college: ReactNode;
}) => {
  return (
    <>
      {children}
      {college}
    </>
  );
};

export default layout;

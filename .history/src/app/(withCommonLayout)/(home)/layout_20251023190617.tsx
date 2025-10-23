import { ReactNode } from "react";

const layout = ({
  children,
  colleges,
  galleries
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

import { ReactNode } from "react";

const layout = ({
  children,


}: {
  children: ReactNode;

  galleries: ReactNode;
}) => {
  return (
    <>
      {children}
    </>
  );
};

export default layout;

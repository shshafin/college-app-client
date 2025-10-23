import { ReactNode } from "react";

const layout = ({
  children,

  galleries,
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

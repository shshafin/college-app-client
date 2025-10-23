import { ReactNode } from "react";

const layout = ({
  children,
  colleges,
  galleries,
}: {
  children: ReactNode;

  galleries: ReactNode;
}) => {
  return (
    <>
      {children}
      {colleges}
      {galleries}
    </>
  );
};

export default layout;

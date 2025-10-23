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

      {galleries}
    </>
  );
};

export default layout;

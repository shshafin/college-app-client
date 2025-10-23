import { ReactNode } from "react";

const layout = ({
  children,
}: // colleges,
{
  children: ReactNode;
  // colleges: ReactNode;
}) => {
  return (
    <>
      {children}
      {/* {colleges} */}
    </>
  );
};

export default layout;

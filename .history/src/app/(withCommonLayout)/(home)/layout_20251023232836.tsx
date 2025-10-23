import { ReactNode } from "react";

const Layout = ({
  children,
  colleges,
  galleries,
  researchs,
  reviews,
}: {
  children: ReactNode;
  colleges: ReactNode;
  galleries: ReactNode;
  researchs: ReactNode;
  reviews: ReactNode;
}) => {
  return (
    <>
      {colleges}
      {galleries}
      {researchs}
      {reviews}
      {children}
    </>
  );
};

export default Layout;

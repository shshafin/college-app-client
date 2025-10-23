import { ReactNode } from "react";

const layout = ({
  children,
  galleries,
  researchs,
  reviews,
  colleges,
}: {
  children: ReactNode;
  galleries: ReactNode;
  researchs: ReactNode;
  reviews: ReactNode;
  colleges: ReactNode;
}) => {
  return (
    <>
      {children} {galleries} {researchs} {reviews} {colleges}
    </>
  );
};

export default layout;

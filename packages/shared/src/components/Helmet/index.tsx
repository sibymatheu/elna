import type { ReactElement } from "react";
import { Helmet } from "react-helmet";

export const HelmetWrapper: React.FC<{ children: ReactElement }> = ({
  children,
}) => {
  return <Helmet>{children}</Helmet>;
};

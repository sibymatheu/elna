import { useContext } from "react";
import { ProfileContext } from "../context/profile";

export const useProfileContext = () => {
  return useContext(ProfileContext);
};

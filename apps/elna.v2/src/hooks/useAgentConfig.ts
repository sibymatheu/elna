import { useWizard } from "@core/shared";
import { useParams } from "@tanstack/react-router";

export const useAgentConfig = () => {
  const { id } = useParams({ from: `/agent/$id` });
  const principal = id && id !== "new" ? id : undefined;
  const { data } = useWizard(principal);
  return {
    id: principal,
    isEditMode: !!principal,
    isTokenized: data && data.isTokenized,
    data,
  };
};

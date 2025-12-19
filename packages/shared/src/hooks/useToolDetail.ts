import { skipToken, useQuery } from "@tanstack/react-query";
import { DeveloperIDL, getDeveloperCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";

const fetchTool = async (
  id: string
): Promise<DeveloperIDL.DeveloperToolWithCreator | null> => {
  try {
    const obj = await getDeveloperCanister();
    const tools = await obj?.getTool(id);
    return tools;
  } catch {
    return null;
  }
};
export const useGetToolById = (id: string | undefined) => {
  const { data, isLoading } = useQuery({
    queryKey: [QueryKeys.DEVELOPER_TOOL, id],
    queryFn: id ? () => fetchTool(id) : skipToken,
  });

  return {
    data,
    isLoading,
  };
};

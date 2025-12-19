import { useQuery } from "@tanstack/react-query";
import { DeveloperIDL, getDeveloperCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";

const fetchApprovedTools = async (): Promise<
  Array<DeveloperIDL.DeveloperToolWithCreator>
> => {
  try {
    const obj = await getDeveloperCanister();
    const tools = await obj?.getApprovedTools();
    return tools;
  } catch {
    return [];
  }
};

const fetchUserTools = async (): Promise<
  Array<DeveloperIDL.DeveloperToolWithCreator>
> => {
  try {
    const obj = await getDeveloperCanister(!1);
    const tools = await obj?.getUserTools();
    return tools;
  } catch {
    return [];
  }
};

export const useDeveloperTools = (isPrivate: boolean = !1) => {
  const { data, isLoading } = useQuery({
    queryKey: [QueryKeys.DEVELOPER_TOOLS, isPrivate],
    queryFn: isPrivate ? () => fetchUserTools() : () => fetchApprovedTools(),
  });

  return {
    data,
    isLoading,
  };
};

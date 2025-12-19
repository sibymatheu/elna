import { getRagCanister } from "@core/canisters";
import { QueryKeys, type FileAttachment } from "@core/types";
import { skipToken, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { FILE_PREVIEW, type Extensions } from "../const/attachments";

const fetchAttachments = async (id: string): Promise<Array<string>> => {
  try {
    const obj = await getRagCanister();
    if (obj) {
      const files = await obj.get_db_file_names(id);
      return files.Ok ?? [];
    }
    return [];
  } catch {
    return [];
  }
};

export const useAgentFiles = (
  id: string | undefined
): { isLoading: boolean; data: Array<FileAttachment>; refetch: () => void } => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: [QueryKeys.ATTACHMENTS, id],
    enabled: !!id,
    queryFn: id ? () => fetchAttachments(id) : skipToken,
  });

  const files = useMemo(() => {
    if (!data || !data.length) {
      return [];
    }
    const formatted = data.map((fileName) => {
      const extension: Extensions = fileName
        .slice(fileName.lastIndexOf(".") + 1, fileName.length)
        .toLowerCase() as Extensions;
      const config = Object.prototype.hasOwnProperty.call(
        FILE_PREVIEW,
        extension
      )
        ? FILE_PREVIEW[extension]
        : FILE_PREVIEW["unknown"];
      return {
        name: fileName,
        extension,
        ...config,
      };
    });
    return formatted;
  }, [data]);

  return {
    data: files,
    isLoading,
    refetch,
  };
};

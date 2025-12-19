import { ENV } from "@core/env";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Document } from "@langchain/core/documents";
import { v4 as uuidv4 } from "uuid";
type useCreateIndexProps = {
  documents: Document[];
  index_name: string;
  file_name: string;
  token: string;
  total_files: number;
};

const OPTIMIZED_CHUNK_SIZE = 15;

type Options = {
  documents: Document[];
  session_id: string;
  index_name: string;
  file_name: string;
  chunk_index: number;
  total_chunks: number;
  total_files: number;
  token: string;
};

const useUpload = () =>
  useMutation({
    retry: 5,
    retryDelay: 2000,
    mutationFn: async (data: Options) => {
      await axios.post(`${ENV.EXTERNAL_SERVICE_BASE}/create-index`, data, {
        headers: {
          Authorization: `jwt ${data.token}`,
        },
      });
    },
  });

export const useKnoweldgeUploader = () => {
  const { mutateAsync: upload } = useUpload();
  const createBatches = (chunks: Document[]): Document[][] => {
    const chunkBatches: Document[][] = [];
    for (let i = 0; i < chunks.length; i += OPTIMIZED_CHUNK_SIZE) {
      chunkBatches.push(chunks.slice(i, i + OPTIMIZED_CHUNK_SIZE));
    }
    return chunkBatches;
  };

  return {
    mutationFn: async (payload: useCreateIndexProps) => {
      const { documents, token, index_name, file_name, total_files } = payload;
      const batches = createBatches(documents);
      const session_id = `${index_name}-attachments`;
      const batchPrmoise = batches.map((chunk, chunk_index) => {
        return upload({
          chunk_index,
          documents: chunk,
          file_name: file_name,
          index_name,
          session_id,
          total_chunks: batches.length,
          total_files,
          token,
        });
      });

      const res = await Promise.allSettled(batchPrmoise);
      if (res) {
        return null;
      }
      throw "Errro";
    },
  };
};

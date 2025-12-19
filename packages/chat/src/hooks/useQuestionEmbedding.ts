import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { EXTERNAL_SERVICE_URL } from "../const";

export const useCreatingQuestionEmbedding = () =>
  useMutation({
    mutationFn: (text: string) =>
      axios.post(`${EXTERNAL_SERVICE_URL}/create-embedding`, { text }),
  });

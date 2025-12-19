import { getActor } from "@core/utils";
import { RagIdl } from "../rag.canister";
import { ENV } from "@core/env";
export const getRagCanister = async (isAnnon: boolean = !0) =>
  await getActor<RagIdl._SERVICE>(ENV.RAG_CANISTER, RagIdl.factory, isAnnon);

// export const ragCanister = await getRagCanister(!1);

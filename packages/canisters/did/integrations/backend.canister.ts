import { getActor } from "@core/utils";
import { BackendIDL } from "../backend.canister";
import { ENV } from "@core/env";
export const getBackendCanister = async (isAnnon = !0) =>
  await getActor<BackendIDL._SERVICE>(
    ENV.BACKEND_CANISTER,
    BackendIDL.factory,
    isAnnon
  );

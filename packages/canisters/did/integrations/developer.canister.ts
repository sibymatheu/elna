import { getActor } from "@core/utils";
import { DeveloperIDL } from "../developers.canister";
import { ENV } from "@core/env";
export const getDeveloperCanister = async (isAnnon = !0) =>
  await getActor<DeveloperIDL._SERVICE>(
    ENV.DEVELOPER_CANISTER,
    DeveloperIDL.factory,
    isAnnon
  );

import { getActor } from "@core/utils";
import { WizardIDL } from "../wizard.canister";
import { ENV } from "@core/env";

export const getWizardCanister = async (isAnnon: boolean = !0) =>
  await getActor<WizardIDL._SERVICE>(
    ENV.WIZARD_CANISTER,
    WizardIDL.factory,
    isAnnon
  );

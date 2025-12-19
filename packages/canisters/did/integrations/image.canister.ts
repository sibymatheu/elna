import { getActor } from "@core/utils";
import { ImageIDL } from "../image.canister";
import { ENV } from "@core/env";
export const getImageCanister = async () =>
  await getActor<ImageIDL._SERVICE>(ENV.IMAGE_CANISTER, ImageIDL.factory);

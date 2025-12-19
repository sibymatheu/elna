import { IDL } from "@dfinity/candid";
import { Artemis } from "artemis-web3-adapter";

let instance: InstanceType<typeof Artemis> | null = null;

// Actor cache
const actorCache = new Map<string, any>();

export const getArtemis = () => {
  if (!instance) {
    instance = new Artemis();
  }
  return instance;
};

export const getActor = async <T>(
  canisterId: string,
  idlFactory: IDL.InterfaceFactory,
  isAnnon = true
): Promise<T | null> => {
  const cacheKey = `${canisterId}_${isAnnon ? "_anon" : "_signed"}`;

  if (actorCache.has(cacheKey)) {
    return actorCache.get(cacheKey) as T;
  }

  const obj = getArtemis();
  if (!obj.getCanisterActor) {
    return null;
  }

  try {
    const actor = await obj.getCanisterActor(canisterId, idlFactory, isAnnon);
    if (actor) {
      actorCache.set(cacheKey, actor);
      return actor as T;
    }
  } catch {
    return null;
  }

  return null;
};

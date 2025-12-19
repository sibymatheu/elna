import { AgentActions, type UtilityStateType } from "@core/types";
import { atom } from "jotai";

export const UtilityState = atom<UtilityStateType>({
  agentSelcted: "",
  actionSelected: AgentActions.none,
  agentName: "",
});

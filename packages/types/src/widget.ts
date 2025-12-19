export type ConfigType = {
  autoOpen: boolean;
  width: string;
  height: string;
  mode: WidgetTypes;
};

export type WidgetTypes = "Widget" | "Embedded";
export enum AgentActions {
  "delete" = "delete",
  "publish" = "publish",
  "unpublish" = "unpublish",
  "none" = "none",
}

export type UtilityStateType = {
  agentSelcted: string;
  actionSelected: AgentActions;
  agentName: string;
};

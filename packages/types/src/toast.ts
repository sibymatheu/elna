export type ToastOptionsConfig = {
  title: string;
  message: string;
  type?: ToastTypes;
};

export enum ToastTypes {
  "delete" = "delete",
  "update" = "update",
  "info" = "info",
  "error" = "error",
}

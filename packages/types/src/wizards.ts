import type { WizardIDL } from "@core/canisters";

export enum WizardSortOptions {
  "popularity" = "popularity",
  "updatedAt" = "updatedAt",
  "all" = "all",
  "createAt" = "createdAt",
}

export enum WizardFilterOptions {
  "user" = "user",
  "tokenized" = "tokenized",
  "all" = "all",
}

export type FormattedWizard = WizardIDL.WizardDetailsBasicWithCreatorName & {
  messagesReplied: bigint;
  modificationCount: bigint;
  uniqueUsers: bigint;
  isTokenized: boolean;
} & Pick<WizardIDL.WizardDetails, "visibility">;

export type GetWizardOptions = {
  sortBy: WizardSortOptions;
  filterBy?: WizardFilterOptions;
  usePlaceholderData?: boolean;
  userId?: string;
  query?: string;
};
export enum VisibilityOptions {
  "publicVisibility" = "publicVisibility",
  "privateVisibility" = "privateVisibility",
  "unlistedVisibility" = "unlistedVisibility",
}
export type WizardFormInputs = Omit<
  WizardIDL.WizardDetails,
  "id" | "visibility"
> &
  Partial<Pick<WizardIDL.WizardDetails, "id">> & {
    isCustomImage?: boolean;
    isEditMode: boolean;
    visibility: VisibilityOptions;
  };

export type VisibilityType = WizardIDL.WizardVisibility;

export type FileAttachment = {
  color: string;
  extension: string;
  icon: any;
  name: string;
};

export type AttachmentUploadStatus = {
  status: number;
  attempt: number;
};

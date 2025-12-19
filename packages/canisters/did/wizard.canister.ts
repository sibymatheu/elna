import type { Principal } from "@dfinity/principal";
import type { ActorMethod } from "@dfinity/agent";
import type { IDL } from "@dfinity/candid";

export namespace WizardIDL {
  export interface AIModelDetails {
    platform: string;
    apiKey: string;
    modelName: string;
  }
  export interface Analytics_V2_External {
    modificationCount: bigint;
    messagesReplied: bigint;
    uniqueUsers: bigint;
  }
  export type Error =
    | { UnableToUploadAvatar: null }
    | { PrincipalIdMissMatch: null }
    | { AgentNotFound: null }
    | { AgentIdExist: null }
    | { UserNotAuthorized: null };
  export interface InitialArgs {
    capCanisterId: Principal;
    owner: Principal;
    userManagementCanisterId: Principal;
    ragCanisterId: Principal;
    elnaImagesCanisterId: Principal;
  }
  export interface Response {
    status: bigint;
    message: string;
  }
  export type Result = { ok: string } | { err: Error };
  export type Result_1 = { ok: string } | { err: TransferOwnershipError };
  export type Time = bigint;
  export type TransferOwnershipError =
    | { AgentNotFound: null }
    | { UserNotAuthorized: null };
  export interface WizardDetails {
    id: string;
    isPublished: boolean;
    userId: string;
    name: string;
    biography: string;
    greeting: string;
    description: string;
    summary: [] | [string];
    modelDetails: [] | [AIModelDetails];
    visibility: WizardVisibility;
    avatar: string;
  }
  export interface WizardDetailsBasicWithCreatorName {
    id: string;
    isPublished: boolean;
    tokenAddress: [] | [string];
    userId: string;
    name: string;
    createdAt: Time;
    biography: string;
    description: string;
    creatorName: string;
    updatedAt: Time;
    poolAddress: [] | [string];
    modelDetails: [] | [AIModelDetails];
    avatar: string;
  }
  export interface WizardDetailsV3 {
    id: string;
    isPublished: boolean;
    tokenAddress: [] | [string];
    userId: string;
    name: string;
    biography: string;
    greeting: string;
    description: string;
    summary: [] | [string];
    poolAddress: [] | [string];
    modelDetails: [] | [AIModelDetails];
    visibility: WizardVisibility;
    avatar: string;
  }
  export interface WizardDetailsWithTimeStamp {
    id: string;
    isPublished: boolean;
    userId: string;
    name: string;
    createdAt: Time;
    biography: string;
    greeting: string;
    description: string;
    summary: [] | [string];
    updatedAt: Time;
    modelDetails: [] | [AIModelDetails];
    visibility: WizardVisibility;
    avatar: string;
  }
  export interface WizardUpdateDetails {
    name: string;
    biography: string;
    greeting: string;
    description: string;
    visibility: WizardVisibility;
    avatar: string;
  }
  export type WizardVisibility =
    | { privateVisibility: null }
    | { publicVisibility: null }
    | { unlistedVisibility: null };
  export interface _SERVICE {
    addWizard: ActorMethod<[WizardDetails], Response>;
    addWizardLaunchpad: ActorMethod<[WizardDetailsV3], Result>;
    deleteWizard: ActorMethod<[string], Response>;
    getAllAnalytics: ActorMethod<[], Array<[string, Analytics_V2_External]>>;
    getAllWizards: ActorMethod<[], Array<WizardDetailsWithTimeStamp>>;
    getAnalytics: ActorMethod<[string], Analytics_V2_External>;
    getElnaBackendUri: ActorMethod<[], string>;
    getLaunchpadOwner: ActorMethod<[], string>;
    getPublicWizards: ActorMethod<[], Array<WizardDetailsBasicWithCreatorName>>;
    getUserWizards: ActorMethod<
      [string],
      Array<WizardDetailsBasicWithCreatorName>
    >;
    getWizard: ActorMethod<[string], [] | [WizardDetailsV3]>;
    getWizards: ActorMethod<[], Array<WizardDetailsBasicWithCreatorName>>;
    isWizardNameValid: ActorMethod<[string], boolean>;
    publishWizard: ActorMethod<[string], Response>;
    transferAgentOwnership: ActorMethod<
      [{ newPrincipal: Principal; agentId: string }],
      Result_1
    >;
    unpublishWizard: ActorMethod<[string], Response>;
    updateKnowledgeAnalytics: ActorMethod<[string], string>;
    updateLaunchpadOwner: ActorMethod<[Principal], string>;
    updateMessageAnalytics: ActorMethod<[string], undefined>;
    updateWizard: ActorMethod<
      [string, WizardUpdateDetails, [] | [AIModelDetails]],
      string
    >;
    updateWizardAdmin: ActorMethod<[string, string], string>;
    updateWizardLaunchpad: ActorMethod<
      [
        string,
        {
          tokenAddress: [] | [string];
          userId: string;
          agentId: string;
          poolAddress: [] | [string];
          modelDetails: [] | [AIModelDetails];
        },
      ],
      Result
    >;
  }
  export const factory: IDL.InterfaceFactory = ({ IDL }) => {
    const AIModelDetails = IDL.Record({
      platform: IDL.Text,
      apiKey: IDL.Text,
      modelName: IDL.Text,
    });
    const WizardVisibility = IDL.Variant({
      privateVisibility: IDL.Null,
      publicVisibility: IDL.Null,
      unlistedVisibility: IDL.Null,
    });
    const WizardDetails = IDL.Record({
      id: IDL.Text,
      isPublished: IDL.Bool,
      userId: IDL.Text,
      name: IDL.Text,
      biography: IDL.Text,
      greeting: IDL.Text,
      description: IDL.Text,
      summary: IDL.Opt(IDL.Text),
      modelDetails: IDL.Opt(AIModelDetails),
      visibility: WizardVisibility,
      avatar: IDL.Text,
    });
    const Response = IDL.Record({ status: IDL.Nat, message: IDL.Text });
    const WizardDetailsV3 = IDL.Record({
      id: IDL.Text,
      isPublished: IDL.Bool,
      tokenAddress: IDL.Opt(IDL.Text),
      userId: IDL.Text,
      name: IDL.Text,
      biography: IDL.Text,
      greeting: IDL.Text,
      description: IDL.Text,
      summary: IDL.Opt(IDL.Text),
      poolAddress: IDL.Opt(IDL.Text),
      modelDetails: IDL.Opt(AIModelDetails),
      visibility: WizardVisibility,
      avatar: IDL.Text,
    });
    const Error = IDL.Variant({
      UnableToUploadAvatar: IDL.Null,
      PrincipalIdMissMatch: IDL.Null,
      AgentNotFound: IDL.Null,
      AgentIdExist: IDL.Null,
      UserNotAuthorized: IDL.Null,
    });
    const Result = IDL.Variant({ ok: IDL.Text, err: Error });
    const Analytics_V2_External = IDL.Record({
      modificationCount: IDL.Nat,
      messagesReplied: IDL.Nat,
      uniqueUsers: IDL.Nat,
    });
    const Time = IDL.Int;
    const WizardDetailsWithTimeStamp = IDL.Record({
      id: IDL.Text,
      isPublished: IDL.Bool,
      userId: IDL.Text,
      name: IDL.Text,
      createdAt: Time,
      biography: IDL.Text,
      greeting: IDL.Text,
      description: IDL.Text,
      summary: IDL.Opt(IDL.Text),
      updatedAt: Time,
      modelDetails: IDL.Opt(AIModelDetails),
      visibility: WizardVisibility,
      avatar: IDL.Text,
    });
    const WizardDetailsBasicWithCreatorName = IDL.Record({
      id: IDL.Text,
      isPublished: IDL.Bool,
      tokenAddress: IDL.Opt(IDL.Text),
      userId: IDL.Text,
      name: IDL.Text,
      createdAt: Time,
      biography: IDL.Text,
      description: IDL.Text,
      creatorName: IDL.Text,
      updatedAt: Time,
      poolAddress: IDL.Opt(IDL.Text),
      modelDetails: IDL.Opt(AIModelDetails),
      avatar: IDL.Text,
    });
    const TransferOwnershipError = IDL.Variant({
      AgentNotFound: IDL.Null,
      UserNotAuthorized: IDL.Null,
    });
    const Result_1 = IDL.Variant({
      ok: IDL.Text,
      err: TransferOwnershipError,
    });
    const WizardUpdateDetails = IDL.Record({
      name: IDL.Text,
      biography: IDL.Text,
      greeting: IDL.Text,
      description: IDL.Text,
      visibility: WizardVisibility,
      avatar: IDL.Text,
    });
    return IDL.Service({
      addWizard: IDL.Func([WizardDetails], [Response], []),
      addWizardLaunchpad: IDL.Func([WizardDetailsV3], [Result], []),
      deleteWizard: IDL.Func([IDL.Text], [Response], []),
      getAllAnalytics: IDL.Func(
        [],
        [IDL.Vec(IDL.Tuple(IDL.Text, Analytics_V2_External))],
        ["query"]
      ),
      getAllWizards: IDL.Func([], [IDL.Vec(WizardDetailsWithTimeStamp)], []),
      getAnalytics: IDL.Func([IDL.Text], [Analytics_V2_External], ["query"]),
      getElnaBackendUri: IDL.Func([], [IDL.Text], ["query"]),
      getLaunchpadOwner: IDL.Func([], [IDL.Text], ["query"]),
      getPublicWizards: IDL.Func(
        [],
        [IDL.Vec(WizardDetailsBasicWithCreatorName)],
        []
      ),
      getUserWizards: IDL.Func(
        [IDL.Text],
        [IDL.Vec(WizardDetailsBasicWithCreatorName)],
        []
      ),
      getWizard: IDL.Func([IDL.Text], [IDL.Opt(WizardDetailsV3)], ["query"]),
      getWizards: IDL.Func(
        [],
        [IDL.Vec(WizardDetailsBasicWithCreatorName)],
        []
      ),
      isWizardNameValid: IDL.Func([IDL.Text], [IDL.Bool], ["query"]),
      publishWizard: IDL.Func([IDL.Text], [Response], []),
      transferAgentOwnership: IDL.Func(
        [IDL.Record({ newPrincipal: IDL.Principal, agentId: IDL.Text })],
        [Result_1],
        []
      ),
      unpublishWizard: IDL.Func([IDL.Text], [Response], []),
      updateKnowledgeAnalytics: IDL.Func([IDL.Text], [IDL.Text], []),
      updateLaunchpadOwner: IDL.Func([IDL.Principal], [IDL.Text], []),
      updateMessageAnalytics: IDL.Func([IDL.Text], [], []),
      updateWizard: IDL.Func(
        [IDL.Text, WizardUpdateDetails, IDL.Opt(AIModelDetails)],
        [IDL.Text],
        []
      ),
      updateWizardAdmin: IDL.Func([IDL.Text, IDL.Text], [IDL.Text], []),
      updateWizardLaunchpad: IDL.Func(
        [
          IDL.Text,
          IDL.Record({
            tokenAddress: IDL.Opt(IDL.Text),
            userId: IDL.Text,
            agentId: IDL.Text,
            poolAddress: IDL.Opt(IDL.Text),
            modelDetails: IDL.Opt(AIModelDetails),
          }),
        ],
        [Result],
        []
      ),
    });
  };
}

import type { Principal } from "@dfinity/principal";
import type { ActorMethod } from "@dfinity/agent";
import type { IDL } from "@dfinity/candid";
export namespace BackendIDL {
  export interface Developer {
    id: string;
    status: DeveloperStatus;
    principal: Principal;
    alias: string;
    email: string;
    github: string;
  }
  export interface DeveloperApproval {
    id: string;
    status: DeveloperApprovalStatus;
    principal: Principal;
    alias: string;
    description: string;
    email: string;
    github: string;
  }
  export type DeveloperApprovalStatus =
    | { pending: null }
    | { approved: null }
    | { rejected: null };
  export type DeveloperStatus = { disabled: null } | { approved: null };
  export interface UserProfile {
    bio: [] | [string];
    alias: string;
    xHandle: [] | [string];
  }
  export interface _SERVICE {
    addAdmin: ActorMethod<[Principal], string>;
    addUserProfile: ActorMethod<[UserProfile], string>;
    approvePendingDeveloper: ActorMethod<[string], string>;
    enableDeveloperAccess: ActorMethod<[string], string>;
    generateUserToken: ActorMethod<[], string>;
    getAllUserProfiles: ActorMethod<[], Array<[Principal, UserProfile]>>;
    getDevelopers: ActorMethod<[], Array<Developer>>;
    getPendingDevelopers: ActorMethod<[], Array<DeveloperApproval>>;
    getUserProfile: ActorMethod<[Principal], UserProfile>;
    getUserRequests: ActorMethod<[], Array<DeveloperApproval>>;
    getUserToken: ActorMethod<[Principal], string>;
    getWhitelistedUser: ActorMethod<[], Array<Principal>>;
    isDeveloper: ActorMethod<[], boolean>;
    isPrincipalAdmin: ActorMethod<[Principal], boolean>;
    isUserAdmin: ActorMethod<[], boolean>;
    rejectPendingDeveloper: ActorMethod<[string], string>;
    removeAdmin: ActorMethod<[Principal], string>;
    removeWhitelistedUser: ActorMethod<[Principal], string>;
    requestDeveloperAccess: ActorMethod<[DeveloperApproval], boolean>;
    revokeDeveloperAccess: ActorMethod<[string], string>;
    updateUserProfile: ActorMethod<[UserProfile], string>;
    whitelistUser: ActorMethod<[Principal], string>;
  }

  export const factory: IDL.InterfaceFactory = ({ IDL }) => {
    const UserProfile = IDL.Record({
      bio: IDL.Opt(IDL.Text),
      alias: IDL.Text,
      xHandle: IDL.Opt(IDL.Text),
    });
    const DeveloperStatus = IDL.Variant({
      disabled: IDL.Null,
      approved: IDL.Null,
    });
    const Developer = IDL.Record({
      id: IDL.Text,
      status: DeveloperStatus,
      principal: IDL.Principal,
      alias: IDL.Text,
      email: IDL.Text,
      github: IDL.Text,
    });
    const DeveloperApprovalStatus = IDL.Variant({
      pending: IDL.Null,
      approved: IDL.Null,
      rejected: IDL.Null,
    });
    const DeveloperApproval = IDL.Record({
      id: IDL.Text,
      status: DeveloperApprovalStatus,
      principal: IDL.Principal,
      alias: IDL.Text,
      description: IDL.Text,
      email: IDL.Text,
      github: IDL.Text,
    });
    return IDL.Service({
      addAdmin: IDL.Func([IDL.Principal], [IDL.Text], []),
      addUserProfile: IDL.Func([UserProfile], [IDL.Text], []),
      approvePendingDeveloper: IDL.Func([IDL.Text], [IDL.Text], []),
      enableDeveloperAccess: IDL.Func([IDL.Text], [IDL.Text], []),
      generateUserToken: IDL.Func([], [IDL.Text], []),
      getAllUserProfiles: IDL.Func(
        [],
        [IDL.Vec(IDL.Tuple(IDL.Principal, UserProfile))],
        ["query"]
      ),
      getDevelopers: IDL.Func([], [IDL.Vec(Developer)], ["query"]),
      getPendingDevelopers: IDL.Func([], [IDL.Vec(DeveloperApproval)], []),
      getUserProfile: IDL.Func([IDL.Principal], [UserProfile], ["query"]),
      getUserRequests: IDL.Func([], [IDL.Vec(DeveloperApproval)], ["query"]),
      getUserToken: IDL.Func([IDL.Principal], [IDL.Text], []),
      getWhitelistedUser: IDL.Func([], [IDL.Vec(IDL.Principal)], []),
      isDeveloper: IDL.Func([], [IDL.Bool], []),
      isPrincipalAdmin: IDL.Func([IDL.Principal], [IDL.Bool], ["query"]),
      isUserAdmin: IDL.Func([], [IDL.Bool], ["query"]),
      rejectPendingDeveloper: IDL.Func([IDL.Text], [IDL.Text], []),
      removeAdmin: IDL.Func([IDL.Principal], [IDL.Text], []),
      removeWhitelistedUser: IDL.Func([IDL.Principal], [IDL.Text], []),
      requestDeveloperAccess: IDL.Func([DeveloperApproval], [IDL.Bool], []),
      revokeDeveloperAccess: IDL.Func([IDL.Text], [IDL.Text], []),
      updateUserProfile: IDL.Func([UserProfile], [IDL.Text], []),
      whitelistUser: IDL.Func([IDL.Principal], [IDL.Text], []),
    });
  };
}

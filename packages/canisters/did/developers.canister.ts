import type { Principal } from "@dfinity/principal";
import type { ActorMethod } from "@dfinity/agent";
import type { IDL } from "@dfinity/candid";
export namespace DeveloperIDL {
  export interface DeveloperTool {
    id: string;
    status: DeveloperToolStatus;
    principal: Principal;
    icon: [] | [string];
    name: string;
    description: string;
    coverImage: [] | [string];
    presentationUrl: [] | [string];
    demoUrl: [] | [string];
    category: string;
    projectUrl: string;
  }
  export type DeveloperToolStatus =
    | { pending: null }
    | { disabled: null }
    | { approved: null }
    | { rejected: null };
  export interface DeveloperToolWithCreator {
    id: string;
    status: DeveloperToolStatus;
    creator: string;
    icon: [] | [string];
    name: string;
    description: string;
    coverImage: [] | [string];
    presentationUrl: [] | [string];
    demoUrl: [] | [string];
    category: string;
    projectUrl: string;
  }
  export interface InitialArgs {
    userManagementCanisterId: Principal;
  }
  export interface _SERVICE {
    approvePendingDeveloperTool: ActorMethod<[string], string>;
    getApprovedTools: ActorMethod<[], Array<DeveloperToolWithCreator>>;
    getTool: ActorMethod<[string], DeveloperToolWithCreator>;
    getTools: ActorMethod<[], Array<DeveloperTool>>;
    getUserTools: ActorMethod<[], Array<DeveloperTool>>;
    rejectDeveloperTool: ActorMethod<[string], string>;
    requestToolSubmission: ActorMethod<[DeveloperTool], boolean>;
  }

  export const factory: IDL.InterfaceFactory = ({ IDL }) => {
    const DeveloperToolStatus = IDL.Variant({
      pending: IDL.Null,
      disabled: IDL.Null,
      approved: IDL.Null,
      rejected: IDL.Null,
    });
    const DeveloperToolWithCreator = IDL.Record({
      id: IDL.Text,
      status: DeveloperToolStatus,
      creator: IDL.Text,
      icon: IDL.Opt(IDL.Text),
      name: IDL.Text,
      description: IDL.Text,
      coverImage: IDL.Opt(IDL.Text),
      presentationUrl: IDL.Opt(IDL.Text),
      demoUrl: IDL.Opt(IDL.Text),
      category: IDL.Text,
      projectUrl: IDL.Text,
    });
    const DeveloperTool = IDL.Record({
      id: IDL.Text,
      status: DeveloperToolStatus,
      principal: IDL.Principal,
      icon: IDL.Opt(IDL.Text),
      name: IDL.Text,
      description: IDL.Text,
      coverImage: IDL.Opt(IDL.Text),
      presentationUrl: IDL.Opt(IDL.Text),
      demoUrl: IDL.Opt(IDL.Text),
      category: IDL.Text,
      projectUrl: IDL.Text,
    });
    return IDL.Service({
      approvePendingDeveloperTool: IDL.Func([IDL.Text], [IDL.Text], []),
      getApprovedTools: IDL.Func([], [IDL.Vec(DeveloperToolWithCreator)], []),
      getTool: IDL.Func([IDL.Text], [DeveloperToolWithCreator], []),
      getTools: IDL.Func([], [IDL.Vec(DeveloperTool)], []),
      getUserTools: IDL.Func([], [IDL.Vec(DeveloperTool)], ["query"]),
      rejectDeveloperTool: IDL.Func([IDL.Text], [IDL.Text], []),
      requestToolSubmission: IDL.Func([DeveloperTool], [IDL.Bool], []),
    });
  };
}

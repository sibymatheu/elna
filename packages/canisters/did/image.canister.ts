import type { Principal } from "@dfinity/principal";
import type { ActorMethod } from "@dfinity/agent";
import type { IDL } from "@dfinity/candid";

export namespace ImageIDL {
  export interface Asset {
    asset: string;
    owner: Principal;
    file_name: string;
  }
  export type Error =
    | { UnableToReadLastId: null }
    | { NotFound: null }
    | { Unauthorized: null }
    | { UnableToDelete: null }
    | { UnableToUpdate: null }
    | { UploaderMismatch: null };
  export interface LogEntry {
    function_name: string;
    timestamp: bigint;
    caller: Principal;
    total_cycles: bigint;
  }
  export type Result = { Ok: string } | { Err: Error };
  export type Result_1 = { Ok: Array<[string, Asset]> } | { Err: Error };
  export type Result_2 = { Ok: bigint } | { Err: Error };
  export interface _SERVICE {
    add_asset: ActorMethod<[Asset, [] | [string]], Result>;
    delete_asset: ActorMethod<[string], Result>;
    get_all_assets: ActorMethod<[], Result_1>;
    get_asset: ActorMethod<[string], [] | [Asset]>;
    get_assets_length: ActorMethod<[], Result_2>;
    get_last_id: ActorMethod<[], Result>;
    get_logs: ActorMethod<[], Array<LogEntry>>;
    get_owner: ActorMethod<[], string>;
    set_last_id: ActorMethod<[string], Result>;
  }
  export const factory: IDL.InterfaceFactory = ({ IDL }) => {
    const Asset = IDL.Record({
      asset: IDL.Text,
      owner: IDL.Principal,
      file_name: IDL.Text,
    });
    const Error = IDL.Variant({
      UnableToReadLastId: IDL.Null,
      NotFound: IDL.Null,
      Unauthorized: IDL.Null,
      UnableToDelete: IDL.Null,
      UnableToUpdate: IDL.Null,
      UploaderMismatch: IDL.Null,
    });
    const Result = IDL.Variant({ Ok: IDL.Text, Err: Error });
    const Result_1 = IDL.Variant({
      Ok: IDL.Vec(IDL.Tuple(IDL.Text, Asset)),
      Err: Error,
    });
    const Result_2 = IDL.Variant({ Ok: IDL.Nat64, Err: Error });
    const LogEntry = IDL.Record({
      function_name: IDL.Text,
      timestamp: IDL.Nat64,
      caller: IDL.Principal,
      total_cycles: IDL.Nat64,
    });
    return IDL.Service({
      add_asset: IDL.Func([Asset, IDL.Opt(IDL.Text)], [Result], []),
      delete_asset: IDL.Func([IDL.Text], [Result], []),
      get_all_assets: IDL.Func([], [Result_1], ["query"]),
      get_asset: IDL.Func([IDL.Text], [IDL.Opt(Asset)], ["query"]),
      get_assets_length: IDL.Func([], [Result_2], ["query"]),
      get_last_id: IDL.Func([], [Result], ["query"]),
      get_logs: IDL.Func([], [IDL.Vec(LogEntry)], ["query"]),
      get_owner: IDL.Func([], [IDL.Text], ["query"]),
      set_last_id: IDL.Func([IDL.Text], [Result], []),
    });
  };
}

import type { Principal } from "@dfinity/principal";
import type { ActorMethod } from "@dfinity/agent";
import type { IDL } from "@dfinity/candid";
export namespace RagIdl {
  export interface Body {
    response: string;
  }
  export type DetailValue =
    | { I64: bigint }
    | { U64: bigint }
    | { Vec: Array<DetailValue> }
    | { Slice: Uint8Array | number[] }
    | { Text: string }
    | { True: null }
    | { False: null }
    | { Float: number }
    | { Principal: Principal };
  export interface Envs {
    external_service_url: string;
    wizard_details_canister_id: string;
    cap_canister_id: string;
    vectordb_canister_id: string;
    embedding_model_canister_id: string;
  }
  export type Error =
    | { CantParseHost: null }
    | { BodyNonSerializable: null }
    | { ParseError: null }
    | { HttpError: string };
  export interface History {
    content: string;
    role: Roles;
  }
  export interface HttpHeader {
    value: string;
    name: string;
  }
  export interface HttpResponse {
    status: bigint;
    body: Uint8Array | number[];
    headers: Array<HttpHeader>;
  }
  export type RejectionCode =
    | { NoError: null }
    | { CanisterError: null }
    | { SysTransient: null }
    | { DestinationInvalid: null }
    | { Unknown: null }
    | { SysFatal: null }
    | { CanisterReject: null };
  export interface Response {
    body: Body;
    statusCode: number;
  }
  export type Result = { Ok: string } | { Err: [RejectionCode, string] };
  export type Result_1 = { Ok: Response } | { Err: Error };
  export type Result_2 =
    | { Ok: Array<string> }
    | { Err: [RejectionCode, string, string] };
  export type Result_3 = { Ok: Array<[History, History]> } | { Err: Error };
  export type Result_4 = { Ok: null } | { Err: [RejectionCode, string] };
  export type Roles = { System: null } | { User: null } | { Assistant: null };
  export interface TransformArgs {
    context: Uint8Array | number[];
    response: HttpResponse;
  }
  export interface _SERVICE {
    build_index: ActorMethod<[string], Result>;
    chat: ActorMethod<
      [string, string, [] | [Array<number>], string, boolean],
      Result_1
    >;
    cleanup_stale_sessions: ActorMethod<[bigint], bigint>;
    create_collection: ActorMethod<[string, bigint], Result>;
    create_index: ActorMethod<
      [string, bigint, Array<string>, Array<Array<number>>, string],
      Result
    >;
    delete_collection_from_db: ActorMethod<[string], Result>;
    delete_history: ActorMethod<[string], undefined>;
    embedding_model: ActorMethod<[string], Array<number>>;
    force_cleanup_session: ActorMethod<[string], boolean>;
    get_db_file_names: ActorMethod<[string], Result_2>;
    get_history: ActorMethod<[string], Result_3>;
    get_session_status: ActorMethod<[string], [] | [string]>;
    insert_batch_with_state_management: ActorMethod<
      [
        string,
        string,
        Array<string>,
        Array<Array<number>>,
        string,
        bigint,
        bigint,
        bigint,
      ],
      Result
    >;
    insert_data: ActorMethod<
      [string, Array<string>, Array<Array<number>>, string],
      Result
    >;
    list_active_sessions: ActorMethod<[], Array<string>>;
    log: ActorMethod<
      [Principal, string, Array<[string, DetailValue]>],
      Result_4
    >;
    search: ActorMethod<[string, Array<number>, number], Result>;
    test: ActorMethod<[string], Result_4>;
    transform: ActorMethod<[TransformArgs], HttpResponse>;
  }

  export const factory: IDL.InterfaceFactory = ({ IDL }) => {
    const DetailValue = IDL.Rec();
    const RejectionCode = IDL.Variant({
      NoError: IDL.Null,
      CanisterError: IDL.Null,
      SysTransient: IDL.Null,
      DestinationInvalid: IDL.Null,
      Unknown: IDL.Null,
      SysFatal: IDL.Null,
      CanisterReject: IDL.Null,
    });
    const Result = IDL.Variant({
      Ok: IDL.Text,
      Err: IDL.Tuple(RejectionCode, IDL.Text),
    });
    const Body = IDL.Record({ response: IDL.Text });
    const Response = IDL.Record({ body: Body, statusCode: IDL.Nat16 });
    const Error = IDL.Variant({
      CantParseHost: IDL.Null,
      BodyNonSerializable: IDL.Null,
      ParseError: IDL.Null,
      HttpError: IDL.Text,
    });
    const Result_1 = IDL.Variant({ Ok: Response, Err: Error });
    const Result_2 = IDL.Variant({
      Ok: IDL.Vec(IDL.Text),
      Err: IDL.Tuple(RejectionCode, IDL.Text, IDL.Text),
    });
    const Roles = IDL.Variant({
      System: IDL.Null,
      User: IDL.Null,
      Assistant: IDL.Null,
    });
    const History = IDL.Record({ content: IDL.Text, role: Roles });
    const Result_3 = IDL.Variant({
      Ok: IDL.Vec(IDL.Tuple(History, History)),
      Err: Error,
    });
    DetailValue.fill(
      IDL.Variant({
        I64: IDL.Int64,
        U64: IDL.Nat64,
        Vec: IDL.Vec(DetailValue),
        Slice: IDL.Vec(IDL.Nat8),
        Text: IDL.Text,
        True: IDL.Null,
        False: IDL.Null,
        Float: IDL.Float64,
        Principal: IDL.Principal,
      })
    );
    const Result_4 = IDL.Variant({
      Ok: IDL.Null,
      Err: IDL.Tuple(RejectionCode, IDL.Text),
    });
    const HttpHeader = IDL.Record({ value: IDL.Text, name: IDL.Text });
    const HttpResponse = IDL.Record({
      status: IDL.Nat,
      body: IDL.Vec(IDL.Nat8),
      headers: IDL.Vec(HttpHeader),
    });
    const TransformArgs = IDL.Record({
      context: IDL.Vec(IDL.Nat8),
      response: HttpResponse,
    });
    return IDL.Service({
      build_index: IDL.Func([IDL.Text], [Result], []),
      chat: IDL.Func(
        [IDL.Text, IDL.Text, IDL.Opt(IDL.Vec(IDL.Float32)), IDL.Text, IDL.Bool],
        [Result_1],
        []
      ),
      cleanup_stale_sessions: IDL.Func([IDL.Nat64], [IDL.Nat64], []),
      create_collection: IDL.Func([IDL.Text, IDL.Nat64], [Result], []),
      create_index: IDL.Func(
        [
          IDL.Text,
          IDL.Nat64,
          IDL.Vec(IDL.Text),
          IDL.Vec(IDL.Vec(IDL.Float32)),
          IDL.Text,
        ],
        [Result],
        []
      ),
      delete_collection_from_db: IDL.Func([IDL.Text], [Result], []),
      delete_history: IDL.Func([IDL.Text], [], []),
      embedding_model: IDL.Func([IDL.Text], [IDL.Vec(IDL.Float32)], []),
      force_cleanup_session: IDL.Func([IDL.Text], [IDL.Bool], []),
      get_db_file_names: IDL.Func([IDL.Text], [Result_2], []),
      get_history: IDL.Func([IDL.Text], [Result_3], ["query"]),
      get_session_status: IDL.Func([IDL.Text], [IDL.Opt(IDL.Text)], ["query"]),
      insert_batch_with_state_management: IDL.Func(
        [
          IDL.Text,
          IDL.Text,
          IDL.Vec(IDL.Text),
          IDL.Vec(IDL.Vec(IDL.Float32)),
          IDL.Text,
          IDL.Nat64,
          IDL.Nat64,
          IDL.Nat64,
        ],
        [Result],
        []
      ),
      insert_data: IDL.Func(
        [IDL.Text, IDL.Vec(IDL.Text), IDL.Vec(IDL.Vec(IDL.Float32)), IDL.Text],
        [Result],
        []
      ),
      list_active_sessions: IDL.Func([], [IDL.Vec(IDL.Text)], ["query"]),
      log: IDL.Func(
        [IDL.Principal, IDL.Text, IDL.Vec(IDL.Tuple(IDL.Text, DetailValue))],
        [Result_4],
        []
      ),
      search: IDL.Func(
        [IDL.Text, IDL.Vec(IDL.Float32), IDL.Int32],
        [Result],
        []
      ),
      test: IDL.Func([IDL.Text], [Result_4], []),
      transform: IDL.Func([TransformArgs], [HttpResponse], ["query"]),
    });
  };
}

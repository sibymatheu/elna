import { useAtom } from "jotai";
import { UtilityState } from "../state/utility";
import { AgentActions, QueryKeys, ToastTypes } from "@core/types";
import { getWizardCanister, WizardIDL } from "@core/canisters";
import { useToast } from "./useToast";
import { useQueryClient } from "@tanstack/react-query";

interface DeleteResponse {
  status?: number;
  message?: string;
}

export const useProfileActions = (id?: string) => {
  const queryClient = useQueryClient();
  const [{ actionSelected, agentSelcted }, set] = useAtom(UtilityState);
  const { showToast } = useToast();

  const onClickDelete = () => {
    if (id) {
      set((prev) => ({
        ...prev,
        agentSelcted: id,
        actionSelected: AgentActions.delete,
      }));
    }
  };

  const clear = () => {
    set((prev) => ({
      ...prev,
      agentSelcted: "",
      actionSelected: AgentActions.none,
    }));
  };

  const onChangeStatus = (isPublish: boolean = true) => {
    if (id) {
      set((prev) => ({
        ...prev,
        agentSelcted: id,
        actionSelected: isPublish
          ? AgentActions.publish
          : AgentActions.unpublish,
      }));
    }
  };

  const deleteAgent = async () => {
    try {
      const obj = await getWizardCanister(false);
      if (!obj) {
        throw new Error("Wizard canister not available");
      }

      const res: DeleteResponse = await obj.deleteWizard(agentSelcted);
      if (res && Number(res.status) === 200) {
        handleDeleteSuccess();
        clear();
      } else {
        handleDeleteError(res);
        clear();
      }
    } catch (error) {
      handleUnexpectedError(error);
      clear();
    }
  };

  const handleDeleteSuccess = () => {
    showToast({
      title: "",
      message: "Agent deleted successfully",
      type: ToastTypes.delete,
    });

    queryClient.setQueryData(
      [QueryKeys.WIZARDS, !1],
      (oldData: Array<WizardIDL.WizardDetailsBasicWithCreatorName>) => {
        return (oldData ?? []).filter((item) => item.id !== agentSelcted);
      }
    );
  };

  const handleDeleteError = (res?: DeleteResponse) => {
    const message = res?.message ?? "Unable to delete agent";
    showToast({
      title: "Error",
      message,
      type: ToastTypes.delete,
    });
  };

  const handleUnexpectedError = (error: unknown) => {
    const message =
      error instanceof Error && error.message
        ? error.message
        : "Unexpected error occurred";
    showToast({
      title: "Error",
      message,
      type: ToastTypes.delete,
    });
  };

  const updateAgentStatus = async () => {
    try {
      const obj = await getWizardCanister(false);
      if (!obj) {
        throw new Error("Wizard canister not available");
      }

      const response =
        await obj[
          actionSelected === AgentActions.publish
            ? "publishWizard"
            : "unpublishWizard"
        ](agentSelcted);

      if (response && Number(response.status) === 200) {
        showToast({
          title: "Agent update",
          message: response.message ?? "Agent status updated successfully",
          type: ToastTypes.update,
        });

        queryClient.setQueryData(
          [QueryKeys.WIZARDS, !1],
          (oldData: Array<WizardIDL.WizardDetailsBasicWithCreatorName>) => {
            return (oldData ?? []).map((item) => {
              return {
                ...item,
                isPublished: actionSelected === AgentActions.publish ? !0 : !1,
              };
            });
          }
        );

        queryClient.setQueryData(
          [QueryKeys.WIZARD_DETAIL, agentSelcted],
          (oldData: Array<WizardIDL.WizardDetailsBasicWithCreatorName>) => {
            return {
              ...oldData,
              isPublished: actionSelected === AgentActions.publish ? !0 : !1,
            };
          }
        );

        clear();
      } else {
        throw "Failed to update agent status";
      }
    } catch (e) {
      clear();
      const message = e && e instanceof Error ? e.message : "";
      showToast({
        title: "Agent update",
        message: message ?? "Failed to update agent status",
        type: ToastTypes.delete,
      });
    }
  };
  return {
    actionSelected,
    agentSelcted,
    onClickDelete,
    onChangeStatus,
    clear,
    deleteAgent,
    updateAgentStatus,
  };
};

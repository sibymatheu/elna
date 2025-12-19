import { useProfileActions, ConfirmBox, useWizard } from "@core/shared";
import { AgentActions } from "@core/types";

export const ProfileActions = () => {
  const {
    agentSelcted,
    actionSelected,
    clear,
    deleteAgent,
    updateAgentStatus,
  } = useProfileActions();
  const { data } = useWizard(agentSelcted);

  return (
    <>
      {agentSelcted && (
        <>
          {actionSelected === AgentActions.delete && (
            <>
              <ConfirmBox
                title="Delete agent"
                confirmLabel="Delete"
                isOpen={true}
                message={`Are you sure you want to delete "${data?.name ?? ""}"`}
                onClose={clear}
                onConfirm={deleteAgent}
              />
            </>
          )}

          {actionSelected === AgentActions.publish && (
            <>
              <ConfirmBox
                title="Publish agent"
                confirmLabel="Publish"
                isOpen={true}
                onClose={clear}
                onConfirm={updateAgentStatus}
                message={`Are you sure you want to publish "${data?.name}"`}
              />
            </>
          )}
          {actionSelected === AgentActions.unpublish && (
            <>
              <ConfirmBox
                title="Unpublish agent"
                confirmLabel="Unpublish"
                isOpen={true}
                onClose={clear}
                onConfirm={updateAgentStatus}
                message={`Are you sure you want to unpublish "${data?.name}"`}
              />
            </>
          )}
        </>
      )}
    </>
  );
};

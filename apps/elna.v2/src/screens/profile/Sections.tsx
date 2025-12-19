import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { UserAgents } from "./UserAgents";
import { useProfileContext } from "../../hooks/useProfileContext";
import { MyProfile } from "./MyProfile";
import { ToolsPage } from "./Tools";

export const ProfileSections: React.FC = () => {
  const { isOwner } = useProfileContext();

  return (
    <Tabs w="100%">
      <TabList>
        {isOwner && (
          <>
            <Tab>Profile</Tab>
            <Tab>Tools</Tab>
          </>
        )}
        <Tab>Agents</Tab>
      </TabList>
      <TabPanels>
        {isOwner && (
          <TabPanel>
            <MyProfile />
          </TabPanel>
        )}
        {isOwner && (
          <TabPanel>
            <ToolsPage />
          </TabPanel>
        )}
        <TabPanel>
          <UserAgents />
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

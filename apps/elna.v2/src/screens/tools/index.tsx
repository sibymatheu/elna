import { Box } from "@chakra-ui/react";
import { AuthGuard, PageBanner } from "@core/shared";
import { FaStore } from "react-icons/fa";
import { ToolsSection } from "./Tools";
export const Tools: React.FC = () => {
  return (
    <Box w="100%">
      <Box pb={6}>
        <PageBanner
          title="Tools Marketplace"
          description="Get started on creating an engaging agent with a pre-made template."
          icon={FaStore}
        />
      </Box>
      <AuthGuard>
        <ToolsSection />
      </AuthGuard>
    </Box>
  );
};

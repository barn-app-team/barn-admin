import { ScrollArea, Tabs } from "@mantine/core";
import { useState } from "react";

import AppSettings from "../components/Settings/AppSettings";
import ChangePassword from "../components/Settings/ChangePassword";

const Settings = () => {
  const [activeTab, setActiveTab] = useState<string | null>("first");

  const tabItems = [
    { value: "first", label: "App Settings" },
    { value: "second", label: "Change Password" },
  ];

  return (
    <div>
      <Tabs value={activeTab} onTabChange={setActiveTab}>
        <ScrollArea>
          <Tabs.List className="w-fit border rounded-lg bg-white overflow-hidden mb-6">
            {tabItems.map((tabItem, index) => (
              <Tabs.Tab
                key={tabItem.value}
                value={tabItem.value}
                className={`${
                  activeTab === tabItem.value
                    ? "!text-[#344054] !bg-[#E4E7EC] font-semibold"
                    : "text-[#98A2B3]"
                } font-medium rounded-none py-4 ${
                  index !== tabItems.length - 1 ? "border-r-[#E4E7EC]" : ""
                }`}
                style={{
                  borderRight:
                    index !== tabItems.length - 1
                      ? "solid 2px #E4E7EC"
                      : "none",
                }}
              >
                {tabItem.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </ScrollArea>

        <Tabs.Panel value="first">
          <AppSettings />
        </Tabs.Panel>

        <Tabs.Panel value="second">
          <ChangePassword />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
};

export default Settings;

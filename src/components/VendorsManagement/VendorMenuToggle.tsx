import { Menu } from "@mantine/core";
import { IconDotsVertical } from "@tabler/icons-react";
import { DeleteIcon, EditIcon, ViewIcon } from "../CustomIcons";

const VendorMenuToggle = () => {
  return (
    <Menu
      shadow="md"
      width={200}
      styles={{
        itemIcon: {
          marginRight: "1.5rem",
        },
        dropdown: {
          borderRadius: "10px",
        },
      }}
    >
      <Menu.Target>
        <button className="block p-1 rounded-lg border">
          <IconDotsVertical stroke={1.5} />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item className="text-[#101928] font-semibold" icon={<ViewIcon />}>
          View
        </Menu.Item>
        <Menu.Item className="text-[#101928] font-semibold" icon={<EditIcon />}>
          Edit
        </Menu.Item>
        <Menu.Item
          className="text-[#101928] font-semibold"
          icon={<DeleteIcon />}
        >
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default VendorMenuToggle;

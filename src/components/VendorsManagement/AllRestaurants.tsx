import { Avatar } from "@mantine/core";
import VendorMenuToggle from "./VendorMenuToggle";
import TableLayout from "../TableLayout";

const AllRestaurants = () => {
  const tableHeads = ["Name", "Location", "Email", "vendor", "Status"];

  const th = (
    <tr>
      {tableHeads.map((head, index) => (
        <th key={index} className="table-head">
          {head}
        </th>
      ))}
      <th></th>
    </tr>
  );

  const menu = [
    {
      name: "GreenVita Torff",
      location: "Ilorin",
      email: "hekdfisher@email.com",
      vendor_name: "Emery Torff",
      status: "active",
    },
    {
      name: "GreenVita Torff",
      location: "Ilorin",
      email: "hekdfisher@email.com",
      vendor_name: "Emery Torff",
      status: "deactivated",
    },
    {
      name: "GreenVita Torff",
      location: "Ilorin",
      email: "hekdfisher@email.com",
      vendor_name: "Emery Torff",
      status: "frozen",
    },
    {
      name: "GreenVita Torff",
      location: "Ilorin",
      email: "hekdfisher@email.com",
      vendor_name: "Emery Torff",
      status: "active",
    },
  ];

  const rows = menu.map(
    ({ name, location, vendor_name, email, status }, index) => (
      <tr key={index}>
        <td className="text-[#344054]">{name}</td>
        <td className="text-[#344054]">{location}</td>
        <td className="text-[#344054]">{email}</td>

        <td className="flex items-center gap-4">
          <Avatar
            radius="xl"
            src={""}
            styles={{
              placeholder: {
                color: "#F56630",
                backgroundColor: "#FFECE5",
              },
            }}
          >
            {vendor_name.slice(0, 1)}
          </Avatar>

          <span>{vendor_name}</span>
        </td>
        <td>
          <span
            className={`${
              status === "active"
                ? "bg-[#E7F6EC] text-[#036B26]"
                : status === "frozen"
                ? "bg-[#E3EFFC] text-[#04326B]"
                : "bg-[#FBEAE9] text-[#9E0A05]"
            } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium capitalize`}
          >
            {status}
          </span>
        </td>
        <td>
          <VendorMenuToggle />
        </td>
      </tr>
    )
  );

  return (
    <div>
      <TableLayout th={th} rows={rows} />
    </div>
  );
};

export default AllRestaurants;

// import { Button, Menu, Text, rem } from "@mantine/core";
// import { IconMessageCircle, IconPhoto, IconSearch } from "@tabler/icons-react";

// function MenuToggle() {
//   return (
//     <Menu shadow="md" width={200}>
//       <Menu.Target>
//         <Button>Toggle menu</Button>
//       </Menu.Target>

//       <Menu.Dropdown>
//         <Menu.Item
//           icon={
//             <IconMessageCircle style={{ width: rem(14), height: rem(14) }} />
//           }
//         >
//           Messages
//         </Menu.Item>
//         <Menu.Item
//           icon={<IconPhoto style={{ width: rem(14), height: rem(14) }} />}
//         >
//           Gallery
//         </Menu.Item>
//         <Menu.Item
//           icon={<IconSearch style={{ width: rem(14), height: rem(14) }} />}
//           rightSection={
//             <Text size="xs" c="dimmed">
//               ⌘K
//             </Text>
//           }
//         >
//           Search
//         </Menu.Item>
//       </Menu.Dropdown>
//     </Menu>
//   );
// }

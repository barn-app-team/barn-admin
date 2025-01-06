import { Avatar } from "@mantine/core";
import VendorMenuToggle from "./VendorMenuToggle";
import TableLayout from "../TableLayout";

const AllVendors = () => {
  const tableHeads = [
    "Name",
    "Email",
    "Joined Date",
    "User Type",
    "Phone Number",
    "Date of Birth",
  ];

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

  const vendors = [
    {
      name: "Emery Torff",
      email: "thekdfisher@email.com",
      joinedDate: "2023-04-12T09:32:00",
      phoneNumber: "+2348153537619",
      type: "vendor",
      dateOfBirth: "1990-01-01",
    },
    {
      name: "Emery Torff",
      email: "thekdfisher@email.com",
      joinedDate: "2023-04-12T09:32:00",
      phoneNumber: "+2348153537619",
      type: "vendor",
      dateOfBirth: "1990-01-01",
    },
    {
      name: "Emery Torff",
      email: "thekdfisher@email.com",
      joinedDate: "2023-04-12T09:32:00",
      phoneNumber: "+2348153537619",
      type: "vendor",
      dateOfBirth: "1990-01-01",
    },
  ];

  const rows = vendors.map(
    ({ name, email, joinedDate, phoneNumber, type, dateOfBirth }, index) => (
      <tr key={index}>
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
            {name.slice(0, 1)}
          </Avatar>

          <span>{name}</span>
        </td>

        <td className="text-[#344054]">{email}</td>

        <td>
          <span className="text-[#344054]">
            {new Date(joinedDate).toLocaleString("en-US", {
              
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </span>
        </td>

        <td>
          <span className="bg-[#FFECE5] text-[#AD3307] font-semibold p-3 rounded-full h-[30px] w-[30px] flex items-center">
            {type}
          </span>
        </td>

        <td className="text-[#344054]">{phoneNumber}</td>

        <td className="text-[#344054]">{dateOfBirth}</td>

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

export default AllVendors;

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

import { Input } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import TableLayout from "../components/TableLayout";
import FBButton from "../components/Utilities/FBButton";
import VendorMenuToggle from "../components/VendorsManagement/VendorMenuToggle";

const Locations = () => {
  const th = (
    <tr>
      <th>City</th>
      <th>Radius</th>
      <th>Status</th>
      <th></th>
    </tr>
  );

  const locations = [
    {
      city: "Abuja",
      radius: "50meters",
      status: "active",
    },
    {
      city: "Abuja",
      radius: "50meters",
      status: "active",
    },
    {
      city: "Abuja",
      radius: "50meters",
      status: "inactive",
    },
  ];

  const rows = locations.map(({ city, radius, status }, index) => (
    <tr key={index}>
      <td className="text-[#344054]">{city}</td>
      <td className="text-[#344054]">{radius}</td>
      <td>
        <span
          className={`${
            status === "active"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#FBEAE9] text-[#9E0A05]"
          } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium capitalize`}
        >
          {status}
        </span>
      </td>
      <td className="flex justify-end">
        <VendorMenuToggle />
      </td>
    </tr>
  ));

  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Locations</h3>
        <div className="flex items-center gap-4">
          <Input
            icon={<IconSearch stroke={2} color="#98A2B3" size={20} />}
            styles={{
              input: {
                border: "solid 1px #D0D5DD",
                backgroundColor: "#fff",
                borderRadius: "5px",
                color: "#98A2B3",
                "::placeholder": {
                  color: "#98A2B3",
                },
              },
            }}
            style={{
              boxShadow: "0px 3px 2px -2px rgba(0, 0, 0, 0.06)",
              width: "250px",
            }}
            placeholder="Search here..."
          />
          <FBButton
            //   onClick={openCreateOffer}
            className="rounded-xl"
          >
            Add New
          </FBButton>
        </div>
      </div>

      <TableLayout th={th} rows={rows} />
    </>
  );
};

export default Locations;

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

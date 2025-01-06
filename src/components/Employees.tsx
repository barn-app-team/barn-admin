import { Avatar } from "@mantine/core";
import formatPhoneNumber from "../util/formatPhoneNumber";
import TableLayout from "./TableLayout";

type EmployeesProps = {
  employees: any[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
};

const Employees: React.FC<EmployeesProps> = ({
  employees,
  nextHandler,
  prevHandler,
  pagination,
  paginationData,
}) => {
  const th = (
    <tr>
      <th className="table-head">Name</th>
      <th className="table-head">Email</th>
      <th className="table-head">Joined Date</th>
      <th className="table-head block">Phone Number</th>
      <th className="table-head">User Type</th>
      <th></th>
    </tr>
  );

  const rows = employees.map((user, index) => (
    <tr key={index}>
      <td className="flex items-center gap-4">
        <Avatar
          radius="xl"
          src={user?.avatar}
          styles={{
            placeholder: {
              color: "#F56630",
              backgroundColor: "#FFECE5",
            },
          }}
        >
          {user?.first_name?.slice(0, 1)}
        </Avatar>

        <span>{user?.first_name + " " + user?.last_name}</span>
      </td>

      <td>
        <span className="text-[#475367]">
          {user?.email?.length > 18
            ? user?.email.slice(0, 18) + "..."
            : user?.email}
        </span>
      </td>

      <td>
        <span className="text-[#344054]">
          {new Date(user?.created_at).toLocaleString("en-US", {
            
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </span>
      </td>

      <td className="text-[#344054]">
        {formatPhoneNumber(user?.phone || "2348153537619", "NG")}
      </td>

      <td className="text-[#344054]">
        <span className="bg-[#FFECE5] text-[#AD3307] font-semibold p-3 rounded-full h-[30px] w-[30px] flex items-center">
          {user?.user_type}
        </span>
      </td>
    </tr>
  ));

  return (
    <div>
      <TableLayout
        th={th}
        rows={rows}
        pagination={pagination}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
      />
    </div>
  );
};

export default Employees;

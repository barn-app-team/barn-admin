import Orders from "../Orders";

type AllOrdersProps = {
  orders: Order[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
  personal?: boolean;
  user_type?: string;
};

const AllOrders: React.FC<AllOrdersProps> = ({
  orders,
  pagination = true,
  nextHandler,
  prevHandler,
  paginationData,
  personal,
  user_type,
}) => {
  return (
    <div>
      <Orders
        orders={orders}
        pagination={pagination}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
        personal={personal || false}
        user_type={user_type}
      />
    </div>
  );
};

export default AllOrders;

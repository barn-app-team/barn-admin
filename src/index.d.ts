type PermissionAction =
  | "view-dashboard"
  | "view-orders"
  | "view-menu"
  | "view-vendors"
  | "view-recipient"
  | "view-kyc"
  | "view-restaurant"
  | "view-permissions"
  | "view-settings"
  | "view-roles"
  | "view-payouts"
  | "approve-payout"
  | "verify-kyc"
  | "edit-user"
  | "disable-user"
  | "disable-restaurant";

interface Permission {
  id: number;
  module: string;
  action: PermissionAction;
  description: string;
  user_type: string;
}

type User = {
  id: number;
  permissions: PermissionAction[];
  referrer_id: number | null;
  first_name: string;
  last_name: string;
  email: string;
  address: string | null;
  avatar: string | null;
  phone: string;
  created_at: string;
  dob: string;
  user_type: string;
  status: string;
  maintenance_mode: string;
  business_details: Business_Details;
  is_root_user: number;
  role: Role;
};

interface Order {
  created_at: string;
  delivery_address: string | null;
  delivery_fee: string;
  id: number;
  is_gift: string;
  is_reoccuring: number;
  order_code: string;
  order_products: OrderProduct[];
  status: string;
  sub_end_date: string | null;
  sub_preference: any;
  sub_start_date: string | null;
  sub_timeline: any;
  days_completed: number;
  sub_total: string;
  total_no_of_times: string;
  total: string;
  type: string;
  updated_at: string;
  user: User;
  user_id: string;
  vendor_id: string;
  statuses: {
    id: number;
    order_id: number;
    status: string;
    created_at: string;
    updated_at: string;
  }[];
  vendor_business: any;
  pin: number;
  times_completed: number;
  donation_id: number;
  is_validated: number;
}

type OrdersStats = {
  total_orders_overall: number;
  total_orders_today: number;
  total_orders_weekly: number;
  total_reoccurring_orders: number;
};

type Pagination = {
  currentPageNumber: number;
  prevPageNumber: number | null;
  nextPageNumber: number | null;
};

type ProductCategory = {
  created_at: string;
  deleted_at: null | string;
  id: number;
  name: string;
  status: string;
  updated_at: string;
  user_id: string;
};

type Product = {
  created_at: string;
  deleted_at: null | string;
  description: string;
  discount_price: null | string;
  id: number;
  product_images: Image[];
  name: string;
  price: string;
  product_category: ProductCategory | null;
  slug: string;
  status: string;
  stock_status: number;
  type: string;
  updated_at: string;
  user_id: string;
  business: any;
};

type BusinessDetails = {
  address: null | string;
  business_name: string;
  cac_certificate: null | string;
  cac_number: string;
  created_at: string;
  id: number;
  is_closed: number;
  is_deactivated: number;
  latitude: string | null;
  logo: string;
  longitude: string | null;
  tax_identification_number: string;
  type: string;
  updated_at: string;
  user_id: number;
};

type Business = {
  business: BusinessDetails;

  payment_details: {
    account_name: string;
    account_number: string;
    bank_id: number;
    created_at: string;
    id: number;
    is_active: number;
    updated_at: string;
    user_id: number;
  };

  user: {
    first_name: string;
    last_name: string;
    profile_photo: string;
  };

  products: Product[];
  promotions: any[];
  transactions: any[];
  employees: any;
  wallet: {
    balance: number;
  };
  total_sales: string | number;
  branches: any[];
};

type Role = {
  name: string;
  description: string;
  assignees: string;
  status: string;
  id: number;
  permission: Permission[];
};

interface Permission {
  id: number;
  module: string;
  name: string;
  // action: PermissionAction;
  description: string;
  user_type: string;
}

type Team = {
  member_name: string;
  first_name: string;
  last_name: string;
  email: string;
  role: Role;
  status: string;
  id: number;
};

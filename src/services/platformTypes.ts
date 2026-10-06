export interface ApiResponse<T> {
  success: boolean;
  status: string;
  message: string;
  data: T;
}

export interface Admin {
  id: number;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
  created_at?: string;
}

export interface PageData<T> {
  items: T[];
  pagination: PaginationMetadata;
}

export interface PaginationMetadata {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  has_more: boolean;
}

export interface DashboardData {
  metrics: {
    users: { total: number; active: number; inactive: number };
    barns: {
      total: number;
      public: { count: number; value: number };
      private: { count: number; value: number };
    };
  };
  chart: { months: string[]; datasets: { label: string; data: number[] }[] };
}

export interface PlatformUser {
  id: string;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  phone: string | null;
  email_verified: boolean;
  phone_verified: boolean;
  kyc_verified: boolean;
  deleted_at: string | null;
  created_at: string;
}

export interface PlatformUserDetails extends PlatformUser {
  wallet_balance: number | string | null;
  total_contributions: number | string;
  barns_count: number;
  recent_transactions: Pick<
    PlatformTransaction,
    "id" | "type" | "amount" | "status" | "created_at"
  >[];
}

export interface Barn {
  id: string;
  name: string;
  username: string | null;
  type: string;
  target_amount: number;
  balance: number;
  total_contributions: number;
  status: string;
  description: string | null;
  beneficiary_type: string;
  creator: { id: string; name: string; email: string } | null;
  backup_admin: { id: string; name: string; email: string } | null;
  created_at: string;
  end_date: string | null;
  is_closed: boolean;
  is_time_bound: boolean;
}

export interface BarnDetails extends Barn {
  contributors_count: number;
  contributions: {
    id: string;
    amount: number;
    is_anonymous: boolean;
    user: { name: string; email: string } | null;
    created_at: string;
  }[];
}

export interface PlatformTransaction {
  id: string;
  type: string;
  channel: string | null;
  amount: number;
  status: string;
  description: string | null;
  user: { id: string; name: string; email: string } | null;
  barn: { id: string; name: string } | null;
  created_at: string;
}

export interface Payout {
  id: string;
  reference: string;
  status: string;
  total_amount: number;
  charge: number;
  amount_credited: number;
  provider: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
  } | null;
  created_at: string;
}

export interface PlatformRole {
  id: number;
  name: string;
  guard_name: string;
  permissions: string[];
}

export interface SystemConfig {
  id: number;
  key: string;
  value: string;
  created_at: string;
  updated_at: string;
}

export interface ListFilters {
  page?: number;
  search?: string;
  status?: string | null;
  type?: string | null;
  channel?: string | null;
  provider?: string | null;
  min_amount?: number;
  max_amount?: number;
}

export const filterLinksByPermissions = (links: any, permissions: any) => {
  return links.filter((link: any) => {
    const action = getPermissionActionForLabel(link.label);
    return permissions.includes(action);
  });
};

export const getPermissionActionForLabel = (label: string) => {
  switch (label) {
    case "Dashboard":
      return "view-dashboard";
    case "Orders":
      return "view-orders";
    case "Menu Management":
      return "view-menu";
    case "Vendors":
      return "view-vendors";
    case "Recipients":
      return "view-recipient";
    case "Donors":
      return "view-donor";
    case "KYC":
      return "view-kyc";
    case "Restaurants":
      return "view-restaurant";
    case "Payouts":
    case "Transactions":
      return "view-payouts";
    case "Roles":
      return "view-roles";
    case "Teams":
      return "view-permissions";
    default:
      return null;
  }
};

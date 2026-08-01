import TenantRepo from "./tenantRepo";
import propertyRepo from "./propertyRepo";
import unitRepo from "./unitRepo";
import contractRepo from "./contractRepo";
import paymentRepo from "./paymentRepo";
import expenseRepo from "./expenseRepo";
import UserRepo from "./userRepo";

const repository = {
  TenantRepo: TenantRepo,
  propertyRepo: propertyRepo,
  unitRepo: unitRepo,
  contractRepo: contractRepo,
  paymentRepo: paymentRepo,
  expenseRepo: expenseRepo,
  UserRepo: UserRepo,
};

export default repository;

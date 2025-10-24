import { AccountingInterface } from "./accountinginterface";


export interface AccountingResponse {
  content: Array<AccountingInterface>;
  empty: boolean;
  first: boolean;
  last: boolean;
}
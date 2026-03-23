import { GenderForm } from "./Gender";
import { VehicleYearForm } from "./VehicleYear";
import { ZipcodeForm } from "./Zipcode";

export const forms = {
  "gender": GenderForm,
  "vehicleYear": VehicleYearForm,
  "zipcode": ZipcodeForm,

} as const;

export type FormKey = keyof typeof forms;

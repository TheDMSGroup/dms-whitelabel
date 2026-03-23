import { GenderForm } from "./Gender";
import { VehicleYearForm } from "./VehicleYear";

export const forms = {
  "gender": GenderForm,
  "vehicleYear": VehicleYearForm,
} as const;

export type FormKey = keyof typeof forms;

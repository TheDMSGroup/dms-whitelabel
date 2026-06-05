import RadioGroup from "../Inputs/RadioGroup";
import styles from "./VehicleYear.module.css";

type FormAction = (formData: FormData) => void | Promise<void>;

export function VehicleYearForm({
  action,
  args,
}: {
  action: FormAction;
  args?: Record<string, string>;
}) {
  const radioOptions = Array.from({ length: 30 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: year.toString(), value: year.toString() };
  });

  return (
    <form className="space-y-4" action={action}>
      {args &&
        Object.entries(args).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      <div>
        <label htmlFor="vehicleYear" className={styles.formLegend}>
          Select your vehicle&apos;s year to begin
        </label>
        <fieldset className={styles.fieldset}>
          <RadioGroup
            name="vehicleYear"
            options={radioOptions}
            action={action}
          />
        </fieldset>
      </div>
    </form>
  );
}

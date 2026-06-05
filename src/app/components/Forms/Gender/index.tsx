"use client";

import { useState } from "react";
import globalFormStyles from "../forms.module.css";
import styles from "./Gender.module.css";

type FormAction = (formData: FormData) => void | Promise<void>;

export function GenderForm({
  action,
  args,
}: {
  action: FormAction;
  args?: Record<string, string>;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const labelClass = (value: string) =>
    `cursor-pointer rounded-md border px-6 py-2 text-sm font-medium transition-colors ${
      selected === value
        ? "text-white border-[var(--mainColor)] bg-[var(--mainColor)]"
        : "text-gray-700 border-gray-300 hover:bg-gray-50"
    }`;

  return (
    <form
      className="space-y-4"
      action={action}
      onSubmitCapture={() => {
        console.log("[client] Gender form submit captured");
      }}
    >
      {args &&
        Object.entries(args).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      <div>
        <label
          htmlFor="gender"
          className={`${styles.formLegend} block text-sm font-medium text-gray-700`}
        >
          Select your gender to begin
        </label>

        <fieldset className={`${styles.fieldset} mt-1 flex gap-3`}>
          <div>
            <button
              type="submit"
              name="gender"
              value="male"
              onClick={() => {
                console.log("[client] Gender button click:", "male");
                setSelected("male");
              }}
              className={`${globalFormStyles.label} ${labelClass("male")}`}
            >
              Male
            </button>
          </div>
          <div>
            <button
              type="submit"
              name="gender"
              value="female"
              onClick={() => {
                console.log("[client] Gender button click:", "female");
                setSelected("female");
              }}
              className={`${globalFormStyles.label} ${labelClass("female")}`}
            >
              Female
            </button>
          </div>
        </fieldset>
      </div>
    </form>
  );
}

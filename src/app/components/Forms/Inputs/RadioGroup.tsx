"use client";

import { useState } from "react";

export default function RadioGroup({
  options,
  name,
  action,
}: {
  options: { label: string; value: string }[];
  name: string;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleChange = (value: string) => {
    setSelected(value);
    const formData = new FormData();
    formData.set(name, value);
    console.log("[client] RadioGroup change:", { name, value });
    action(formData);
  };

  return (
    <>
      {options.map((opt) => (
        <div key={opt.value}>
          <input
            type="radio"
            name={name}
            value={opt.value}
            id={`${name}-${opt.value}`}
            checked={selected === opt.value}
            onChange={() => handleChange(opt.value)}
            className="peer sr-only"
          />
          <label htmlFor={`${name}-${opt.value}`}>{opt.label}</label>
        </div>
      ))}
    </>
  );
}

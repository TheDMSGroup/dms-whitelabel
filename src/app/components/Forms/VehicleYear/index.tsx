"use client";

import { useState } from 'react';
import { redirect } from '@utils/forms/redirect';
import globalFormStyles from '../forms.module.css';
import styles from './VehicleYear.module.css';

export function VehicleYearForm({ redirectUrl }: { redirectUrl: string }){
  const [selected, setSelected] = useState<string | null>(null);

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setSelected(ev.target.value);
    redirect(ev, redirectUrl, { year: ev.target.value });
  };

  const labelClass = (value: string) =>
    `cursor-pointer rounded-md border px-6 py-2 text-sm font-medium transition-colors ${
      selected === value
        ? 'text-white border-[var(--mainColor)] bg-[var(--mainColor)]'
        : 'text-gray-700 border-gray-300 hover:bg-gray-50'
    }`;

  return (
    <form className="space-y-4">
      <div>
        <label htmlFor="vehicleYear" className={`${styles.formLegend} block text-sm font-medium text-gray-700`}>      
          Select your vehicle&apos;s year to begin
        </label>
        
        <fieldset className={`${styles.fieldset} mt-1 flex gap-3 flex-wrap`}>
          {Array.from({ length: 30 }, (_, i) => {
            const year = new Date().getFullYear() - i;      
            return (
              <div key={year}>
                <input onChange={handleChange} id={`year-${year}`} type="radio" name="vehicleYear" value={year} className="peer hidden" />
                <label htmlFor={`year-${year}`} className={`${globalFormStyles.label} ${labelClass(year.toString())}`}>{year}</label>
              </div>
            );
          })}
        </fieldset>
      </div>
    </form>
  )
}
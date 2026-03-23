"use client";

import { useState } from 'react';
import { redirect } from '@utils/forms/redirect';
import { radioLabelClass } from '@utils/forms/radioLabelClass';
import styles from './VehicleYear.module.css';

export function VehicleYearForm({ redirectUrl }: { redirectUrl: string }){
  const [selected, setSelected] = useState<string | null>(null);

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setSelected(ev.target.value);
    redirect(ev, redirectUrl, { year: ev.target.value });
  };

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
                <label htmlFor={`year-${year}`} className={radioLabelClass(selected, year.toString())}>{year}</label>
              </div>
            );
          })}
        </fieldset>
      </div>
    </form>
  )
}
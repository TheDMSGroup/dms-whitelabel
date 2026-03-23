
"use client";

import { useState } from 'react';
import { redirect } from '@utils/forms/redirect';
import { radioLabelClass } from '@utils/forms/radioLabelClass';
import styles from './Gender.module.css';

export function GenderForm({ redirectUrl }: { redirectUrl: string }){
  const [selected, setSelected] = useState<string | null>(null);

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setSelected(ev.target.value);
    redirect(ev, redirectUrl, { gender: ev.target.value });
  };

  return (
    <form className="space-y-4">
      <div>
        <label htmlFor="gender" className={`${styles.formLegend} block text-sm font-medium text-gray-700`}>      
          Select your gender to begin
        </label>
        
        <fieldset className={`${styles.fieldset} mt-1 flex gap-3`}>
          <div>
            <input onChange={handleChange} id="male" type="radio" name="gender" value="male" className="peer hidden" />
            <label htmlFor="male" className={radioLabelClass(selected, 'male')}>Male</label>
          </div>
          <div>
            <input onChange={handleChange} id="female" type="radio" name="gender" value="female" className="peer hidden" />
            <label htmlFor="female" className={radioLabelClass(selected, 'female')}>Female</label>
          </div>
        </fieldset>
      </div>
    </form>
  )
}
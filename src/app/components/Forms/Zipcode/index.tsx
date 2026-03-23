"use client";

import { useState } from "react";
import globalFormStyles from "../forms.module.css";

export const ZipcodeForm = () => {
  const [zip, setZip] = useState("");

  return (

    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="zipcode" className={`${globalFormStyles.label} block text-sm font-medium text-gray-700`}>      
          Enter your zipcode
        </label>
      <input
        id="zipcode"
        className={globalFormStyles.input}
        placeholder="Enter your zipcode"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
      />
    </form>
  );
};
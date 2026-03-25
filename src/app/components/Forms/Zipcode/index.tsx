"use client";

import { useState } from "react";
import { DefaultButton } from "@components/Buttons";
import { redirect } from "@utils/forms/redirect";
import globalFormStyles from "../forms.module.css";

export const ZipcodeForm = ({ redirectUrl }: { redirectUrl: string }) => {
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

      <DefaultButton onClick={() => redirect(null, redirectUrl, { zipcode: zip })}>Next</DefaultButton>
    </form>
  );
};
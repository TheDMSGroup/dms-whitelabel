import { forms, type FormKey } from "@forms/index";
import { getRequestConfig } from "@configs/getRequestConfig";

export default async function WhiteLabel() {
  const siteConfig = await getRequestConfig();
  const formKey = (siteConfig.site.form ?? "gender") as FormKey;
  const SiteForm = forms[formKey] ?? forms["gender"];

  return <SiteForm redirectUrl={siteConfig.site.redirectUrl} />;
}

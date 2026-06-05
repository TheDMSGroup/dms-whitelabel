import { forms, type FormKey } from "@forms/index";
import { getRequestConfig } from "@configs/getRequestConfig";

export default async function WhiteLabel() {
  const siteConfig = await getRequestConfig();
  const formKey = (siteConfig.site.form.name ?? "gender") as FormKey;
  const SiteForm = forms[formKey] ?? forms["gender"];

  return <SiteForm action={siteConfig.site.form.action} args={siteConfig.site.form.args} />;
}

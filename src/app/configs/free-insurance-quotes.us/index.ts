import defaultConfig, { type DefaultConfig } from "@configs/defaultConfig";
import { mergeConfig, type DeepPartial } from "@configs/mergeConfig";
import * as formUtils from "@/app/utils/forms";

const freeInsuranceQuotesOverrides = {
  site: {
    name: "free-insurance-quotes.us",
    title: "Free Insurance Quotes",
    description: "Free Insurance Quotes site configuration",
    url: "https://www.free-insurance-quotes.us",
    logo: "free_insurance_quotes_logo.png",
    c2cnumber: "855-979-7491",
    nav: {
      text: "Find competitive car insurance rates in minutes",
    },
    complianceLinks: {
      privacyPolicy: "https://www.free-insurance-quotes.us/privacy-policy/",
      terms: "https://www.free-insurance-quotes.us/terms-and-conditions/",
      californiaPrivacy:
        "https://www.free-insurance-quotes.us/california-privacy-policy/",
    },
    redirectUrl: "https://insure.free-insurance-quotes.us",
    footerContent: [
      "Rates advertised are subject to availability and may not be available for all consumers. Rates vary based on factors such as driving history, location, vehicle type, coverage options, and other individual circumstances.",
      "The specified use of this site is to accurately connect you to a licensed insurance agent in your state who can match you and provide quotes from the auto insurance companies that best meet your needs. We are not a licensed agency or insurer and do not provide insurance or quotes for insurance. We do not represent any particular insurance carriers. We are a top online marketplace for those seeking auto insurance and as such connect you directly to licensed local agents who will provide quotes from various insurance companies licensed in your state. If you do not receive a quote from a specific insurer you were searching for we recommend that you contact that insurer or one of its agents directly to obtain a quote. We are not responsible for any actions taken by any licensed agents or insurers. Any trademarks and/or copyrighted material displayed are the property of their respective owners. Free Insurance Quotes® and its logos are trademarks or registered trademarks of Digital Media Solutions, LLC. All rights reserved.",
    ],
    form: {
      name: "vehicleYear",
      action: formUtils.nextForm,
    },
  },
  features: {
    GA: {
      id: "G-XXXXXXXXXX",
      enabled: true,
      scriptUrl: "https://www.googletagmanager.com/gtag/js?id=",
    },
    GTM: {
      id: "GTM-XXXXXXXX",
      enabled: true,
      scriptUrl: "https://www.googletagmanager.com/gtm.js?id=",
    },
    ringba: {
      enabled: true,
      id: "CA4eec4c49aaae4387a32b752a6c9010c5",
      scriptUrl: "//b-js.ringba.com/",
    },
  },
  theme: {
    layout: "car-insurance",
    primaryColor: "#00619e",
    secondaryColor: "#1f2937",
    fontFamily: "Nunito Sans, sans-serif",
    radioButtonColor: "#eef5fa",
    fonts: [
      "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700&display=swap",
    ],
  },
} satisfies DeepPartial<DefaultConfig>;

const freeInsuranceQuotesConfig: DefaultConfig = mergeConfig(
  defaultConfig,
  freeInsuranceQuotesOverrides,
);

export const subdomainConfigs: Record<string, DeepPartial<DefaultConfig>> = {
  apply: {
    site: {
      title: "Free Insurance Quotes — Apply Now",
      form: {
        name: "gender",
        action: formUtils.nextForm,
      },
      redirectUrl: "https://apply.free-insurance-quotes.us",
    },
    theme: {
      layout: "car-insurance",
    },
  },
};

export default freeInsuranceQuotesConfig;

import * as formUtils from "@/app/utils/forms";

export type DefaultConfig = {
  site: {
    name: string;
    title: string;
    description: string;
    url: string;
    email: string;
    c2cnumber?: string;
    logo: string;
    nav: {
      text: string;
    };
    complianceLinks: {
      privacyPolicy: string;
      terms: string;
      californiaPrivacy: string;
    };
    redirectUrl: string;
    footerContent: string[]; // Optional array for additional footer content
    form: {
      name: string; // e.g. 'vehicleYear'
      args?: Record<string, string>;
      action: (
        formData: FormData,
        params?: Record<string, string>,
      ) => Promise<void> | void; // Function to handle form submission, can be async
    };
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    radioButtonColor?: string; // Optional color for radio buttons
    fonts?: string[]; // Optional array for additional fonts
    layout?: string; // Optional layout key, e.g. 'car-insurance'
  };
  features: {
    GA?: {
      id: string;
      enabled: boolean;
      scriptUrl?: string;
    };
    GTM?: {
      id: string;
      enabled: boolean;
      scriptUrl?: string;
    };
    ringba?: {
      enabled: boolean;
      id: string;
      scriptUrl?: string;
    };
    maxmind?: {
      enabled: boolean;
      scriptUrl?: string;
    };
  };
};

const defaultConfig: DefaultConfig = {
  site: {
    name: "My Site",
    title: "Welcome to My Site",
    description: "Default site configuration",
    url: "https://example.com",
    email: "",
    logo: "default-logo.png",
    nav: {
      text: "",
    },
    complianceLinks: {
      privacyPolicy: "",
      terms: "",
      californiaPrivacy: "",
    },
    redirectUrl: "https://insure.protect.com",
    footerContent: [],
    form: {
      name: "vehicleYear",
      args: {},
      action: formUtils.defaultFormAction,
    },
  },
  theme: {
    primaryColor: "#007bff",
    secondaryColor: "#6c757d",
    fontFamily: "Nunito Sans, sans-serif",
    radioButtonColor: "#007bff",
    fonts: [],
  },
  features: {
    ringba: {
      enabled: false,
      id: "",
      scriptUrl: "",
    },
    GA: {
      id: "",
      enabled: false,
      scriptUrl: "",
    },
    GTM: {
      id: "",
      enabled: false,
      scriptUrl: "",
    },
    maxmind: {
      enabled: false,
      scriptUrl: "",
    },
  },
};

export default defaultConfig;

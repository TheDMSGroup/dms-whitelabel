import styles from "./CarInsuranceFooter.module.css";


export function CarInsuranceFooter({
  siteInfo: { name, complianceLinks: { privacyPolicy, terms, californiaPrivacy }, footerContent }
}: {
  siteInfo: { name: string, complianceLinks: { privacyPolicy: string, terms: string, californiaPrivacy: string }, footerContent: string[] }
}) {
  return (
    <div className="container">
      <div className={styles.partners}>
      <div className="row center">
        <div className="col m12">
          <h2>Free quotes from over 40 providers including:</h2>
        </div>
      </div>
      <div className={`row center ${styles['partner-logos']}`}>
        <div className={`${styles.col} m12`}>
          <img className="partner" loading="lazy" src="https://product.impressure.io/build/images/providers/progressive.png" alt="Progressive Logo" width="156" height="34" />
          <img className="partner" loading="lazy" src="https://djk97zng6lbya.cloudfront.net/2025/04/26/00/53/06/5af83923-a0b8-4126-94be-125b502b04ea.png" alt="Geico Logo" width="156" height="41" />
          <img className="partner" loading="lazy" src="https://product.impressure.io/build/images/providers/nationwide.png" alt="Nationwide Logo" width="156" height="66" />
          <img className="partner" loading="lazy" src="https://product.impressure.io/build/images/providers/state-farm.png" alt="State Farm Logo" width="156" height="22" />
          <img className="partner" loading="lazy" src="https://product.impressure.io/build/images/providers/liberty.png" alt="Liberty Mutual Logo" width="156" height="62" />
        </div>
        <p className="logo-disclaimer">
          *These are Insurance companies that typically issue quotes to our users. Results may vary and are not guaranteed.
        </p>
      </div>
    </div>
      <footer className="py-6 mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <p>
            <a href={privacyPolicy} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Privacy Policy</a> |{" "}
            <a href={terms} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Terms of Service</a> |{" "}
            <a href={californiaPrivacy} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">California Privacy Policy</a>
          </p>
          {footerContent.map((content, index) => (
            <p className="p-4" key={index}>{content}</p>
          ))}
        </div>
      </footer>
    </div>
  );
}
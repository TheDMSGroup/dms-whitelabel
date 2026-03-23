import Image from "next/image";
import { JSX } from "react";

export function Nav({
  brandInfo : { name, c2cnumber, logo, nav: { text: navText} }
}: {
  brandInfo: { name: string, c2cnumber?: string, logo: string, nav: { text: string } };

}): JSX.Element {
  const domainExtensions = [".com", ".net", ".org", ".io", ".co", ".dev", ".app", ".ai", ".us"];
  const strippedBrand = domainExtensions.reduce((acc, ext) => acc.replace(ext, ""), name.toLowerCase());
  const cleanBrand = strippedBrand.replace(/\s+/g, "-");

  return (
    <nav className="w-full border-b border-gray-200">
      <div className="mx-auto py-3">
        <ul className="flex items-center justify-between">
          <li><Image src={`/images/logos/${logo}`} alt={`${name} Logo`} width={215} height={215} /></li>
          {navText && <li className="text-sm font-medium text-gray-700">{navText}</li>}
          { c2cnumber && <li className="text-sm font-medium text-gray-700"><a href={`tel:${c2cnumber}`}>{c2cnumber}</a></li> }
        </ul>
      </div>
    </nav>
  );
}
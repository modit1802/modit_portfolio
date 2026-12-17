import Image from "next/image";

type CompanyLogoProps = {
  company: string;
};

function getCompanyLogo(company: string) {
  const normalizedCompany = company.toLowerCase();

  if (normalizedCompany.includes("ciena")) {
    return {
      mark: "C",
      variant: "ciena",
      image: { src: "/images/ciena-logo.png", width: 317, height: 230 },
    };
  }

  if (normalizedCompany.includes("measure")) {
    return {
      mark: "M",
      variant: "measure",
      image: { src: "/images/measurepm-logo.png", width: 330, height: 60 },
    };
  }

  if (normalizedCompany.includes("jiit")) {
    return { mark: "JIIT", variant: "jiit", image: null };
  }

  return { mark: company.trim().slice(0, 1).toUpperCase(), variant: "generic", image: null };
}

export function CompanyLogo({ company }: CompanyLogoProps) {
  const logo = getCompanyLogo(company);

  return (
    <span className={`logo-tile logo-tile-${logo.variant}`} aria-hidden="true">
      {logo.image ? (
        <Image src={logo.image.src} alt="" width={logo.image.width} height={logo.image.height} />
      ) : (
        logo.mark
      )}
    </span>
  );
}

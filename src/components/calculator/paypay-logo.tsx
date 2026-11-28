import Image from "next/image";

export default function PayPayLogoIcon() {
  return (
    <Image
      src="/paypay-logo-full.svg"
      alt=""
      width={120}
      height={30}
      className="h-5 w-auto shrink-0"
    />
  );
}

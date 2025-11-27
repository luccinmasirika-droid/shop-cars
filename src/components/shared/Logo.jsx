import LogoIcon from "@/assets/logo.svg"
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <Image src={LogoIcon} alt="logo" width={50} height={50} />
      <span className="font-semibold">Car Rental</span>
    </div>
  );
}

export default Logo
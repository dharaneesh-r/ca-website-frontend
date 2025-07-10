import Image from "next/image";

const NavbarSVG = () => {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden">
      <Image
        src="/blob-haikei.svg"
        alt="Decorative background blob"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
};

export default NavbarSVG;

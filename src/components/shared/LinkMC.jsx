import Link from "next/link";

const LinkMC = ({ to, children }) => {
  return (
    <Link
      href={to}
      className="text-slate-700 hover:text-indigo-600 font-bold"
    >
      {children}
    </Link>
  );
};

export default LinkMC;


//  isPending ? "text-slate-700" : "",
//  isActive ? "text-indigo-600 font-bold" : "",
//  isTransitioning ? "text-slate-700" : "",
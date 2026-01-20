import Link from "next/link";
import { ReactNode } from "react";

const RootTemplate = ({ children }: { children: ReactNode }) => {
  console.log("Root Template");
  return (
    <div>
      <ul className="flex gap-5">
        <Link href="/">
          <li>Home Template</li>
        </Link>
        <Link href="/dashboard">
          <li>Dashbaord Template</li>
        </Link>
      </ul>
      {children}
    </div>
  );
};

export default RootTemplate;

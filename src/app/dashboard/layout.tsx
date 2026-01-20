import Link from "next/link";
import { ReactNode } from "react";

const DashbaordLayout = ({ children }: { children: ReactNode }) => {
  console.log("Dashbaord Layout");
  return (
    <div>
      <ul className="flex gap-5">
        <Link href="/dashboard/analytics">
          <li>Analytics</li>
        </Link>
        <Link href="/dashboard/settings">
          <li>Settings</li>
        </Link>
      </ul>
      {children}
    </div>
  );
};

export default DashbaordLayout;

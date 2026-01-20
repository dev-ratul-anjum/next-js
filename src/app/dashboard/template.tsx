import Link from "next/link";
import { ReactNode } from "react";

const DashbaordTemplate = ({ children }: { children: ReactNode }) => {
  console.log("Dashbaord Template");
  return (
    <div>
      <ul className="flex gap-5">
        <Link href="/dashboard/analytics">
          <li>Analytics Template</li>
        </Link>
        <Link href="/dashboard/settings">
          <li>Settings Template</li>
        </Link>
      </ul>
      {children}
    </div>
  );
};

export default DashbaordTemplate;

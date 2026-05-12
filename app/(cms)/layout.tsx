import React from "react";
import "../globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CMS Page Detail",
  description: "",
};

export default function CMSLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
        <body>
            {children}
        </body>
    </html>
  )
}
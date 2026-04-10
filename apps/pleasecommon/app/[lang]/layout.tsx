
import "./styles.css";
import { RootLayoutProps } from "@akanjs/client";
import { System } from "@akanjs/ui";
import { env } from "@pleasecommon/env/env.client";
import { fetch } from "@pleasecommon/client";


export const metadata = { title: "pleasecommon" };

export default function Layout({ children, params }: RootLayoutProps) {
  return (
    <System.Provider
      of={Layout}
      appName="pleasecommon"
      params={params}
      head={<link rel="icon" href="/favicon.ico" />}
      // className="bg-base-100"
      env={env}
    >
      {children}
    </System.Provider>
  );
}
  
"use client"; 

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import "./globals.css";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <html lang="en">
          {/* We changed the background color and added overflow-hidden here */}
          <body className="bg-[#020617] m-0 p-0 overflow-hidden text-slate-300">
            {children}
          </body>
        </html>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
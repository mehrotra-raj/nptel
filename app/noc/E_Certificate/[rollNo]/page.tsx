import type { Metadata } from "next";
import ECertificateView from "../e-certificate-view";

export const metadata: Metadata = {
  title: "NPTEL Certificate",
};

export default function ECertificatePage() {
  return <ECertificateView />;
}

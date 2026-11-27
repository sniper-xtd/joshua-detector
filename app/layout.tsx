import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Is This Joshua? — YOLO Identity Detector",
  description:
    "Upload a photo and a custom-trained YOLO model checks whether the person in it is Joshua.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

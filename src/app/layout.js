import "./globals.css";

export const metadata = {
  title: "CODUO — Ideas into Digital Reality",
  description: "Custom websites, systems, digital experiences and brand identities by CODUO.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}

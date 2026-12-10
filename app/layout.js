import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";

export const metadata = {
  title: "Creche records",
  description: "Records of children, fees and expenses for a creche.",
};

// Wraps every page: the navigation bar on top, then the page itself.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

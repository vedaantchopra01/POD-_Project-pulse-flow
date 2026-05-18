import { Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import AccessibilityToggle from "@/components/ui/AccessibilityToggle";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "PulseFlow | Your Health. Simplified. Always On.",
  description: "AI-Powered Healthcare Companion designed for simplicity.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-neutral-bg text-text-primary text-lg transition-colors duration-200">
        <ThemeProvider>
          <main className="flex-1 flex flex-col w-full relative pb-20 md:pb-0">
            {children}
            <AccessibilityToggle />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}

import { Poppins } from "next/font/google"; // importing poppins font from google fonts
import "./globals.css";
import Nav from "@/components/Nav";

const poppins = Poppins({
  weight: ["400", "700"],
  subsets: ["latin"],// ye subset humein latin languages ke liye chahiye
  display: "swap", // jab font load ho raha hoga tab tak fallback font dikhayega
})

export const metadata = {
  title : "Travel Guide Website",
  description : "Explore the world with our travel guide website. Find the best destinations, tips, and itineraries for your next adventure."
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} w-screen h-screen bg-black `}
      >
        <Nav />
        {children}
      </body>
    </html>
  );
}

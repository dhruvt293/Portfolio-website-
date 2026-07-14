import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import ScrollAnimationWrapper from "./components/helper/scroll-animation";
import "./css/card.scss";
import "./css/globals.css";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Portfolio of Dhruv Tuli - Software Engineer",
  description:
    "This is the portfolio of Dhruv Tuli. I am a Full Stack Engineer and AI Engineer. I love to learn new things and I am always open to collaborating with others. I am a quick learner and I am always looking for new challenges.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#0d1224] text-white`} suppressHydrationWarning>
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <ScrollAnimationWrapper>
            <Navbar />
            {children}
            <ScrollToTop />
          </ScrollAnimationWrapper>
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}

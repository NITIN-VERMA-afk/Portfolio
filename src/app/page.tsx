import Landingpage from "./pages/Landingpage";
import Aboutme from "./pages/Aboutme";
import Portfolio from "./pages/Portfolio";
import CertificateShowcase from "./pages/CertificateShowcase";
import Services from "./pages/Services";
import Experiance from "./pages/Experiance";
import Contact from "./pages/Contact";

export default function Home() {
  return (
    <div className="bg-blue-950 w-full overflow-x-hidden">
      <Landingpage />
      <Aboutme />
      <Portfolio />
      <CertificateShowcase />
      <Services />
      <Experiance />
      <Contact />
    </div>
  );
}

import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Hakkimizda from "./pages/Hakkimizda";
import Dersler from "./pages/Dersler";
import Egitmenler from "./pages/Egitmenler";
import Fotograflar from "./pages/Fotograflar";
import Videolar from "./pages/Videolar";
import Iletisim from "./pages/Iletisim";
import Piyano from "./pages/Piyano";
import Keman from "./pages/Keman";
import KonservatuaraHazirlik from "./pages/KonservatuaraHazirlik";
import Viyolonsel from "./pages/Viyolonsel";
import San from "./pages/San";
import Solfej from "./pages/Solfej";
import Gitar from "./pages/Gitar";
import RitimAtolyesi from "./pages/RitimAtolyesi";
import Flut from "./pages/Flut";
import Klarnet from "./pages/Klarnet";
import Saksafon from "./pages/Saksafon";
import Trombon from "./pages/Trombon";
import Akordiyon from "./pages/Akordiyon";
import Dj from "./pages/Dj";
import ArzuAsil from "./pages/ArzuAsil";
import AtillaBerberoglu from "./pages/AtillaBerberoglu";
import MertAltin from "./pages/MertAltin";
import NihanInanOral from "./pages/NihanInanOral";
import MusaBakir from "./pages/MusaBakir";
import SuzanKiziklioglu from "./pages/SuzanKiziklioglu";
import HandanKaraman from "./pages/HandanKaraman";
import YucelAtacGuney from "./pages/YucelAtacGuney";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-background overflow-x-hidden flex flex-col justify-between">
        <div>
          <SiteNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hakkimizda" element={<Hakkimizda />} />
            <Route path="/dersler" element={<Dersler />} />
            <Route path="/egitmenler" element={<Egitmenler />} />
            <Route path="/egitmenler/arzu-asil" element={<ArzuAsil />} />
            <Route path="/egitmenler/atilla-berberoglu" element={<AtillaBerberoglu />} />
            <Route path="/egitmenler/mert-altin" element={<MertAltin />} />
            <Route path="/egitmenler/nihan-inan-oral" element={<NihanInanOral />} />
            <Route path="/egitmenler/musa-bakir" element={<MusaBakir />} />
            <Route path="/egitmenler/suzan-kiziklioglu" element={<SuzanKiziklioglu />} />
            <Route path="/egitmenler/handan-karaman" element={<HandanKaraman />} />
            <Route path="/egitmenler/yucel-atac-guney" element={<YucelAtacGuney />} />
            <Route path="/fotograflar" element={<Fotograflar />} />
            <Route path="/videolar" element={<Videolar />} />
            <Route path="/iletisim" element={<Iletisim />} />
            <Route path="/dersler/piyano" element={<Piyano />} />
            <Route path="/dersler/keman" element={<Keman />} />
            <Route path="/dersler/konservatuara-hazirlik" element={<KonservatuaraHazirlik />} />
            <Route path="/dersler/viyolonsel" element={<Viyolonsel />} />
            <Route path="/dersler/san" element={<San />} />
            <Route path="/dersler/solfej" element={<Solfej />} />
            <Route path="/dersler/gitar" element={<Gitar />} />
            <Route path="/dersler/ritim-atolyesi" element={<RitimAtolyesi />} />
            <Route path="/dersler/klarnet" element={<Klarnet />} />
            <Route path="/dersler/saksafon" element={<Saksafon />} />
            <Route path="/dersler/trombon" element={<Trombon />} />
            <Route path="/dersler/akordiyon" element={<Akordiyon />} />
            <Route path="/dersler/dj" element={<Dj />} />
            <Route path="/dersler/flut" element={<Flut />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}



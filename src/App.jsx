import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import SectionOne from "./components/SectionOne";
import SectionThree from "./components/SectionThree";
import SectionTwo from "./components/SectionTwo";
import SectionLogos from "./components/SectionLogos";
import SectionFour from "./components/SectionFour";

const App = () => {
  return (
    <main className='grid place-items-center gap-38.5 pt-31.5'>
      {/* navbar */}
      <Navbar />
      {/* sections */}
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionLogos />
      <SectionFour />
      {/* footer */}
      <Footer />
    </main>
  );
};
export default App;

import logoGoogle from "../images/logo-google.png";
import logoIBM from "../images/logo-ibm.png";
import logoMicrosoft from "../images/logo-microsoft.png";
import logoHP from "../images/logo-hp.png";
import logoVectorGraphic from "../images/logo-vector-graphics.png";

const SectionLogos = () => {
  return (
    <div className='flex flex-col gap-y-14 items-center md:flex-row md:flex-wrap md:gap-x-20 md:w-148 md:justify-center xl:w-278 xl:gap-x-24'>
      {/* single logo container */}
      <div className='w-34.75 h-10.25'>
        <img src={logoGoogle} alt='google logo' />
      </div>
      <div className='w-30.25 h-15'>
        <img src={logoIBM} alt='IBM logo' />
      </div>
      <div className='w-33.75 h-10'>
        <img src={logoMicrosoft} alt='Microsoft logo' />
      </div>
      <div className='w-28.25 h-11.75'>
        <img src={logoHP} alt='HP logo' />
      </div>
      <div className='w-26.25 h-6.25'>
        <img src={logoVectorGraphic} alt='vector graphic logo' />
      </div>
    </div>
  );
};
export default SectionLogos;

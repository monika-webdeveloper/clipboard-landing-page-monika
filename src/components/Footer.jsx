import logo from "../images/logo.svg";
import facebookIcon from "../images/icon-facebook.svg";
import twitterIcon from "../images/icon-twitter.svg";
import instagramIcon from "../images/icon-instagram.svg";

const Footer = () => {
  return (
    <div className='bg-gray-50 py-[55.5px] w-full flex flex-col gap-8 items-center xl:flex-row xl:px-41.25 xl:justify-between'>
      <div className='flex flex-col gap-8 xl:flex xl:flex-row xl:w-167.5 xl:justify-between'>
        {/* logo container */}
        <div className='w-13.75 h-13.75 flex self-center'>
          <img src={logo} alt='logo' />
        </div>
        {/* links container */}
        <div className='flex flex-col *:items-center gap-6 *:text-gray-700 *:text-xl font-display *:font-medium *:leading-[150%] *:tracking-[0.15px] xl:flex-row xl:gap-16 *:cursor-pointer '>
          <div className='flex flex-col gap-6 xl:gap-2 xl:items-start *:hover:text-green-500'>
            <p>FAQs</p>
            <p>Contact Us</p>
          </div>
          <div className='flex flex-col gap-6 xl:gap-2 xl:items-start *:hover:text-green-500'>
            <p>Privacy Policy</p>
            <p>Press Kit</p>
          </div>
          <p className='hover:text-green-500'>Install Guide</p>
        </div>
      </div>
      {/* social media icons container */}
      <div className='flex gap-10 xl:gap-6 *:cursor-pointer group'>
        <img src={facebookIcon} alt='facebook' />
        <img src={twitterIcon} alt='twitter' />
        <img src={instagramIcon} alt='instagram' />
      </div>
    </div>
  );
};
export default Footer;

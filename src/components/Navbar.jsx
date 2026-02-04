import logo from "../images/logo.svg";
import Button from "../reusableComponents/Button";
import Title from "../reusableComponents/Title";

const Navbar = () => {
  return (
    <nav className='flex flex-col gap-16 items-center md:gap-14'>
      {/* logo container */}
      <div>
        <img src={logo} alt='company logo' />
      </div>
      {/* content container */}
      <div className='flex flex-col gap-14 md:gap-12'>
        {/* title and description container */}
        <div className='flex flex-col gap-4 text-center'>
          {/* title */}
          <Title text='A history of everything you copy' />
          {/* description */}
          <p className='text-gray-500 font-display font-normal text-center text-base leading-[150%] tracking-[0.15px] w-79.5 md:w-154 md:text-xl xl:w-182.5'>
            Clipboard allows you to track and organize everything you copy.
            Instantly access your clipboard on all your devices.
          </p>
        </div>
        {/* buttons container */}
        <div className='flex flex-col gap-6 md:flex-row md:w-117.5 self-center'>
          <Button
            text='Download for iOS'
            className='btn-green inset-shadow-black'
          />
          <Button
            text='Download for Mac'
            className='btn-blue inset-shadow-black'
          />
        </div>
      </div>
    </nav>
  );
};
export default Navbar;

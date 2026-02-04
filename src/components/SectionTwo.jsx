import devicesImg from "../images/image-devices.png";
import SecondaryTitle from "../reusableComponents/SecondaryTitle";

const SectionTwo = () => {
  return (
    <div className='flex flex-col items-center gap-18 w-78 md:w-154 md:gap-20 xl:gap-24 xl:w-182.5'>
      {/* description container */}
      <div className='flex flex-col gap-4 items-center'>
        <SecondaryTitle text='Access Clipboard Anywhere' />
        <p className='text-center text-gray-500 text-base leading-[150%] tracking-[0.15px] font-normal font-display md:text-xl'>
          Whether you're on the go, or at your computer, you can access all your
          Clipboard snippets in a few simple clicks.
        </p>
      </div>
      {/* image container */}
      <div className='w-[310.11px] h-[180.56px] md:w-[606.59px] md:h-[352.03px] xl:w-[809.67px] xl:h-[471.23px]'>
        <img
          src={devicesImg}
          alt='devices image'
          className='block w-full h-full'
        />
      </div>
    </div>
  );
};
export default SectionTwo;

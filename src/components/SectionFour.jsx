import SecondaryTitle from "../reusableComponents/SecondaryTitle";
import Button from "../reusableComponents/Button";

const SectionFour = () => {
  return (
    <div className='flex flex-col gap-14 items-center w-78 md:gap-12'>
      {/* description container */}
      <div className='flex flex-col gap-4'>
        <SecondaryTitle text='Clipboard for iOS and Mac OS' />
        <p className='text-center text-gray-500 text-base leading-[150%] tracking-[0.15px] font-normal font-display md:text-xl'>
          Available for free on the App Store. Download for Mac or iOS, sync
          with iCloud and you're ready to start adding to your clipboard.
        </p>
      </div>
      {/* buttons container */}
      <div className='flex flex-col gap-6 md:w-[470px] md:flex-row'>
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
  );
};
export default SectionFour;

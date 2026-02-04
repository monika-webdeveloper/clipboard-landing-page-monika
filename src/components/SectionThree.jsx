import SecondaryTitle from "../reusableComponents/SecondaryTitle";
import SingleIconFeature from "../reusableComponents/SingleIconFeature";
import blacklistIcon from "../images/icon-blacklist.svg";
import iconText from "../images/icon-text.svg";
import iconPreview from "../images/icon-preview.svg";

const SectionThree = () => {
  return (
    <div className='flex flex-col w-72 gap-22 items-center -mt-6 md:gap-18'>
      {/* description container */}
      <div className='flex flex-col gap-4'>
        <SecondaryTitle text='Supercharge your workflow' />
        <p className='text-center text-gray-500 text-base leading-[150%] tracking-[0.15px] font-normal font-display'>
          We've got the tools to boost your productivity.
        </p>
      </div>
      {/* features container */}
      <div className='flex flex-col gap-16 md:gap-12 xl:flex-row xl:gap-x-8'>
        <SingleIconFeature
          text='Create blacklist'
          icon={blacklistIcon}
          description='Ensure sensitive information never makes its way to your clipboard by excluding your certain sources.'
        />
        <SingleIconFeature
          text='Plan text snippets'
          icon={iconText}
          description='Remove unwanted formatting from copied text for a consistent look.'
        />
        <SingleIconFeature
          text='Sneak preview'
          icon={iconPreview}
          description='Quick preview of all snippets on your Clipboard for easy access.'
        />
      </div>
    </div>
  );
};
export default SectionThree;

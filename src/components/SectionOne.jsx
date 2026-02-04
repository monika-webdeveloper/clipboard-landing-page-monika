import computerImg from "../images/image-computer.png";
import SingleFeature from "../reusableComponents/SingleFeature";
import SecondaryTitle from "../reusableComponents/SecondaryTitle";

const SectionOne = () => {
  return (
    <article className='flex flex-col items-center gap-18 w-78 md:gap-24 xl:gap-16'>
      {/* description container */}
      <div className='flex flex-col gap-4'>
        {/* title */}
        <SecondaryTitle text='Keep track of your snippets' />
        {/* description */}
        <p className='text-center text-gray-500 text-base leading-[150%] tracking-[0.15px] font-normal font-display md:text-xl'>
          Clipboard instantly stores any item you copy in the cloud, meaning you
          can access your snippets immediately an all your devices. Our Mac and
          iOS apps will help you organize everything.
        </p>
      </div>
      {/* image and features container */}
      <div className='flex flex-col gap-18 md:gap-24 xl:flex-row xl:justify-self-start'>
        {/* image */}
        <div className='md:w-152 md:h-[462.47px] xl:-ml-[25%] xl:w-188.75 xl:h-150'>
          <img
            src={computerImg}
            alt='computer image'
            className=' block w-full h-full'
          />
        </div>
        {/* feature group */}
        <div className='flex flex-col gap-14 md:gap-16 md:w-87.5 self-center xl:justify-self-start'>
          {/* single feature */}
          <SingleFeature
            title='Quick Search'
            text='Easily search your snippets by content, category, web address,
              applications, and more.'
          />
          {/* single feature */}
          <SingleFeature
            title='iCloud Sync'
            text='Instantly saves and syncs snippets across all your devices.'
          />
          {/* single feature */}
          <SingleFeature
            title='Complete History'
            text='Retrieve any snippets from the first moment you started using your
              app.'
          />
        </div>
      </div>
    </article>
  );
};
export default SectionOne;

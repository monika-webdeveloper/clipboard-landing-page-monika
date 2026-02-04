const SingleIconFeature = ({ icon, text, description }) => {
  return (
    <div className='flex flex-col gap-10 items-center w-78 md:w-100 xl:w-87.5'>
      {/* icon container */}
      <div className=''>
        <img src={icon} alt='icon' className='w-full h-full' />
      </div>
      {/* feature description */}
      <div className='flex flex-col gap-4 items-center'>
        <h3 className='font-display text-2xl font-semibold leading-[125%] -tracking-[0.4px] text-gray-700'>
          {text}
        </h3>
        <p className='text-center text-gray-500 font-display text-base font-normal leding-[150%] tracking-[0.15px]'>
          {description}
        </p>
      </div>
    </div>
  );
};
export default SingleIconFeature;

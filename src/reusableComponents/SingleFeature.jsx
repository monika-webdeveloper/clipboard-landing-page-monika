const SingleFeature = ({ title, text }) => {
  return (
    <div className='flex flex-col gap-2'>
      <h3 className='text-gray-700 text-2xl leading-[125%] -leading-[0.4px] font-semibold text-center font-display xl:text-left'>
        {title}
      </h3>
      <p className='text-gray-500 text-base font-normal leading-[150%] tracking-[0.15px] text-center font-display xl:text-left'>
        {text}
      </p>
    </div>
  );
};
export default SingleFeature;

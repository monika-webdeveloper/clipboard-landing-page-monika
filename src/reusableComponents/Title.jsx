const Title = ({ text }) => {
  return (
    <h1 className='text-[32px] font-semibold font-display text-center leading-[125%] -tracking-[0.5px] text-gray-700 w-78 md:w-154 md:text-[40px] md:-tracking-[0.75px] xl:text-[46px] xl:w-full'>
      {text}
    </h1>
  );
};
export default Title;

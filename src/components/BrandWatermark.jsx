const BrandWatermark = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
      <img
        src="/images/veer-logo.png"
        alt=""
        className="
          w-[290px]
          select-none
          opacity-[0.035]
          sm:w-[320px]
          md:w-[360px]
          lg:w-[400px]
          xl:w-[400px]
        "
      />
    </div>
  );
};

export default BrandWatermark;

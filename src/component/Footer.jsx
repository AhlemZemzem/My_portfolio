import logo from "/image/logo.png";

const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full px-6 md:px-20 text-center md:text-left gap-8 md:gap-0">

      <div
        className="flex items-center justify-center"
      >
        <img 
          src={logo} 
          alt="logo" 
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-60 md:h-60"
        />
      </div>

      {/* TEXT */}
      <h1 className="text-white font-bold text-xl sm:text-2xl md:text-3xl max-w-md leading-normal">
        Step into the future through design
      </h1>

    </div>
  );
};

export default Footer;

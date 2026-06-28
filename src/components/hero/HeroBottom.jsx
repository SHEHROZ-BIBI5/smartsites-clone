 import img1 from '../../assets/hero/img1.svg';
import img2 from '../../assets/hero/img2.svg';
import img3 from '../../assets/hero/img3.svg';
import img4 from '../../assets/hero/img4.svg';
import img5 from '../../assets/hero/img5.svg';

const HeroBottom = ({ imageClass = "h-16", wrapperClass = "", children }) => {
  return (
    <div className={`mt-6 ${wrapperClass}`} data-aos="fade-down">
      <div className="flex flex-row items-center justify-center flex-wrap gap-4">
        {/* Default 5 logos */}
        <img src={img1} alt="Image 1" className={imageClass} />
        <img src={img2} alt="Image 2" className={imageClass} />
        <img src={img3} alt="Image 3" className={imageClass} />
        <img src={img4} alt="Image 4" className={imageClass} />
        <img src={img5} alt="Image 5" className={imageClass} />

        {/* Footer extra logos (if provided) */}
        {children}
      </div>
    </div>
  );
};

export default HeroBottom;

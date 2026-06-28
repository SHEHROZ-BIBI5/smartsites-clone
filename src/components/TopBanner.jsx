 import React from 'react';
import { Link } from "react-router-dom";

const TopBanner = () => {
  return (
    <div className="bg-yellow-400 text-black py-2 px-4 text-center">

      <Link to="/Generated-content">
      Join our next webinar “The Power of UGC” on 7/24!
      </Link>
    </div>
    );
};

export default TopBanner;

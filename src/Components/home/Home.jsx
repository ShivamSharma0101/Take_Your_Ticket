import React from "react";

const HomePage = () => {
  return (
    <div className="bg-transparent flex justify-center pt-16 p-5">
  <div className="flex justify-between w-full max-w-4xl items-center">
    {/* Left Side: Flights, Bus, Trains, Intl. Flights */}
    <div className="flex space-x-6">
      <a href="/flights/" role="link" aria-label="Flights icon">
        <div className="hidden md:flex space-x-2 items-bottom">
          <img
            src="//travel-assets-akamai.paytm.com/travel/mweb-train/assets/d33e55b2.svg"
            alt="Flights icon"
            height="25"
            width="25"
          />
          Flights
        </div>
      </a>
      <a href="/bus/" role="link" aria-label="Bus icon">
        <div className="rmBsm">Bus</div>
      </a>
      <a className="rRk1f" href="/trains" role="link" aria-label="Trains icon">
        <div className="flex space-x-2 items-center">
          <img
            src="//travel-assets-akamai.paytm.com/travel/mweb-train/assets/e398bd37.svg"
            alt="Trains icon"
            height="25"
            width="25"
          />
          Trains
        </div>
      </a>
    </div>

    {/* Right Side: 24X7 Help */}
    <div className="flex items-center space-x-2">
      <img
        src="//travel-assets-akamai.paytm.com/travel/mweb-train/assets/4d735178.svg"
        alt="24X7 Help Icon"
        className="C6hUB"
      />
      <div className="gyzPa">24X7 Help</div>
    </div>
  </div>
</div>

  );
};

export default HomePage;
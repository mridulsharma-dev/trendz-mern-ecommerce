import React from 'react';

const NewsLetter = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <div className="text-center bg-[#fbfbfb] mt-20 py-16 px-4 border-y border-gray-100">
      <p className="text-2xl font-medium text-gray-800 uppercase tracking-[0.2em]">
        Subscribe & Get 20% Off
      </p>
      
      <p className="text-gray-500 mt-4 font-light max-w-lg mx-auto text-sm sm:text-base">
        Join the Trendz community. Stay updated with our latest arrivals, exclusive offers, and style inspiration.
      </p>

      
      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:w-1/2 flex items-center mx-auto my-10 border border-gray-300 bg-white transition-all duration-300 focus-within:shadow-md"
      >
        <input
          type="email"
          placeholder="Enter your email address"
          required
          className="w-full sm:flex-1 outline-none px-4 py-4 text-sm font-light text-gray-700 bg-transparent"
        />
        <button
          type="submit"
          className="bg-black text-white px-8 sm:px-12 py-4 text-xs tracking-widest uppercase hover:bg-gray-800 transition-all duration-300 active:bg-gray-700"
        >
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
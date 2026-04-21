const CTAComponent = () => {
  return (
    <section className="bg-[#f2f1f0] text-gray-900 py-16 font-sans overflow-hidden w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row md:items-center md:justify-between space-y-8 md:space-y-0">
        {/* Text content area */}
        <div className="max-w-2xl">
          <h2 className="text-[#3c664c] text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4">
            Ready to elevate your hiring game?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-normal leading-relaxed">
            Stop recruiting manually. Start hiring intelligently.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#517961] text-white rounded-xl text-lg font-semibold hover:bg-[#3c664c] transition duration-200 shadow-md whitespace-nowrap"
          >
            Book a Demo
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#333] border border-gray-200 rounded-xl text-lg font-semibold hover:border-gray-300 transition duration-200 whitespace-nowrap"
          >
            Start for Free
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTAComponent;

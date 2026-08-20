const StatsGrid = () => {
  return (
    <div className="grid grid-cols-3 py-16 gap-4 p-8">
      {/* Card 1 */}
      <div className="h-40 bg-gray-200">
        <p>120+</p>
        <p>Collaborating with leading AI and technology providers.</p>
      </div>

      {/* Card 2 */}
      <div className="h-40 bg-gray-200">
        <p>100%</p>
        <p>Commitment to measurable</p>
        <p>
          "Their automation strategy completely reshaped how we work. It's
          efficient, intelligent, and seamless."
        </p>
      </div>

      {/* Card 3 — ONE grid child, containing TWO stacked boxes */}
      <div className="flex flex-col gap-4">
        <div className="h-20 bg-gray-200">
          <p>Data Points</p>
          <p>520k+</p>
        </div>
        <div className="h-20 bg-gray-200">
          <p>Continents</p>
          <p>20+</p>
        </div>
      </div>
    </div>
  );
};

export default StatsGrid;
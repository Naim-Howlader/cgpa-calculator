export function CGPADisplay({ cgpa }) {
  const getGradeColor = (gpa) => {
    if (gpa >= 3.7) return "from-green-500 to-emerald-500";
    if (gpa >= 3.0) return "from-blue-500 to-cyan-500";
    if (gpa >= 2.0) return "from-amber-500 to-orange-500";
    return "from-red-500 to-pink-500";
  };

  const getPerformanceText = (gpa) => {
    if (gpa >= 3.7) return "Excellent";
    if (gpa >= 3.0) return "Very Good";
    if (gpa >= 2.0) return "Good";
    if (gpa > 0) return "Needs Improvement";
    return "No Data";
  };

  return (
    <div
      className={`bg-gradient-to-br ${getGradeColor(
        cgpa
      )} rounded-2xl shadow-lg p-8 text-white`}
    >
      <p className="text-sm font-semibold opacity-90 mb-2">Your Current CGPA</p>
      <p className="text-5xl font-bold mb-2">{cgpa.toFixed(2)}</p>
      <p className="text-lg opacity-90 font-medium">
        {getPerformanceText(cgpa)}
      </p>
    </div>
  );
}

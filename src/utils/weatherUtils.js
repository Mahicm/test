// map a main weather string to a Tailwind-friendly background class
export function mapWeatherToBg(main) {
  switch ((main || "").toLowerCase()) {
    case "clear":
      return "bg-gradient-to-b from-yellow-200 via-sky-200 to-sky-500";
    case "clouds":
      return "bg-gradient-to-b from-slate-200 via-slate-300 to-slate-500";
    case "rain":
    case "drizzle":
      return "bg-gradient-to-b from-slate-400 via-slate-600 to-gray-800";
    case "thunderstorm":
      return "bg-gradient-to-b from-gray-600 via-gray-800 to-black";
    case "snow":
      return "bg-gradient-to-b from-blue-100 via-blue-50 to-sky-200";
    default:
      return "bg-gradient-to-b from-slate-100 via-white to-sky-100";
  }
}

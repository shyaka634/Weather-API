export default function WeatherCard({ data }) {
  if (!data) return null;

  const { name, main, weather, wind } = data;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center w-80">
      <h2 className="text-2xl font-bold mb-2">{name}</h2>
      <p className="text-gray-600 capitalize">{weather[0].description}</p>
      <p className="text-5xl font-semibold my-3">{Math.round(main.temp)}°C</p>
      <div className="flex justify-center gap-4 text-gray-700">
        <p>💨 {wind.speed} m/s</p>
        <p>💧 {main.humidity}%</p>
      </div>
    </div>
  );
}

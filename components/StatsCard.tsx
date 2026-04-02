type StatsCardProps = {
  title: string;
  value: string | number;
  color?: "blue" | "green" | "purple";
};

const colors = {
  blue: "text-blue-600",
  green: "text-green-600",
  purple: "text-purple-600",
};

export default function StatsCard({
  title,
  value,
  color = "blue",
}: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-gray-600 text-sm font-semibold">
        {title}
      </h3>

      <p className={`text-4xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
}
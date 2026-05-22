const services = [
  {
    name: "OpenAI API",
    status: "Online",
  },
  {
    name: "Database",
    status: "Healthy",
  },
  {
    name: "Redis Cache",
    status: "Stable",
  },
  {
    name: "Auth Service",
    status: "Operational",
  },
];

function ApiHealth() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

      <h2 className="text-xl font-semibold mb-5">
        API Health Status
      </h2>

      <div className="space-y-4">

        {services.map((service, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-950 rounded-xl p-4"
          >

            <p className="text-white font-medium">
              {service.name}
            </p>

            <span className="text-green-400 text-sm font-semibold">
              ● {service.status}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ApiHealth;


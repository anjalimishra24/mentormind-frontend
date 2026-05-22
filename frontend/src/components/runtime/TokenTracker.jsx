function TokenTracker() {

  const tokenData = [
    {
      model: "GPT-4",
      tokens: "8.2K",
      cost: "$12.40",
    },
    {
      model: "Claude",
      tokens: "4.1K",
      cost: "$6.10",
    },
    {
      model: "Gemini",
      tokens: "2.2K",
      cost: "$3.50",
    },
  ];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

      <h2 className="text-xl font-semibold mb-5">
        Token Usage Tracker
      </h2>

      <div className="space-y-4">

        {tokenData.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-950 rounded-xl p-4"
          >

            <div>
              <p className="font-medium text-white">
                {item.model}
              </p>

              <p className="text-sm text-gray-400">
                {item.tokens} tokens used
              </p>
            </div>

            <span className="text-violet-400 font-semibold">
              {item.cost}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TokenTracker;

function SuggestedQuestions({ onSelect }) {

  const questions = [
    "React interview questions",
    "Docker viva questions",
    "HR mock interview",
    "DBMS viva preparation",
    "Coding round practice",
    "Node.js interview",
  ];

  return (

    <div className="flex flex-wrap gap-3">

      {questions.map((question, index) => (

        <button
          key={index}
          onClick={() => onSelect(question)}
          className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-violet-600/20 hover:border-violet-500/20 hover:text-white transition-all duration-300 backdrop-blur-xl"
        >

          {question}

        </button>

      ))}

    </div>

  );
}

export default SuggestedQuestions;
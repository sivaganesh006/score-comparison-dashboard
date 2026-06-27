import ScoreCard from "../components/scorecard";
import Comments from "../components/comments";
import { aiEvaluation, humanEvaluation } from "../data/scoredata";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-700">
        Score Comparison Dashboard
      </h1>

      <p className="text-center text-gray-600 mt-2 mb-8">
        Compare AI and Human Evaluation Results
      </p>

      <div className="flex justify-center gap-6 flex-wrap">
        <ScoreCard
          title="AI Evaluation"
          data={aiEvaluation}
        />

        <ScoreCard
          title="Human Evaluation"
          data={humanEvaluation}
        />
      </div>

      <div className="max-w-4xl mx-auto">
        <Comments
          aiComment={aiEvaluation.comment}
          humanComment={humanEvaluation.comment}
        />
      </div>
    </div>
  );
}

export default Dashboard;
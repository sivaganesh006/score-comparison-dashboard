import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";

function ScoreCard({ title, data }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-80 hover:scale-105 hover:shadow-2xl transition-all duration-300">

      <div className="flex justify-between items-start mb-4 gap-2">
        <h2 className="text-2xl font-bold text-blue-600">
          {title}
        </h2>

        {data.rating > 4.5 && (
          <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            🏆 Winner
          </span>
        )}
      </div>

      <Box className="mb-5">
        <p className="font-semibold mb-2">⭐ Rating</p>

        <Rating
          value={data.rating}
          precision={0.1}
          readOnly
        />

        <p className="text-gray-500 mt-1">
          {data.rating} / 5
        </p>
      </Box>

      <div className="space-y-3">

        <p className="text-lg">
          🎯 <strong>Accuracy:</strong>{" "}
          <span className="text-green-600 font-bold">
            {data.accuracy}%
          </span>
        </p>

        <p className="text-lg">
          📝 <strong>Grammar:</strong>{" "}
          <span className="text-blue-600 font-bold">
            {data.grammar}%
          </span>
        </p>

        <p className="text-lg">
          🎨 <strong>Tone:</strong>{" "}
          <span className="text-purple-600 font-bold">
            {data.tone}%
          </span>
        </p>

      </div>

    </div>
  );
}

export default ScoreCard;
function Comments({ aiComment, humanComment }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-600 mb-6">
        Comments
      </h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          🤖 AI Evaluation
        </h3>

        <p className="text-gray-600">
          {aiComment}
        </p>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          👨 Human Evaluation
        </h3>

        <p className="text-gray-600">
          {humanComment}
        </p>
      </div>
    </div>
  );
}

export default Comments;
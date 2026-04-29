export default function Workflow() {
  return (
    <div className="bg-white rounded-lg shadow p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4">🧠 AI Development Workflow (Senior Level)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <h3 className="font-semibold text-lg">1. Define & Decompose</h3>
          <p className="text-gray-600">Break features into small, verifiable tasks. Use AI for brainstorming edge cases.</p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">2. Prompt Strategically</h3>
          <p className="text-gray-600">Provide context, format examples, and iterate with follow‑up prompts.</p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">3. Validate & Test</h3>
          <p className="text-gray-600">Always review generated code, add unit tests, and run static analysis.</p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">4. Refactor & Document</h3>
          <p className="text-gray-600">Use AI to suggest refactorings and generate documentation comments.</p>
        </div>
      </div>
    </div>
  );
}

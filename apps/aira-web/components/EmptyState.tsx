export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h2 className="text-xl font-semibold mb-2">No rules yet</h2>
      <p className="text-gray-500 mb-6 max-w-md">
        Create your first rule to let AiRA automatically manage your messages,
        reminders, and notifications for you.
      </p>
      <button className="bg-black text-white px-5 py-2 rounded-lg hover:opacity-80 transition">
        Create your first rule
      </button>
    </div>
  );
}

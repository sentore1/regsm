import AdminShell from '../../AdminShell'
import JournalForm from '../JournalForm'

export default function NewJournalPage() {
  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Journal</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new journal on the platform.</p>
        </div>
        <JournalForm mode="new" />
      </div>
    </AdminShell>
  )
}

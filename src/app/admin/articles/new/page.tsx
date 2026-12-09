import AdminShell from '../../AdminShell'
import ArticleForm from '../ArticleForm'

export default function NewArticlePage() {
  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Article</h1>
          <p className="text-sm text-gray-500 mt-1">Add an article to a journal. Set status to Published to make it live.</p>
        </div>
        <ArticleForm mode="new" />
      </div>
    </AdminShell>
  )
}

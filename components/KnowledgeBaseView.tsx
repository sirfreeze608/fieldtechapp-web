import React, { useState, useMemo } from 'react';
import { KnowledgeArticle, User } from '../types';

interface KnowledgeBaseViewProps {
  articles: KnowledgeArticle[];
  onSave: (article: KnowledgeArticle) => void;
  onDelete: (articleId: string) => void;
  users: { [key: string]: User };
  currentUser: User;
}

// Modal for editing/creating articles
const ArticleEditor: React.FC<{
    article: KnowledgeArticle | null;
    onSave: (article: KnowledgeArticle) => void;
    onClose: () => void;
    currentUser: User;
}> = ({ article, onSave, onClose, currentUser }) => {
    const [title, setTitle] = useState(article?.title || '');
    const [content, setContent] = useState(article?.content || '');
    const [tags, setTags] = useState(article?.tags?.join(', ') || '');

    const handleSave = () => {
        const articleToSave: KnowledgeArticle = {
            id: article?.id || `KB-${Date.now()}`,
            title: title.trim(),
            content: content.trim(),
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
            authorId: article?.authorId || currentUser.id,
            lastModified: new Date().toISOString(),
        };
        onSave(articleToSave);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-2xl border border-gray-700">
                <h2 className="text-2xl font-bold mb-4">{article ? 'Edit Article' : 'New Article'}</h2>
                <div className="space-y-4">
                    <input type="text" placeholder="Article Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <textarea placeholder="Article Content (Markdown supported)" value={content} onChange={e => setContent(e.target.value)} className="w-full bg-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-64" />
                    <input type="text" placeholder="Tags (comma-separated)" value={tags} onChange={e => setTags(e.target.value)} className="w-full bg-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="flex justify-end gap-4 mt-6">
                    <button onClick={onClose} className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500">Cancel</button>
                    <button onClick={handleSave} disabled={!title.trim() || !content.trim()} className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50">Save Article</button>
                </div>
            </div>
        </div>
    );
};


const KnowledgeBaseView: React.FC<KnowledgeBaseViewProps> = ({ articles, onSave, onDelete, users, currentUser }) => {
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    if (!searchQuery) return articles;
    return articles.filter(
      article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [articles, searchQuery]);

  const handleEdit = (article: KnowledgeArticle) => {
    setSelectedArticle(article);
    setIsEditing(true);
  };

  const handleCreateNew = () => {
    setSelectedArticle(null);
    setIsEditing(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {isEditing && <ArticleEditor article={selectedArticle} onSave={onSave} onClose={() => setIsEditing(false)} currentUser={currentUser} />}
      <div className="lg:col-span-1 flex flex-col gap-4">
        <div className="flex justify-between items-center">
             <h2 className="text-2xl font-bold">Knowledge Base</h2>
             <button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">New Article</button>
        </div>
        <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full p-2 bg-gray-700 rounded"
        />
        <div className="bg-gray-800 rounded-lg border border-gray-700 flex-1 overflow-y-auto">
            <ul>
                {filteredArticles.map(article => (
                    <li key={article.id} onClick={() => setSelectedArticle(article)} className={`p-4 cursor-pointer hover:bg-gray-700/50 border-b border-gray-900 ${selectedArticle?.id === article.id ? 'bg-blue-600/20' : ''}`}>
                        <h4 className="font-bold text-gray-200">{article.title}</h4>
                        <p className="text-sm text-gray-400 truncate">{article.content}</p>
                    </li>
                ))}
            </ul>
        </div>
      </div>
      <div className="lg:col-span-2 bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700 overflow-y-auto">
        {selectedArticle ? (
          <div>
            <div className="flex justify-between items-start">
                <h3 className="text-3xl font-bold mb-2">{selectedArticle.title}</h3>
                <div className="flex gap-2">
                    <button onClick={() => handleEdit(selectedArticle)} className="text-sm text-blue-400 hover:underline">Edit</button>
                    <button onClick={() => onDelete(selectedArticle.id)} className="text-sm text-red-400 hover:underline">Delete</button>
                </div>
            </div>
            <div className="text-xs text-gray-500 mb-4">
                By {users[selectedArticle.authorId]?.name || 'Unknown'} on {new Date(selectedArticle.lastModified).toLocaleDateString()}
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{selectedArticle.content}</div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">Select an article to read</div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeBaseView;

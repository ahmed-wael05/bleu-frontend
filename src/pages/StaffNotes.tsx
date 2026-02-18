import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockStaffNotes } from '@/data/mockData';
import { StaffNote } from '@/lib/types';
import { Send, MessageSquare } from 'lucide-react';

export default function StaffNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<StaffNote[]>(mockStaffNotes);
  const [newNote, setNewNote] = useState('');

  const addNote = () => {
    if (!newNote.trim() || !user) return;
    const note: StaffNote = {
      id: Date.now().toString(),
      authorId: user.id,
      authorName: `${user.name} (${user.shift.charAt(0).toUpperCase() + user.shift.slice(1)})`,
      shift: user.shift,
      content: newNote.trim(),
      createdAt: new Date().toISOString(),
    };
    setNotes(prev => [note, ...prev]);
    setNewNote('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Staff Notes</h1>
        <p className="text-sm text-muted-foreground mt-1">Share updates between shifts</p>
      </div>

      {/* New Note */}
      <div className="bg-card rounded-xl p-5 card-shadow border border-border">
        <div className="flex gap-3">
          <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-semibold flex-shrink-0 mt-1">
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Leave a note for the next shift..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent placeholder:text-muted-foreground"
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={addNote}
                disabled={!newNote.trim()}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> Post Note
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Feed */}
      <div className="space-y-3">
        {notes.map(note => (
          <div key={note.id} className="bg-card rounded-xl p-5 card-shadow border border-border hover:card-shadow-hover transition-shadow">
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                note.shift === 'morning' ? 'bg-warning/10 text-warning' : 'bg-accent/10 text-accent'
              }`}>
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-foreground">{note.authorName}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                    note.shift === 'morning' ? 'bg-warning/10 text-warning' : 'bg-accent/10 text-accent'
                  }`}>
                    {note.shift}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(note.createdAt).toLocaleDateString()} at {new Date(note.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-sm text-foreground mt-2 leading-relaxed">{note.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

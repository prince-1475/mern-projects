
import { useState, useEffect } from "react";

function App() {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem("notes");

        if (savedNotes !== null) {
            return JSON.parse(savedNotes);
        }

        return [
            {
                id: 1,
                title: "Learn React",
                description: "Practice useState",
                pinned: false,
                category: "Study",
            },
        ];
    });

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("Study");
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            return;
        }

        if (editingId !== null) {
            setNotes((previousNotes) =>
                previousNotes.map((note) =>
                    note.id === editingId
                        ? { ...note, title, description, category }
                        : note
                )
            );

            setEditingId(null);
        } else {
            const newNote = {
                id: Date.now(),
                title,
                description,
                category,
                pinned: false,
            };

            setNotes((previousNotes) => [...previousNotes, newNote]);
        }

        setTitle("");
        setDescription("");
        setCategory("Study");
    }

    function handleDelete(id) {
        setNotes((previousNotes) =>
            previousNotes.filter((note) => note.id !== id)
        );
    }

    function handleEdit(note) {
        setTitle(note.title);
        setDescription(note.description);
        setCategory(note.category || "Study");
        setEditingId(note.id);
    }

    function handlePin(id) {
        setNotes((previousNotes) =>
            previousNotes.map((note) =>
                note.id === id
                    ? { ...note, pinned: !note.pinned }
                    : note
            )
        );
    }

    const filteredNotes = notes
        .filter((note) => {
            const matchesSearch =
                note.title.toLowerCase().includes(searchText.toLowerCase()) ||
                note.description.toLowerCase().includes(searchText.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                (note.category || "Study") === selectedCategory;

            return matchesSearch && matchesCategory;
        })
        .sort(
            (a, b) =>
                Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))
        );

    const inputClasses =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

    const secondaryButton =
        "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-100";

    return (
        <div className="min-h-screen px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <header className="mb-8 flex flex-wrap items-center justify-between gap-5 sm:mb-10">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
                            N
                        </div>
                        <div>
                            <p className="text-sm font-bold tracking-tight text-slate-900">Notely</p>
                            <p className="text-xs font-medium text-slate-500">Your personal workspace</p>
                        </div>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
                        {notes.length} {notes.length === 1 ? "note" : "notes"} saved
                    </span>
                </header>

                <section className="mb-8 overflow-hidden rounded-3xl bg-slate-900 px-6 py-8 text-white shadow-xl shadow-slate-200 sm:px-10 sm:py-10">
                    <div className="max-w-2xl">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
                            A little space for big ideas
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Keep your thoughts in one place.
                        </h1>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                            Capture what matters, find it when you need it, and make room for your next great idea.
                        </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
                        <span className="rounded-full bg-white/10 px-3 py-1.5">{notes.filter((note) => note.pinned).length} pinned</span>
                        <span className="rounded-full bg-white/10 px-3 py-1.5">{filteredNotes.length} currently showing</span>
                    </div>
                </section>

                <main>
                    <section className="mb-10 rounded-3xl border border-white bg-white/90 p-5 shadow-xl shadow-slate-200/70 backdrop-blur sm:p-8">
                        <div className="mb-6 flex items-start gap-4">
                            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600 sm:flex">
                                +
                            </div>
                            <div>
                                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                                    {editingId !== null ? "Edit your note" : "Create a note"}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {editingId !== null
                                        ? "Make a quick update to your thoughts."
                                        : "A quick place to save something worth remembering."}
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Note title
                                    </label>
                                    <input
                                        id="title"
                                        type="text"
                                        placeholder="e.g. Ideas for the weekend"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className={inputClasses}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="note-category" className="mb-2 block text-sm font-semibold text-slate-700">
                                        Category
                                    </label>
                                    <select
                                        id="note-category"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className={inputClasses}
                                    >
                                        <option value="Study">Study</option>
                                        <option value="Work">Work</option>
                                        <option value="Personal">Personal</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-700">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    placeholder="Write your thoughts here..."
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className={`${inputClasses} resize-y`}
                                />
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                                >
                                    {editingId !== null ? "Save changes" : "Add note"}
                                </button>
                                {editingId !== null && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingId(null);
                                            setTitle("");
                                            setDescription("");
                                            setCategory("Study");
                                        }}
                                        className={secondaryButton}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>

                    <section>
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Your workspace</p>
                                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Your notes</h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {filteredNotes.length} shown <span className="mx-1 text-slate-300">/</span> {notes.length} total
                                </p>
                            </div>
                            <div className="grid w-full gap-3 sm:w-auto sm:min-w-[390px] sm:grid-cols-[1fr_180px]">
                                <input
                                    type="search"
                                    aria-label="Search notes"
                                    placeholder="Search your notes..."
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    className={inputClasses}
                                />
                                <select
                                    aria-label="Filter by category"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className={inputClasses}
                                >
                                    <option value="All">All categories</option>
                                    <option value="Study">Study</option>
                                    <option value="Work">Work</option>
                                    <option value="Personal">Personal</option>
                                </select>
                            </div>
                        </div>

                        {filteredNotes.length === 0 ? (
                            <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-5 py-16 text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600">✦</div>
                                <h3 className="text-lg font-semibold text-slate-800">No notes found</h3>
                                <p className="mt-2 text-sm text-slate-500">
                                    Try another search or choose a different category.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredNotes.map((note) => {
                                    const categoryStyles = {
                                        Study: "border-t-violet-400 bg-violet-50/60",
                                        Work: "border-t-sky-400 bg-sky-50/60",
                                        Personal: "border-t-rose-400 bg-rose-50/60",
                                    };
                                    const badgeStyles = {
                                        Study: "bg-violet-100 text-violet-700",
                                        Work: "bg-sky-100 text-sky-700",
                                        Personal: "bg-rose-100 text-rose-700",
                                    };
                                    const noteCategory = note.category || "Study";

                                    return (
                                        <article
                                            key={note.id}
                                            className={`flex min-w-0 flex-col rounded-2xl border border-slate-200 border-t-4 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg ${categoryStyles[noteCategory] || categoryStyles.Study}`}
                                        >
                                            <div className="mb-4 flex items-start justify-between gap-3">
                                                <h3 className="wrap-break-words text-lg font-bold leading-snug text-slate-900">
                                                    {note.title}
                                                </h3>
                                                {note.pinned && (
                                                    <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                                                        Pinned
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mb-5 flex-1 whitespace-pre-wrap wrap-break-words text-sm leading-6 text-slate-600">
                                                {note.description}
                                            </p>
                                            <div className="mb-4">
                                                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[noteCategory] || badgeStyles.Study}`}>
                                                    {noteCategory}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap gap-2 border-t border-slate-200/70 pt-4">
                                                <button type="button" onClick={() => handlePin(note.id)} className={secondaryButton}>
                                                    {note.pinned ? "Unpin" : "Pin"}
                                                </button>
                                                <button type="button" onClick={() => handleEdit(note)} className={secondaryButton}>
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(note.id)}
                                                    className="rounded-lg border border-red-100 bg-white/80 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-4 focus:ring-red-100"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                </main>

                <footer className="mt-12 pb-4 text-center text-sm text-slate-400">
                    Thoughtfully made for all the things you want to remember.
                </footer>
            </div>
        </div>
    );
}

export default App;

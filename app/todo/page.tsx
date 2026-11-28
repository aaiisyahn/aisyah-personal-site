import TodoApp from "./_components/todo-app";

export default function TodoPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium tracking-wide text-[#BD8994]">ORGANIZE YOUR DAY</p>
        <h1 className="text-[30px] font-bold tracking-tight text-[#493B3E] sm:text-4xl">
          My Todo List
        </h1>
        <p className="mt-2 text-sm text-[#827477]">
          Keep your tasks organized and get things done.
        </p>
      </header>

      <TodoApp />
    </main>
  );
}

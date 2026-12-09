
const discoveries = [
  {
    title: "Culture & Heritage",
    description: "Preserving traditions, practices and stories across generations.",
  },
  {
    title: "History & Civilisations",
    description: "Connecting historical records, people and events.",
  },
  {
    title: "Myths & Mysteries",
    description: "Exploring legends, ancient beliefs and unexplained stories.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ee] text-[#183d30]">
      <nav className="flex justify-between items-center px-8 py-6 border-b border-[#d5b779]">
        <h1 className="text-3xl font-bold tracking-widest">LUMEN</h1>
        <span className="text-sm">KNOWLEDGE • MEMORY • DISCOVERY</span>
      </nav>

      <section className="px-8 py-24 text-center bg-[#183d30] text-white">
        <p className="text-[#d5b779] tracking-[0.3em] mb-5">
          A WORLD OF HUMAN KNOWLEDGE
        </p>
        <h2 className="text-5xl md:text-7xl font-serif mb-6">
          Every Story Deserves to Live.
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-200">
          LUMEN is an AI-assisted knowledge preservation and discovery
          platform connecting information, evidence, cultures and
          stories across generations.
        </p>
        <a href="#discover" className="inline-block mt-9 bg-[#d5b779] text-[#183d30] px-8 py-3 rounded">
          Explore LUMEN
        </a>
      </section>

      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif mb-5">What is LUMEN?</h2>
        <p className="text-lg leading-8">
          LUMEN is designed to collect, organise, preserve and
          connect valuable human knowledge. It brings original
          evidence such as photographs, documents and historical
          records together with structured information in one
          searchable digital environment.
        </p>
      </section>

      <section id="discover" className="px-8 py-14 bg-white">
        <h2 className="text-3xl font-serif text-center mb-10">
          Discover Knowledge
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {discoveries.map((item) => (
            <article key={item.title} className="p-7 border border-[#d5b779] rounded-xl">
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="leading-7">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif mb-5">
          Information, Technology & Preservation
        </h2>
        <p className="text-lg leading-8">
          LUMEN demonstrates the practical application of
          Information Science through information collection,
          classification, organisation, database storage,
          retrieval and dissemination. It also supports Media
          Studies through the preservation and communication
          of information using digital media.
        </p>
      </section>

      <footer className="bg-[#183d30] text-white text-center p-8">
        <h2 className="text-2xl font-serif mb-2">LUMEN</h2>
        Preserving knowledge. Connecting humanity.
      </footer>
    </main>
  );
}

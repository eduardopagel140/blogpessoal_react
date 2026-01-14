function Home() {
  return (
    <>
      <main className="bg-slate-50 flex justify-center">
        <section className="container grid grid-cols-2 text-slate-800">
          <article className="flex flex-col gap-4 items-center justify-center py-4">
             <h1 className="text-5xl font-bold">Seja Bem Vindo!</h1>
             <p className="text-x1 text-slate-500">Expresse aqui seus pensamentos e opiniões</p>
             <button className="rounded bg-indigo-500 text-white border-white border-solid border-2 py-2 px-4">
                Nova Postagem
                </button>
          </article>
          <figure className="flex justify-center">
            <img src="https://i.imgur.com/fyfri1v.png" alt="Imagem Página Home" className="w-2/3" />
          </figure>
        </section>
      </main>
    </>
  );
}
export default Home;

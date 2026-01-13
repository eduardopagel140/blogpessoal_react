function Home() {
  return(
    <>
    <main>
      <section style={{
        display:"grid",
        gridTemplateColumns:"1fr 1fr",
        backgroundColor:"#5f46c4",
        width:"100%",
        maxWidth:"1280px",
      }}>
        <article style={{
          display:"flex",
          flexDirection:"column",
          gap:"1rem",
          alignItems:"center",
          justifyContent:"center",
          paddingTop:"1rem",
          paddingBottom:"1rem",
          color:"#fff",
        }}>
          <h1 style={{
            fontSize:"3rem",
            fontWeight:"bold",
          }}>
            Seja Bem-Vindo!
            </h1>
          <p style={{
            fontSize:"1.25rem",
          }}>
            Expresse aqui seus pensamentos e opiniões
            </p>
          <button style={{
            background:"transparent",
            color:"#fff",
            border:"2px solid #fff",
            borderRadius:"5px",
            padding:"0.5rem 1rem",
          }}>
            Nova Postagem
            </button>
        </article>
        <figure>
          <img 
            src="https://i.imgur.com/fyfri1v.png" 
            alt="" 
            width={"66%"} 
            />
        </figure>
      </section>
    </main>
    </>
  )
}
export default Home
function Produtos() {
  const produtos = [
    {
      nome: "X-Burguer",
      preco: "18,90"
    },
    {
      nome: "X-Salada",
      preco: "20,90"
    },
    {
      nome: "X-Bacon",
      preco: "24,90"
    }
  ];

  return (
    <section>
      <h2>Cardápio</h2>

      {produtos.map((item, index) => (
        <div key={index}>
          <h3>{item.nome}</h3>
          <p>R$ {item.preco}</p>
        </div>
      ))}
    </section>
  );
}

export default Produtos;

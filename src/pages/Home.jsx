import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
  });

  // Simulação de API
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Camiseta React",
          preco: 79.90,
          descricao: "Camiseta estilosa para devs",
        },
        {
          id: 2,
          nome: "Caneca JavaScript",
          preco: 39.90,
          descricao: "Caneca para codar com café",
        },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.nome || !form.preco || !form.descricao) return;

    setProdutos([
      ...produtos,
      {
        id: Date.now(),
        nome: form.nome,
        preco: form.preco,
        descricao: form.descricao,
      },
    ]);

    setForm({ nome: "", preco: "", descricao: "" });
  }

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="nome"
          placeholder="Nome do produto"
          value={form.nome}
          onChange={handleChange}
        />

        <input
          type="number"
          name="preco"
          placeholder="Preço"
          value={form.preco}
          onChange={handleChange}
        />

        <textarea
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      {loading ? (
        <p>Carregando produtos...</p>
      ) : (
        <div className="lista-produtos">
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
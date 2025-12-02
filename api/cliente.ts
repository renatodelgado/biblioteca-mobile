const API_URL = "http://192.168.0.53:3333/api/livros";

import type { Livro } from "../types/livro";

export const api = {
  async getLivros(): Promise<Livro[]> {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Falha ao carregar livros");
      const data = await res.json();
      return data.map((item: any) => ({
        ...item,
        disponivel: item.disponivel === true || item.disponivel === "true",
      }));
    } catch (err) {
      throw new Error("Sem conexão com o servidor. Verifique sua rede.");
    }
  },

  async createLivro(livro: Omit<Livro, "id">): Promise<Livro> {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(livro),
      });

      if (!res.ok) {
        const erro = await res.text();
        if (erro.includes("ISBN")) {
          throw new Error("Este ISBN já está cadastrado!");
        }
        throw new Error("Erro ao salvar. Verifique os dados.");
      }

      const data = await res.json();
      return data;
    } catch (err: any) {
      if (err.message.includes("network")) {
        throw new Error("Sem internet. Tente novamente.");
      }
      throw err;
    }
  },

  async updateLivro(id: number, livro: Partial<Livro>): Promise<Livro> {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(livro),
      });

      if (!res.ok) {
        const erro = await res.text();
        if (erro.includes("ISBN")) {
          throw new Error("Este ISBN já está sendo usado por outro livro!");
        }
        throw new Error("Erro ao atualizar.");
      }

      return await res.json();
    } catch {
      throw new Error("Erro de conexão ao atualizar.");
    }
  },

  async deleteLivro(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Erro ao excluir livro.");
  },
};
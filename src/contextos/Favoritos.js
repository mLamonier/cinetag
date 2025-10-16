import { createContext, useContext, useState } from "react";

export const FavoritosContext = createContext();

FavoritosContext.displayName = "Favoritos";

export default function FavoritosProvider({ children }) {
  const [favorito, setFavorito] = useState([]);

  return (
    <FavoritosContext.Provider value={{ favorito, setFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritoContext() {
  const { favorito, setFavorito } = useContext(FavoritosContext);

  function adicionarFavorito(novoFavorito) {
    //aqui faz a verificação se o novoFavorito já existe dentro da lista
    const favoritoRepetido = favorito.some(
      (item) => item.id === novoFavorito.id
    );

    //armazena a lista dentro da variável novaLista
    let novaLista = [...favorito];

    //se o favorito não existir, cai nesta condicional, inserindo ele na lista
    if (!favoritoRepetido) {
      novaLista.push(novoFavorito);
      return setFavorito(novaLista);
    }

    //se o favorito existir, para não ficar repetido, a função filter criar uma nova lista sem aquele novoFavorito
    novaLista = favorito.filter(((favorito) => favorito.id !== novoFavorito.id))
    return setFavorito(novaLista);
  }
  return {
    favorito,
    adicionarFavorito,
  };
}

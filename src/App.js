import { useEffect, useState } from "react";
// import "./App.css"

export default function App() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const response = await fetch("http://localhost:3000/users"); //await = aguarde (pois é uma função assíncrona)
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Erro: erro na busca de usuários", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, [])

  return (
    <div>
      <h2>Lista de Usuários</h2>
      {users.length === 0 ?
        (<p>Não há usuários!</p>)
        :
        (users.map((u) =>
        (
          <div key={u.id}>
            <strong>{u.name}</strong> {u.email}
          </div>
        ))
        )}
    </div>
  );
}
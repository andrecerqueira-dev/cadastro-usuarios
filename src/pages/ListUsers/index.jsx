import { useEffect, useState } from "react";
import api from "../../services/api";
import Button from "../../components/Button";
import TopBackground from "../../components/Button/TopBackground";
import Trash from "../../assets/trash.svg";
import { useNavigate } from "react-router-dom";
import {
  Container,
  ContainerUsers,
  CardUsers,
  TrashIcon,
  Title,
  AvatarUser,
} from "./styles";

function ListUsers() {
  const [users, setUsers] = useState([]);
  const [userGenders] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuarios");

      setUsers(data);
    }
    getUsers();
  }, []);

  async function deleteUsers(id){
    await api.delete(`/usuarios/${id}`)

    const upadatedUsers = users.filter(user => user.id !== id)
    setUsers(upadatedUsers)
  }

  return (
    <Container>
      <TopBackground />
      <Title>Lista de Usuários</Title>

      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUser
              src={`https://api.dicebear.com/9.x/avataaars/svg?seed=$
                {encodeURIComponent(user.name)}&facialHairProbability=
                ${userGenders[user.id] === "male" ? 100 : 0}`}
            />
            <div>
              <h3>{user.name}</h3>
              <p>{user.age}</p>
              <p>{user.email}</p>
            </div>
            <TrashIcon src={Trash} alt="icone-lixo" onClick={() => deleteUsers(user.id)} />
          </CardUsers>
        ))}
      </ContainerUsers>

      <Button type="button" onClick={() => navigate("/")}>Voltar</Button>
    </Container>
  );
}

export default ListUsers;

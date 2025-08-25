function Tarefas() {
  const Tarefas = [
    { id: 1, nome: 'Jogar' },
    { id: 2, nome: 'Programar' },
    { id: 3, nome: 'Comer' }
  ];
 
  return (
    <ul>
      {Tarefas.map(Tarefas => (
        <li key={Tarefas.id}>{Tarefas.nome}</li>
      ))}
    </ul>
  );
}

export default Tarefas;
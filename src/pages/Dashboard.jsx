import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`

const Header = styled.div`
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`

const LogoutButton = styled.button`
  padding: 10px 20px;
  background: #e53e3e;
  color: white;
  border: none;
  border-radius: 8px;
  
  &:hover {
    background: #c53030;
  }
`

const Card = styled.div`
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`

const Input = styled.input`
  padding: 10px;
  margin: 5px;
  border: 1px solid #ddd;
  border-radius: 8px;
`

const Button = styled.button`
  padding: 10px 20px;
  background: #48bb78;
  color: white;
  border: none;
  border-radius: 8px;
  margin: 5px;
  
  &:hover {
    background: #38a169;
  }
`

const DeleteButton = styled(Button)`
  background: #fc8181;
  
  &:hover {
    background: #f56565;
  }
`

const GastoItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  margin: 5px 0;
  background: #f7fafc;
  border-radius: 8px;
`

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
`

const StatCard = styled.div`
  background: linear-gradient(135deg, ${props => props.color || '#667eea'} 0%, ${props => props.color2 || '#764ba2'} 100%);
  color: white;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  
  h3 {
    font-size: 14px;
    opacity: 0.9;
  }
  
  p {
    font-size: 28px;
    font-weight: bold;
    margin-top: 10px;
  }
`

function Dashboard({ user, setUser }) {
  const navigate = useNavigate()
  const [rendaMensal, setRendaMensal] = useState(user?.rendaMensal || 0)
  const [gastoNome, setGastoNome] = useState('')
  const [gastoValor, setGastoValor] = useState('')
  const [gastosFixos, setGastosFixos] = useState(user?.gastosFixos || [])
  const [gastosVariaveis, setGastosVariaveis] = useState(user?.gastosVariaveis || [])
  const [tipoGasto, setTipoGasto] = useState('fixo')

  useEffect(() => {
    if (user) {
      const updatedUser = { ...user, rendaMensal, gastosFixos, gastosVariaveis }
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const userIndex = users.findIndex(u => u.id === user.id)
      if (userIndex !== -1) {
        users[userIndex] = updatedUser
        localStorage.setItem('users', JSON.stringify(users))
        localStorage.setItem('user', JSON.stringify(updatedUser))
        setUser(updatedUser)
      }
    }
  }, [rendaMensal, gastosFixos, gastosVariaveis])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  const addGasto = () => {
    if (!gastoNome || !gastoValor) return
    
    const novoGasto = {
      id: Date.now(),
      nome: gastoNome,
      valor: parseFloat(gastoValor)
    }
    
    if (tipoGasto === 'fixo') {
      setGastosFixos([...gastosFixos, novoGasto])
    } else {
      setGastosVariaveis([...gastosVariaveis, novoGasto])
    }
    
    setGastoNome('')
    setGastoValor('')
  }

  const removeGasto = (id, tipo) => {
    if (tipo === 'fixo') {
      setGastosFixos(gastosFixos.filter(g => g.id !== id))
    } else {
      setGastosVariaveis(gastosVariaveis.filter(g => g.id !== id))
    }
  }

  const totalFixos = gastosFixos.reduce((sum, g) => sum + g.valor, 0)
  const totalVariaveis = gastosVariaveis.reduce((sum, g) => sum + g.valor, 0)
  const totalGastos = totalFixos + totalVariaveis
  const saldo = rendaMensal - totalGastos

  const dadosGrafico = [
    { name: 'Gastos Fixos', value: totalFixos },
    { name: 'Gastos Variáveis', value: totalVariaveis },
    { name: 'Saldo Restante', value: saldo > 0 ? saldo : 0 }
  ]

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1']

  return (
    <Container>
      <Header>
        <h1>💰 Controle Financeiro</h1>
        <div>
          <Button onClick={() => navigate('/profile')}>Perfil</Button>
          <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
        </div>
      </Header>

      <Card>
        <h2>Renda Mensal</h2>
        <Input 
          type="number" 
          placeholder="Renda mensal"
          value={rendaMensal}
          onChange={(e) => setRendaMensal(parseFloat(e.target.value) || 0)}
        />
      </Card>

      <Card>
        <h2>Adicionar Gasto</h2>
        <select value={tipoGasto} onChange={(e) => setTipoGasto(e.target.value)} style={{padding: '10px', margin: '5px', borderRadius: '8px'}}>
          <option value="fixo">Gasto Fixo</option>
          <option value="variavel">Gasto Variável</option>
        </select>
        <Input 
          placeholder="Nome do gasto"
          value={gastoNome}
          onChange={(e) => setGastoNome(e.target.value)}
        />
        <Input 
          type="number" 
          placeholder="Valor"
          value={gastoValor}
          onChange={(e) => setGastoValor(e.target.value)}
        />
        <Button onClick={addGasto}>Adicionar</Button>
      </Card>

      <Card>
        <h2>Gastos Fixos</h2>
        {gastosFixos.map(gasto => (
          <GastoItem key={gasto.id}>
            <span>{gasto.nome}: R$ {gasto.valor.toFixed(2)}</span>
            <DeleteButton onClick={() => removeGasto(gasto.id, 'fixo')}>Remover</DeleteButton>
          </GastoItem>
        ))}
      </Card>

      <Card>
        <h2>Gastos Variáveis</h2>
        {gastosVariaveis.map(gasto => (
          <GastoItem key={gasto.id}>
            <span>{gasto.nome}: R$ {gasto.valor.toFixed(2)}</span>
            <DeleteButton onClick={() => removeGasto(gasto.id, 'variavel')}>Remover</DeleteButton>
          </GastoItem>
        ))}
      </Card>

      <Stats>
        <StatCard color="#48bb78" color2="#38a169">
          <h3>Renda Mensal</h3>
          <p>R$ {rendaMensal.toFixed(2)}</p>
        </StatCard>
        <StatCard color="#fc8181" color2="#f56565">
          <h3>Total de Gastos</h3>
          <p>R$ {totalGastos.toFixed(2)}</p>
        </StatCard>
        <StatCard color={saldo >= 0 ? "#4299e1" : "#e53e3e"} color2={saldo >= 0 ? "#3182ce" : "#c53030"}>
          <h3>Saldo</h3>
          <p>R$ {saldo.toFixed(2)}</p>
        </StatCard>
      </Stats>

      <Card>
        <h2>Análise Financeira</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={dadosGrafico}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {dadosGrafico.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[
            { name: 'Fixos', valor: totalFixos },
            { name: 'Variáveis', valor: totalVariaveis },
            { name: 'Saldo', valor: saldo > 0 ? saldo : 0 }
          ]}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="valor" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Container>
  )
}

export default Dashboard
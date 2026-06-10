import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Container = styled.div`
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
`

const Card = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`

const Title = styled.h1`
  margin-bottom: 20px;
`

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
`

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  margin-top: 20px;
  
  &:hover {
    background: #5a67d8;
  }
`

const BackButton = styled(Button)`
  background: #718096;
  margin-top: 10px;
  
  &:hover {
    background: #4a5568;
  }
`

function Profile({ user, setUser }) {
  const navigate = useNavigate()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')

  const handleUpdate = () => {
    const updatedUser = { ...user, name, email }
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.id === user.id)
    if (userIndex !== -1) {
      users[userIndex] = updatedUser
      localStorage.setItem('users', JSON.stringify(users))
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setUser(updatedUser)
      alert('Perfil atualizado com sucesso!')
      navigate('/')
    }
  }

  return (
    <Container>
      <Card>
        <Title>Meu Perfil</Title>
        <Input 
          type="text" 
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input 
          type="email" 
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button onClick={handleUpdate}>Atualizar Perfil</Button>
        <BackButton onClick={() => navigate('/')}>Voltar</BackButton>
      </Card>
    </Container>
  )
}

export default Profile
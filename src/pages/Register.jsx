import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
`

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
`

const Title = styled.h1`
  text-align: center;
  color: #333;
  margin-bottom: 30px;
`

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
`

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  margin-top: 20px;
  
  &:hover {
    background: #5a67d8;
  }
`

function Register({ setUser }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    if (users.find(u => u.email === email)) {
      alert('Email já cadastrado!')
      return
    }
    
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      rendaMensal: 0,
      gastosFixos: [],
      gastosVariaveis: []
    }
    
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('user', JSON.stringify(newUser))
    setUser(newUser)
    navigate('/')
  }

  return (
    <Container>
      <Card>
        <Title>Cadastro</Title>
        <form onSubmit={handleSubmit}>
          <Input 
            type="text" 
            placeholder="Nome completo" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            type="password" 
            placeholder="Senha" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit">Cadastrar</Button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          Já tem conta? <Link to="/login">Faça login</Link>
        </p>
      </Card>
    </Container>
  )
}

export default Register
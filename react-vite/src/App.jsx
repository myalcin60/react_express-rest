
import './App.css'
import Header from './components/Header'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import AppRoutes from './router/AppRoutes'
import Menu from './components/Menu/Menu'

function App() {

  return (
    <>
      <Header/>
      <Menu/>
      <AppRoutes />
    </>
  )
}

export default App

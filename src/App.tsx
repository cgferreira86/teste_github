import './App.css'
import Cabecalho from './componentes/cabecalho'
import Lista from './componentes/lista'
import Quadrado from './componentes/quadrado'
import Flex from './paginas/flex'
import Exercicio_flex from './componentes/exercicio_flex'



function App() {
 
  return (
   
   <div>
      <h1>Minha primeira página usando REACT!</h1>
      <Cabecalho/> 
      <Lista/>
      <Quadrado/>
      <br/>
      <Flex/>
      <br/>
      <Exercicio_flex/>
      
   </div>
      
  
  )
}

export default App

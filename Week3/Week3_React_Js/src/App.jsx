import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Buoi3/Bai1/ProductCard.css'
import './Buoi3/Bai2/ButtonComponent.css'
import ProductCard from './Buoi3/Bai1/ProductCard';
import ButtonComponent from './Buoi3/Bai2/ButtonComponent'
import Alert from './Buoi3/Bai3/Alert'
import './Buoi3/Bai3/Alert.css'
function App() {
  //Bai1
  return (
    <>
      <ProductCard />
    </>
  );
  //Bai2
  // return (

  //   <>
  //     <ButtonComponent mau="primary" />
  //     <ButtonComponent mau="danger" />
  //     <ButtonComponent mau="success" />
  //   </>
  // );
  //Bai3
  // const [type, setType] = useState(null);
  // return (
  //   <>
  //     <button onClick={() => setType("success")}>Success</button>
  //     <button onClick={() => setType("warning")}>Warning</button>
  //     <button onClick={() => setType("error")}>Eror</button>
  //     <Alert loai={type}></Alert>
  //   </>
  // );
}

export default App

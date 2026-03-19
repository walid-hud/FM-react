import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  return (
  <div>
    <a onClick={()=>setCount(p => p + 1)}>
      {count}
    </a>
  </div>
  ) 
}

export default App

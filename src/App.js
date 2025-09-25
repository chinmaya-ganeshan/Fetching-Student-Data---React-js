import Page from './Component/Page'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route path="/" element={<Page />} />
      </Routes>
    </div>
  </BrowserRouter>
  );
}

export default App;

import { HabitContextProvider } from './context/HabitContext'
import { TrackerPage } from './pages/TrackerPage'
import './styles/globals.css'

function App() {
  return (
    <HabitContextProvider>
      <TrackerPage />
    </HabitContextProvider>
  )
}

export default App

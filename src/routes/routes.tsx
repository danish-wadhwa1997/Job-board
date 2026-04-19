import { BrowserRouter, Routes, Route } from 'react-router-dom'
import JobList from '../components/job-list'
import FavouritesPage from '../components/favourites-page'

const AppRoutes = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<JobList/>} />
        <Route path="/job/:id" element={<></>} />
        <Route path="/favourites" element={<FavouritesPage/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
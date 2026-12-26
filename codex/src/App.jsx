import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

// Portfolio Pages
import ReplicaHome from './pages/ReplicaHome'
import InterfaceContractArticle from './pages/InterfaceContractArticle'
import WebProtocolsArticle from './pages/WebProtocolsArticle'
import RestVsGraphqlArticle from './pages/RestVsGraphqlArticle'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#07080a] text-[#e2e8f0]">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<ReplicaHome />} />
          <Route path="/writing/interface-is-a-contract" element={<InterfaceContractArticle />} />
          <Route path="/writing/web-protocols-explained" element={<WebProtocolsArticle />} />
          <Route path="/writing/rest-vs-graphql" element={<RestVsGraphqlArticle />} />
          <Route path="*" element={<ReplicaHome />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

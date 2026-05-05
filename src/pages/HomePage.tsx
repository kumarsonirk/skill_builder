import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import Programmes from '../components/Programmes'
import WhyParents from '../components/WhyParents'
import Schedule from '../components/Schedule'
import FooterCTA from '../components/FooterCTA'

export default function HomePage() {
  const navigate = useNavigate()
  const goToRegister = () => navigate('/register')

  return (
    <>
      <Hero       onRegister={goToRegister} />
      <Programmes />
      <WhyParents />
      <Schedule />
      <FooterCTA  onRegister={goToRegister} />
    </>
  )
}

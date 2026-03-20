import SlideContainer from '@/components/slides/SlideContainer'
import SlideNav from '@/components/slides/SlideNav'
import HeroSlide from '@/components/sections/HeroSlide'
import ProblemSlide from '@/components/sections/ProblemSlide'
import SolutionSlide from '@/components/sections/SolutionSlide'
import CommunitiesSlide from '@/components/sections/CommunitiesSlide'
import DifferenceSlide from '@/components/sections/DifferenceSlide'
import WhyMurmrSlide from '@/components/sections/WhyMurmrSlide'
import WaitlistSlide from '@/components/sections/WaitlistSlide'
import SignupModal from '@/components/SignupModal'

const SLIDES = [
  { id: 'hero', label: 'Home' },
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'communities', label: 'Communities' },
  { id: 'difference', label: 'Difference' },
  { id: 'why', label: 'Why Murmr' },
  { id: 'waitlist', label: 'Waitlist' },
]

export default function Home() {
  return (
    <>
      <SlideContainer>
        <SlideNav slides={SLIDES} />
        <HeroSlide />
        <ProblemSlide />
        <SolutionSlide />
        <CommunitiesSlide />
        <DifferenceSlide />
        <WhyMurmrSlide />
        <WaitlistSlide />
      </SlideContainer>
      {/* Global signup modal — rendered outside the scroll container so it sits above everything */}
      <SignupModal />
    </>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Display } from "@claycot/react-7-segment-display";
import dayjs from 'dayjs'

import { getLatestFight as getLast } from '@/lib/database'

const getLatestFight = createServerFn({
  method: 'GET',
}).handler( () => {
  return getLast()
})


export const Route = createFileRoute('/')({
  component: App,
  loader: () => getLatestFight()
})

const DisplayWrapper = ({value, ongoing}: {value: number, ongoing: boolean}) => {
  return (
    <Display
        value={value.toString()}
        color={ongoing ? "oklch(44.4% 0.177 26.899)" : "oklch(44.8% 0.119 151.328)"}
        height={200}
        count={3}
        skew={true}
        paddingInner="0px"
        paddingOuter="0px"
        blankChar=""
        leadingZeroes={true}
        rhsOnlyFirstDigit={false}
      />
  )
}
const Title = ({children}: {children: React.ReactNode}) => (
  <h1 className="fixed text-4xl font-bold text-center top-12 text-slate-500">{children}</h1>
)
const Subtitle = ({children, position}: {children: React.ReactNode, position: "left" | "right"}) => (
  <p className={`text-center mb-4 text-slate-500 absolute whitespace-nowrap
    ${position === "left" 
      ? "md:-left-6 md:-translate-x-full md:top-1/2 md:-translate-y-1/2 -top-6 -translate-y-full left-1/2 -translate-x-1/2" 
      : "md:-right-6 md:translate-x-full md:top-1/2 md:-translate-y-1/2 -bottom-10 translate-y-full right-1/2 translate-x-1/2 md:bottom-auto"
    }`}
  >
    {children}
  </p>
)
function App() {
  const data = Route.useLoaderData()
  
  if (!data) return <div>No data yet!</div>

  const {ongoing, updatedAt} = data
  const daysSince = dayjs().diff(dayjs(updatedAt), 'day')

  return (
    <>
      <Title>{ongoing ? "Fight ongoing :(" : "Congratulations!"}</Title>
      <div>
        <div className='relative w-full flex justify-center'>
          <Subtitle position="left">You've been {ongoing ? "fighting" : "friends"} for</Subtitle>
          <DisplayWrapper value={daysSince} ongoing={ongoing} />
          <Subtitle position="right">days!</Subtitle>
        </div>
      </div>
    </>
  )
}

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
          value={value}
          color={ongoing ? "oklch(44.4% 0.177 26.899)" : "oklch(44.8% 0.119 151.328)"}
          height={250}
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
  <h1 className="text-4xl font-bold text-center mb-6 text-slate-500">{children}</h1>
)
const Subtitle = ({children, position}: {children: React.ReactNode, position: "left" | "right"}) => (
  <p className={`text-center mb-4 text-slate-500 absolute ${position === "left" ? "left-0 -translate-x-full" : "right-0 translate-x-full"} top-1/2 -translate-y-1/2`}>{children}</p>
)
function App() {
  const data = Route.useLoaderData()
  
  if (!data) return <div>No data yet!</div>

  const {ongoing, updatedAt} = data
  const daysSince = dayjs().diff(dayjs(updatedAt), 'day')



  return (
    <div>
      <Title>{ongoing ? "Fight ongoing :(" : "Congratulations!"}</Title>
      <div className='relative'>
        <Subtitle position="left">You've been {ongoing ? "fighting" : "friends"} for</Subtitle>
        <DisplayWrapper value={daysSince} ongoing={ongoing} />
        <Subtitle position="right">days!</Subtitle>
      </div>
    </div>
  )
}

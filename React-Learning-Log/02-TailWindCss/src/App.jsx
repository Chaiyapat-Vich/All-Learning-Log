import { useState } from 'react'
import './App.css'
import cityImg from './assets/city.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
      <section className="flex flex-col items-center justify-between gap-6 rounded-lg border-2 border-white p-6 text-center lg:flex-row lg:text-left">
        <h1 className="shrink-0 rounded-lg bg-slate-300 px-4 py-3 text-center text-3xl font-bold text-cyan-950 md:text-4xl">
          My learning Tailwind!!!!
        </h1>

        <img src={cityImg} alt="city" className='shrink-0 w-50 h-50 rounded-full'/>

        <p className="max-w-xl leading-relaxed text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident odit animi labore placeat veniam natus ut non itaque obcaecati? Blanditiis numquam quis sint aliquam. Recusandae fugiat quaerat quod voluptatibus perferendis.
        </p>

        <a
          href="http://localhost:5173/"
          className="shrink-0 rounded-lg bg-emerald-400 px-5 py-2.5 font-medium text-cyan-950 transition-colors hover:bg-emerald-500"
        >
          Click Here
        </a>
      </section>
    </div>
  )
}

export default App
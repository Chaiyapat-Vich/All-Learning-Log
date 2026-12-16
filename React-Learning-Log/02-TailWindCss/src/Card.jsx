import cityImg from './assets/city.jpg'
function Card() {

    return (
        <div className="max-w-3xl lg:max-w-5xl mx-auto px-5 py-12 grid gap-5 lg:grid lg:grid-cols-3">
            <section className="bg-linear-65 from-[#D66BA0] to-[#9df7e5] flex-row rounded-lg p-4">
                <img src={cityImg} alt="city" className="h-56 object-cover rounded-xl w-full"/>
                <h2 className="font-bold text-xl mt-5">This is Topic</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique quisquam provident tempore, dolores inventore harum eaque voluptas libero praesentium molestias ullam non modi quis, quo consectetur maxime sint voluptate assumenda.</p>
            </section>

            <section className="bg-linear-65 from-[#D66BA0] to-[#9df7e5] flex-row rounded-lg p-4">
                <img src={cityImg} alt="city" className="h-56 object-cover rounded-xl w-full"/>
                <h2 className="font-bold text-xl mt-5">This is Topic</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique quisquam provident tempore, dolores inventore harum eaque voluptas libero praesentium molestias ullam non modi quis, quo consectetur maxime sint voluptate assumenda.</p>
            </section>

            <section className="bg-linear-65 from-[#D66BA0] to-[#9df7e5] flex-row rounded-lg p-4">
                <img src={cityImg} alt="city" className="h-56 object-cover rounded-xl w-full"/>
                <h2 className="font-bold text-xl mt-5">This is Topic</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique quisquam provident tempore, dolores inventore harum eaque voluptas libero praesentium molestias ullam non modi quis, quo consectetur maxime sint voluptate assumenda.</p>
            </section>
        </div>
    )
}

export default Card
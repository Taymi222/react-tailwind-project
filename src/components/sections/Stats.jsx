 import { Users, Bike, CalendarCheck, CreditCard } from "lucide-react"

const stats = [
  { id: 1, icon: <Users className="w-8 h-8 text-[#4CAF4F]" />, value: "2,245,341", label: "Members" },
  { id: 2, icon: <Bike className="w-8 h-8 text-[#4CAF4F]" />, value: "46,328", label: "Clubs" },
  { id: 3, icon: <CalendarCheck className="w-8 h-8 text-[#4CAF4F]" />, value: "828,867", label: "Event Bookings" },
  { id: 4, icon: <CreditCard className="w-8 h-8 text-[#4CAF4F]" />, value: "1,926,436", label: "Payments" },
]

function StatsSection() {
  return (
    <section className="bg-[#F5F7FA] py-16 px-12 md:px-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        
        <div className="md:w-1/3">
          <h2 className="text-2xl md:text-3xl font-bold text-[#263238] leading-snug">
            Helping a local <br />
            <span className="text-[#4CAF4F]">business reinvent itself</span>
          </h2>
          <p className="text-[#717171] text-sm mt-3">
            We reached here with our hard work and dedication
          </p>
        </div>

       
       <div className="w-full md:w-1/2 grid grid-cols-2 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="flex items-center gap-4">
              
              <div className="shrink-0">
                {stat.icon}
              </div>
              
              <div>
                <p className="text-xl font-bold text-[#263238]">{stat.value}</p>
                <p className="text-sm text-[#717171]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default StatsSection
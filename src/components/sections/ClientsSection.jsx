import client1 from "../../assets/client1.png"
import client2 from "../../assets/client2.png"
import client3 from "../../assets/client3.png"
import client4 from "../../assets/client4.png"
import client5 from "../../assets/client5.png"
import client6 from "../../assets/client6.png"
import client7 from "../../assets/client7.png"

const clients = [
  { id: 1, name: "Client 1", logo: client1 },
  { id: 2, name: "Client 2", logo: client2 },
  { id: 3, name: "Client 3", logo: client3 },
  { id: 4, name: "Client 4", logo: client4 },
  { id: 5, name: "Client 5", logo: client5 },
  { id: 6, name: "Client 6", logo: client6 },
  { id: 7, name: "Client 7", logo: client7 },
]


function ClientsSection() {
  return (
    <section id="clients" className="pt-4 pb-0 px-6 md:px-12">

      
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Our Clients</h2>
        <p className="text-gray-500 mt-2 text-sm">
          We have been working with some Fortune 500+ clients
        </p>
      </div>

     {/* the logo rows */}
      <div className="flex flex-wrap justify-between items-center gap-6 px-8 md:px-16">
        {clients.map((client) => (
          <img
            key={client.id}
            src={client.logo}
            alt={client.name}
            className="h-10 object-contain"
          />
        ))}
      </div>

    </section>
  )
}

export default ClientsSection
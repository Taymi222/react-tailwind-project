import { ArrowRight } from "lucide-react"
import client1 from "../../assets/client1.png"
import client2 from "../../assets/client2.png"
import client3 from "../../assets/client3.png"
import client4 from "../../assets/client4.png"
import client5 from "../../assets/client5.png"
import client6 from "../../assets/client6.png"
import testimonialImage from "../../assets/testimonial.png"

const logos = [
  { id: 1, src: client1, alt: "Client 1" },
  { id: 2, src: client2, alt: "Client 2" },
  { id: 3, src: client3, alt: "Client 3" },
  { id: 4, src: client4, alt: "Client 4" },
  { id: 5, src: client5, alt: "Client 5" },
  { id: 6, src: client6, alt: "Client 6" },
]

function TestimonialSection() {
  return (
    <section className="bg-[#F5F7FA] py-8 px-12 md:px-24">
      <div className="flex flex-col md:flex-row items-start gap-12 max-w-5xl mx-auto">

        {/* LEFT — Testimonial image */}
        <div className="w-full md:w-1/3 shrink-0">
          
          <img src={testimonialImage} alt="Testimonial" className="w-full rounded-xl" />
        </div>

        {/* RIGHT — Quote, author, logos */}
        <div className="flex flex-col gap-5">

          {/* Quote */}
          <p className="text-[#4D4D4D] text-sm leading-relaxed">
            Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum
            risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam
            in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula
            molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique
            nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti.
            Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque,
            eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.
          </p>

          {/* Author */}
          <div>
            <p className="text-[#4CAF4F] font-semibold text-sm">Tim Smith</p>
            <p className="text-[#717171] text-xs mt-0.5">British Dragon Boat Racing Association</p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 pt-4">
             
            <div className="flex items-center gap-4 flex-wrap">
              {logos.map((logo) => (
                <img
                  key={logo.id}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-6 object-contain"
                />
              ))}

              <a
                href="#clients"
                className="ml-2 text-sm font-semibold text-[#4CAF4F] flex items-center gap-1 whitespace-nowrap hover:underline"
              >
                Meet all customers <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
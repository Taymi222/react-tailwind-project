import Button from "../UI/Button"

import pixelgradeImage from "../../assets/Pixelgrade.png"

function PixelgradeSection() {
  return (
    <section className="py-16 px-12 bg-white">
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">

        
        <div className="w-full md:w-1/2 flex justify-center">
         
         <img src={pixelgradeImage} alt="Pixelgrade" className="w-full max-w-sm" />
        </div>
 
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4D4D4D] leading-snug">
            The unseen of spending three years at Pixelgrade
          </h2>

          <p className="text-[#717171] text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed
            accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed
            porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
            Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
          </p>

          <div>
            <Button className="px-10 py-3 text-base">Learn More</Button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default PixelgradeSection
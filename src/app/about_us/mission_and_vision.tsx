import Image from 'next/image';

const MissionAndVision = () => {
  return (
    <section 
      className="py-16 lg:py-24"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="w-full max-w-md lg:max-w-lg relative">
              <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                <Image
                  src="/two people smiling.svg"
                  alt="Two people smiling and engaged with a tablet"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-12">
            {/* Our Mission */}
            <div className="space-y-4">
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '36px',
                  color: '#061A47',
                  lineHeight: '145%',
                  letterSpacing: '-1px'
                }}
              >
                Our Mission
              </h2>
              <p 
                className="text-base md:text-lg max-w-2xl"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '18px',
                  color: '#4C4C4C',
                  lineHeight: '150%',
                  letterSpacing: '-0.5px'
                }}
              >
                At Swingsxstore, our mission is to provide a single platform where selling is made easy for businesses. Whether you're running a local shop, a restaurant, or an online store, we bring all your tools together to simplify your day-to-day and help you succeed.
              </p>
            </div>

            {/* Our Vision */}
            <div className="space-y-4">
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '36px',
                  color: '#061A47',
                  lineHeight: '145%',
                  letterSpacing: '-1px'
                }}
              >
                Our Vision
              </h2>
              <p 
                className="text-base md:text-lg max-w-2xl"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '18px',
                  color: '#4C4C4C',
                  lineHeight: '150%',
                  letterSpacing: '-0.5px'
                }}
              >
                Providing competitive technological innovation for businesses in the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionAndVision;


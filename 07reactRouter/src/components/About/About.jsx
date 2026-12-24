
// 1. Default export right on the function declaration (ready to be used as <About /> in main.jsx's router)
export default function About() {
  return (
      // Outer section: white background with generous top/bottom padding
      <div className="py-16 bg-white">
          {/* 2. Centered container with responsive horizontal padding for mobile (px-6), tablet (md:px-12), and desktop (xl:px-6) */}
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              {/* 3. Responsive layout: stacks vertically on mobile, switches side-by-side (flex) on medium screens and up */}
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  {/* Left column: image takes 5/12 width on large screens */}
                  <div className="md:w-5/12 lg:w-5/12">
                      <img
                          src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
                          alt="image"
                      />
                  </div>
                  {/* Right column: heading and description take 6/12 width on large screens */}
                  <div className="md:w-7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum omnis voluptatem
                          accusantium nemo perspiciatis delectus atque autem! Voluptatum tenetur beatae unde
                          aperiam, repellat expedita consequatur! Officiis id consequatur atque doloremque!
                      </p>
                      <p className="mt-4 text-gray-600">
                          Nobis minus voluptatibus pariatur dignissimos libero quaerat iure expedita at?
                          Asperiores nemo possimus nesciunt dicta veniam aspernatur quam mollitia.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}
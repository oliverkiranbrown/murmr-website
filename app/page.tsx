import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-6">
      
      <main className="w-full max-w-2xl text-center">
        
        <div className="flex flex-col items-center gap-6">
          
          {/* Title */}
          <h1 className="font-bold tracking-tight text-black dark:text-zinc-100
                         text-6xl sm:text-7xl md:text-8xl mt-12">
            murmr
          </h1>

          {/* Tag line */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-md">
            The social media app that wants to get you off your phone.
          </p>
          <div/>
          
          {/* Four columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-start mt-6">

            {/* Non-profit */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="non-profit.jpg"
                className="w-20 h-full object-cover"
              />
              <p>
                Not for Profit
              </p>
            </div>

            {/* Worker and user owned */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="vote.svg"
                className="w-20 h-full object-cover"
              />
              <p>
                Worker and User owned
              </p>
            </div>

            {/* Anti-survalience capitalism */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="spy.svg"
                className="w-20 h-full object-cover"
              />
              <p>
                No data harvesting
              </p>
            </div>

            {/* About actual human connection */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="mates.svg"
                className="w-20 h-full object-cover"
              />
              <p>
                Actually see your friends, easily
              </p>
            </div>

          </div>
          
          {/* Scroll down to continue */}
          <div className="flex flex-row items-center gap-6 mt-24">

            <img
              src="arrow-down.svg"
              className="w-20 h-full object-cover"
            />

            <p className="text-2xl font-semibold gap-7">
              Welcome to the future of the internet
            </p>

            <img
              src="arrow-down.svg"
              className="w-20 h-full object-cover"
            />

          </div>

          {/* Why big tech is broken */}
          <div className="flex flex-col items-center gap-6 mt-24">
            
            {/* Big title to frame murmr */}
            <h2 className="font-bold tracking-tight text-black dark:text-zinc-100
                         text-5xl">
              Big Tech is broken.
            </h2>

            {/* Paragraph explanation */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-startmt-12">

              {/* Section One - column */}
              <div className="flex flex-col items-center gap-6 mt-12">

                {/* Image of companies harvesting your attention for profit */}
                <img
                  src="steal.svg"
                  className="w-20 h-full object-cover"
                />

                {/* Semi-title: you are the product */}
                <h3 className="text-2xl font-semibold gap-7">
                  You are the product.
                </h3>

                {/* Paraghraph 1 */}
                <p className="gap-7">
                  You don't pay for social media because you are not the customer, you are the product.
                </p>

                {/* Paraghraph 2 */}
                <p className="gap-7">
                  Big tech farms you for your data and your attention, selling both to the highest bidder.
                </p>

              </div>

              {/* Section Two - column */}
              <div className="flex flex-col items-center gap-6 mt-12">

                {/* Image of companies harvesting your attention for profit */}
                <img
                  src="argument.svg"
                  className="w-20 h-full object-cover"
                />

                {/* Semi-title: you are the product */}
                <h3 className="text-2xl font-semibold gap-7">
                  Division = Engagement.
                </h3>

                {/* Paraghraph 3 */}
                <p className="gap-7">
                  Big tech keeps you locked into your screen by whatever means neccessary.
                </p>

                {/* Paraghraph 4 */}
                <p className="gap-7">
                  This means algorithmns that fuel hatred and contempt for our fellow humans.
                </p>

              </div>

              {/* Section three - column */}
              <div className="flex flex-col items-center gap-6 mt-12">

                {/* Image of companies harvesting your attention for profit */}
                <img
                  src="person-questions.svg"
                  className="w-20 h-full object-cover"
                />

                {/* Semi-title: questioning the addiction */}
                <h3 className="text-2xl font-semibold gap-7">
                  "Social" media?
                </h3>

                {/* Paraghraph 5 */}
                <p className="gap-7">
                  Instead of connecting us to the humans around us, social media has created an addictive, digital alternative to actual socialising.
                </p>

                {/* Paraghraph 6 */}
                <p className="gap-7">
                  It is making us isolated, divided and radicalised.
                </p>

              </div>

              {/* Section Four - column */}
              <div className="flex flex-col items-center gap-6 mt-12">

                {/* Image of companies harvesting your attention for profit */}
                <img
                  src="invert-poo.svg"
                  className="w-20 h-full object-cover"
                />

                {/* Semi-title: enshitification */}
                <h3 className="text-2xl font-semibold gap-7">
                  It keeps getting shitter.
                </h3>

                {/* Paraghraph 7 */}
                <p className="gap-7">
                  When your social world is owned by a for-profit company, and you're not even the customer, you have no voice to shape it. 
                </p>

                {/* Paraghraph 8 */}
                <p className="gap-7">
                  As big tech squeezes more ads into the platform and more money out of you, there's nothing you can do.
                </p>

              </div>

            </div>
          </div>

          {/* Scroll down to continue */}
          <div className="flex flex-row items-center gap-6 mt-24">

            <img
              src="arrow-down.svg"
              className="w-20 h-full object-cover"
            />

            <p className="text-2xl font-semibold gap-7">
              So what's next?
            </p>

            <img
              src="arrow-down.svg"
              className="w-20 h-full object-cover"
            />
          </div>


          {/* Introducing our solutuion */}
          <div className="flex flex-col items-center gap-6 mt-24">
            
            {/* Big title to frame murmr */}
            <h2 className="font-bold tracking-tight text-black dark:text-zinc-100
                         text-5xl">
              Introducing murmr
            </h2>

            {/* Big column with our four point introduction to murnmr */}

            {/* Point one */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-startmt-12">

              
              {/* Intro Paragraph One */}
              <div className="flex flex-col items-center gap-6 mt-12">

                {/* Semi-title: enshitification */}
                <h3 className="text-2xl font-semibold gap-7">
                  See what's happening
                </h3>

                {/* Paraghraph 1 */}
                <p className="gap-7">
                  Murmr removes all the friction involved in meeting up or catching up with friends and family.
                </p>

                {/* Paraghraph 2 */}
                <p className="gap-7">
                  Like a digital noticeboard, in one tap you can see all the events, hangouts and catchup calls you have been invited to.
                </p>

                {/* Paraghraph 3 */}
                <p className="gap-7">
                  No endless notifications. No new groupchats for every event. Just check the app when you have free time you want to fill.
                </p>

              </div>

              {/* Image one */}
              <img
                src="two-birds.svg"
                className="w-full h-full object-cover"
              />

            </div>
          </div>

          

        </div>
      </main>
    </div>
  );
}
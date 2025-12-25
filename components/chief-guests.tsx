const guests = [
  {
    id: 1,
    name: "To be Announced",
    designation: "",
    image: "https://images.genius.com/393bfda8da80c5024e572eb01cf58020.900x900x1.jpg",
  },
  {
    id: 2,
    name: "Shrimati Kamaljeet Sehrawat",
    designation: "Mananiya Sansad Pashchimi Delhi",
    image: "https://images.financialexpressdigital.com/2017/05/kamaljeet-sehrawat.jpg",
  },
  {
    id: 3,
    name: "Mahant Shree Rajudas Maharaj Ji",
    designation: "Hanuman Garhi, Ayodhya",
    image:
      "https://scontent.fbom35-1.fna.fbcdn.net/v/t39.30808-6/518042875_785251783836835_6772956092362210715_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=-gIYSVhFNdoQ7kNvwE2RRsh&_nc_oc=AdllS7bxjfHIh2aLAqQJyLIht5ERQaUm_wqL1T1XpQgt0g3PR5hlNZcBqLQ74FBgJA8&_nc_zt=23&_nc_ht=scontent.fbom35-1.fna&_nc_gid=S4UH_LAPtu1W1e1Fd1uW5g&oh=00_AflG0IRul5PMKoFNNJFMkq8SD8IqzDFGYkTLFWzaMpaJZA&oe=694F5D77",
  },
  {
    id: 4,
    name: "To be Announced",
    designation: "",
    image: "https://images.genius.com/393bfda8da80c5024e572eb01cf58020.900x900x1.jpg",
  },
]

export function ChiefGuests() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 sm:mb-16 text-gray-900">
          Our Honorable <span className="text-orange-600">Guests</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {guests.map((guest) => (
            <div
              key={guest.id}
              className="bg-white border-t-4 border-orange-600 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-yellow-400 shadow-md">
                <img src={guest.image || "/placeholder.svg"} alt={guest.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900 mb-2">{guest.name}</h3>
              <p className="text-sm sm:text-base text-orange-600 font-medium">{guest.designation}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

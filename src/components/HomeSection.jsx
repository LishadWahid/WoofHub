export default function HomeSections() {
    return (
        <div className="bg-[#fffdf7]">

            {/* SECTION 1 — Features */}
            <section className="max-w-7xl mx-auto px-6 py-20 bg-amber-50 rounded-3xl shadow-md mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-amber-800 mb-12">
                    Why WoofHub?
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { title: "Healthy Treats", icon: "🦴", text: "Only premium, vet-approved treats." },
                        { title: "Trusted Sellers", icon: "🐕‍🦺", text: "Verified profiles you can rely on." },
                        { title: "Fast Delivery", icon: "🚚", text: "Convenient doorstep delivery." },
                        { title: "Great Deals", icon: "💛", text: "Exclusive offers & bundles." },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-amber-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-amber-100"
                        >
                            <div className="text-4xl mb-3">{item.icon}</div>
                            <h3 className="font-bold text-xl text-amber-900 mb-1">{item.title}</h3>
                            <p className="text-gray-700">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 2 — Popular Items */}
            <section className="py-24 bg-gradient-to-b from-amber-100 via-amber-200 to-amber-50 mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center text-amber-900 mb-16">
                    Popular for Pups 🐶
                </h2>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {[
                        { name: "Chewy Bone Toy", img: "https://images.unsplash.com/photo-1596495578065-8c07c8e1f9c4?q=80&w=600&auto=format&fit=crop", price: "$12.99" },
                        { name: "Soft Dog Bed", img: "https://images.unsplash.com/photo-1583511655826-05700d52f4b9?q=80&w=600&auto=format&fit=crop", price: "$39.99" },
                        { name: "Premium Dog Treats", img: "https://images.unsplash.com/photo-1619983081563-430f636953f0?q=80&w=600&auto=format&fit=crop", price: "$9.99" },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all hover:-translate-y-2 border border-amber-200"
                        >
                            <img
                                src={item.img}
                                alt={item.name}
                                className="w-full h-60 object-cover"
                            />
                            <div className="p-6">
                                <h3 className="font-semibold text-xl text-amber-900">{item.name}</h3>
                                <p className="text-amber-700 font-bold mt-2">{item.price}</p>
                                <button className="mt-4 w-full px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-md transition-all">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 3 — Testimonials */}
            {/* SECTION 3 — Testimonials */}
            <section
                className="w-full px-6 py-20 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('https://i.ibb.co/MDFtpNtc/a6.webp')",
                }}
            >
                <div className="bg-amber-200/70 backdrop-blur-sm py-14 rounded-3xl max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-amber-900">
                        Loved by Dog Parents ❤️
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
                        {[
                            {
                                name: "Emily",
                                msg: "WoofHub has everything my pup loves! Fast delivery and amazing quality.",
                                img: "https://randomuser.me/api/portraits/women/65.jpg",
                            },
                            {
                                name: "David",
                                msg: "The treats are healthy, and my dog literally jumps when the package arrives!",
                                img: "https://randomuser.me/api/portraits/men/40.jpg",
                            },
                            {
                                name: "Sarah",
                                msg: "Loved the soft dog bed, super comfy and great price!",
                                img: "https://randomuser.me/api/portraits/women/32.jpg",
                            },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 hover:scale-105 border border-amber-300"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-amber-300"
                                    />
                                    <h4 className="font-bold text-lg text-amber-900">{item.name}</h4>
                                </div>
                                <p className="text-amber-800">{item.msg}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className="relative py-20 bg-gradient-to-r from-amber-500 via-red-500 to-pink-600 text-white text-center overflow-hidden">
                {/* Optional decorative shapes */}
                <div className="absolute inset-0">
                    <svg className="absolute top-0 left-0 w-64 h-64 text-yellow-400/30 rotate-45" fill="currentColor" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="absolute bottom-0 right-0 w-72 h-72 text-pink-400/30 rotate-12" fill="currentColor" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                </div>

                <div className="relative z-10 max-w-3xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4 drop-shadow-lg">
                        Limited-Time Discount!
                    </h2>
                    <p className="mb-8 text-lg md:text-xl opacity-90 drop-shadow-md">
                        Get up to 40% off on selected products this week only.
                    </p>
                    <button className="px-10 py-3 bg-white text-amber-900 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:bg-gray-100">
                        Grab Offer
                    </button>
                </div>
            </section>

        </div>
    );
}

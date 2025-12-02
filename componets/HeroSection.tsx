
import Image from "next/image";
import HeroImage from "../public/hero_image.jpg"
export function HeroSection() {
    return (
        <section className="bg-white text-gray-800 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">Welcome to Our Service</h1>
                    <p className="mt-4 text-gray-600 text-base sm:text-lg">
                        We provide high-quality solutions designed to help you achieve more with less effort. Discover our
                        platform and get started today.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <a href="#contact" className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition">
                            Get Started
                        </a>
                        <a href="#features" className="inline-block px-6 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                            Learn more
                        </a>
                    </div>
                </div>


                <div className="w-full">
                    <Image src={HeroImage} alt="HeroImage"
                    className="rounded-lg "
                     />
                </div>
            </div>
        </section>
    );
}


export function Features() {
    const items = [
        { title: "Fast Performance", desc: "Optimized workflows and fast load times.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
        { title: "Secure", desc: "Security-first design to protect your data.", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
        { title: "Scalable", desc: "Built to grow with your needs.", icon: "M3 7h18M6 7v10a2 2 0 002 2h8a2 2 0 002-2V7" },
        { title: "24/7 Support", desc: "We're here to help — anytime.", icon: "M18 8a6 6 0 10-12 0v4a6 6 0 0012 0V8z" },
    ];


    return (
        <section id="features" className="bg-white text-gray-800 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-semibold">Our Services</h2>
                    <p className="mt-2 text-gray-600">A selection of services crafted to help your business grow.</p>
                </div>


                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((it) => (
                        <div key={it.title} className="p-6 border border-gray-100 rounded-lg bg-white">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-100 mb-4">
                                <svg className="h-6 w-6 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={it.icon} />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium">{it.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{it.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
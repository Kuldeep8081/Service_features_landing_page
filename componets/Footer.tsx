export function Footer() {
    return (
        <footer className=" bg-slate-50 text-gray-700 border-t border-gray-200 py-12 mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">MyBrand</h3>
                    <p className="mt-3 text-sm text-gray-600">Delivering quality services to help your business grow and succeed.</p>
                </div>


                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-gray-900">Home</a></li>
                        <li><a href="#" className="hover:text-gray-900">About</a></li>
                        <li><a href="#features" className="hover:text-gray-900">Services</a></li>
                        <li><a href="#contact" className="hover:text-gray-900">Contact</a></li>
                    </ul>
                </div>


                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>Email: support@mybrand.com</li>
                        <li>Phone: +1 (555) 123-4567</li>
                        <li>Location: New Delhi, India</li>
                    </ul>
                </div>


                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
                    <div className="flex space-x-4 text-gray-600">
                        <a href="#" className="hover:text-gray-900">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.6l-.4 3h-2.2v7A10 10 0 0022 12" />
                            </svg>
                        </a>
                        <a href="#" className="hover:text-gray-900">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22 5.8c-.8.4-1.7.6-2.6.8a4.5 4.5 0 00-7.7 4v.5A12.8 12.8 0 013 5.1a4.5 4.5 0 001.4 6 4.4 4.4 0 01-2-.5v.1c0 2.2 1.7 4.1 3.9 4.5a4.3 4.3 0 01-2 .1 4.5 4.5 0 004.2 3.1A9 9 0 013 19.7a12.8 12.8 0 006.9 2c8.3 0 12.8-7 12.8-13v-.6A9.3 9.3 0 0022 5.8" />
                            </svg>
                        </a>
                        <a href="#" className="hover:text-gray-900">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.3.4a4.6 4.6 0 011.7 1.1 4.6 4.6 0 011.1 1.7c.2.4.3 1.1.4 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.3a4.9 4.9 0 01-2.8 2.8c-.4.2-1.1.3-2.3.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.3-.4a4.9 4.9 0 01-2.8-2.8c-.2-.4-.3-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.3A4.9 4.9 0 015.5 2a16 16 0 012.3-.4C9.1 1.5 9.5 1.5 12 1.5m0 3.3a5.2 5.2 0 100 10.4A5.2 5.2 0 0012 4.8m6.4-1.2a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                            </svg>
                        </a>
                    </div>
                </div>
                <div className="mt-10 text-center text-sm text-gray-500">© 2025 MyBrand. All rights reserved.</div>
            </div>
        </footer>
    );
}
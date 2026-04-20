import { NavLink } from "react-router-dom";

export default function ErrorPage({ errorCode = "404", errorDescription = "Page Not Found", errorImage = "🌙" }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            <div className="max-w-4xl w-full text-center mt-20">
                
                
                <div className="mb-6">
                    <h1 className="text-[10px] md:text-[50px] font-black text-white leading-none ">
                        {errorCode}
                    </h1>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-semibold text-white mb-16">
                    {errorDescription}
                </h2>
                
                <p className="text-lg md:text-l text-white mb-10 max-w-2xl mx-auto leading-relaxed">
                    Ups! Halaman yang Anda cari tidak ada atau telah dipindahkan. panik ngga sihhhh!!!!
                </p>
                
                <div className="flex gap-4 justify-center flex-wrap">
                    <NavLink
                        to="/"
                        className="px-8 py-4 text-white font-bold rounded-lg hover:bg-whitetransition-all duration-300 shadow-lg hover:scale-105 flex items-center gap-3"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        kembali
                    </NavLink>
                
                </div>
                
                <div className="mt-16 text-gray-400 text-sm">
                    <p>Error Code: {errorCode} | butuh bantuan? <a href="mailto:support@example.com" className="text-white hover:underline font-semibold">Contact Support</a></p>
                </div>
            </div>
        </div>
    );
}

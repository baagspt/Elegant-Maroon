import React from 'react';

const EventSection: React.FC = () => {
    
    // MENGGUNAKAN TAUTAN GOOGLE MAPS DARI GAMBAR YANG ANDA BERIKAN
    const mapLink = "https://maps.app.goo.gl/N8gHezkV5xduzzSH6";
    
    // Warna tombol: #561C24
    const buttonColor = '#561C24';
    // Warna hover (lebih cerah): #80313E
    const buttonHoverColor = '#80313E';
    
    // Warna Teks Baru untuk Konten di dalam Card (Warna yang sama dengan tombol)
    const contentTextColor = '#561C24';
    
    return (
        // Mengubah pt-20 menjadi pt-12 (jarak atas menjadi lebih rapat)
        <section 
            className="pt-12 relative" 
            // Latar belakang #6D2932
            style={{ backgroundColor: '#6D2932' }} 
        > 
        
            {/* Konten atas "WEDDING Event" */}
            <div className="container mx-auto px-4 text-center mb-6 md:mb-16">
                <div className="mb-4">
                    <img 
                        src="/assets/images/weddingevent.png" 
                        alt="Wedding Event" 
                        className="mx-auto max-w-[200px] md:max-w-[280px]"
                    />
                </div>
            </div>

            {/* CARD UTAMA BERBENTUK KUBAH (PUTIH) */}
            <div className="w-full relative z-10"> 
                <div 
                    className="overflow-hidden w-full" 
                    style={{ 
                        backgroundColor: '#E8D8C4',
                        // Mempertahankan bentuk kubah yang lebih datar
                        borderTopLeftRadius: '60% 25%', 
                        borderTopRightRadius: '60% 25%', 
                    }}
                >
                    
                    {/* Konten di dalam Card */}
                    <div className="container mx-auto px-4 py-12 md:py-16 text-center"> 

                        {/* AKAD NIKAH */}
                        <div className="mb-12 md:mb-16">
                            {/* Ikon cincin - Menggunakan style={{ color: ... }} dan style={{ borderColor: ... }} */}
                            <div 
                                className="mb-4 mx-auto w-12 h-12 flex items-center justify-center rounded-full border"
                                style={{ color: contentTextColor, borderColor: contentTextColor }}
                            >
                                💍 
                            </div>
                            
                            {/* Judul 'Akad Nikah' - Menggunakan style={{ color: ... }} */}
                            <h3 className="text-4xl md:text-5xl font-script mb-6" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>
                                Akad Nikah
                            </h3>
                            {/* Hari - Menggunakan style={{ color: ... }} */}
                            <p className="text-xl mb-2" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Sabtu</p>
                            {/* Divider horizontal - Menggunakan style={{ borderColor: ... }} dan menambahkan bg-transparent agar border terlihat */}
                            <hr className="w-16 mx-auto border-t-2 mb-2" style={{ borderColor: contentTextColor }} /> 
                            {/* Tanggal - Menggunakan style={{ color: ... }} */}
                            <p className="text-5xl md:text-6xl font-bold mb-2" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>02</p>
                            {/* Bulan/Tahun - Menggunakan style={{ color: ... }} */}
                            <p className="text-xl mb-4" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Februari 2029</p>
                            
                            {/* Waktu dan Lokasi */}
                            {/* Waktu - Menggunakan style={{ color: ... }} */}
                            <p className="mb-4" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Pukul 08.00 - Selesai</p>
                            {/* Ikon lokasi dan teks lokasi - Menggunakan style={{ color: ... }} pada parent div dan style pada svg */}
                            <div className="flex items-center justify-center mb-4" style={{ color: contentTextColor }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: contentTextColor }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span style={{ fontFamily: "Markazi Text, serif" }}>Kediaman Mempelai Wanita</span>
                            </div>
                            
                            {/* Tombol Klik Maps */}
                            <a 
                                href={mapLink} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center px-6 py-3 text-white text-sm font-medium rounded-full shadow-lg transition-colors"
                                style={{ backgroundColor: buttonColor }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHoverColor)}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonColor)}
                            >
                                <span style={{fontFamily: "Markazi Text, serif"}}>Klik Maps</span>
                            </a>
                        </div>

                        {/* Divider antara dua event (warna disesuaikan) */}
                        {/* Menggunakan div dengan style={{ backgroundColor: ... }} */}
                        <div className="w-16 h-0.5 mx-auto my-12 md:my-16" style={{ backgroundColor: contentTextColor }}></div>

                        {/* RESEPSI */}
                        <div>
                            {/* Ikon cincin - Menggunakan style={{ color: ... }} dan style={{ borderColor: ... }} */}
                            <div 
                                className="mb-4 mx-auto w-12 h-12 flex items-center justify-center rounded-full border"
                                style={{ color: contentTextColor, borderColor: contentTextColor }}
                            >
                                💍
                            </div>
                            
                            {/* Judul 'Resepsi' - Menggunakan style={{ color: ... }} */}
                            <h3 className="text-4xl md:text-5xl font-script mb-6" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>
                                Resepsi
                            </h3>
                            {/* Hari - Menggunakan style={{ color: ... }} */}
                            <p className="text-xl mb-2" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Minggu</p>
                            {/* Divider horizontal - Menggunakan style={{ borderColor: ... }} */}
                            <hr className="w-16 mx-auto border-t-2 mb-2" style={{ borderColor: contentTextColor }} />
                            {/* Tanggal - Menggunakan style={{ color: ... }} */}
                            <p className="text-5xl md:text-6xl font-bold mb-2" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>03</p>
                            {/* Bulan/Tahun - Menggunakan style={{ color: ... }} */}
                            <p className="text-xl mb-4" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Februari 2029</p>
                            
                            {/* Waktu dan Lokasi */}
                            {/* Waktu - Menggunakan style={{ color: ... }} */}
                            <p className="mb-4" style={{ fontFamily: "Markazi Text, serif", color: contentTextColor }}>Pukul 08.00 - Selesai</p>
                            {/* Ikon lokasi dan teks lokasi - Menggunakan style={{ color: ... }} pada parent div dan style pada svg */}
                            <div className="flex items-center justify-center mb-4" style={{ color: contentTextColor }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: contentTextColor }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span style={{ fontFamily: "Markazi Text, serif" }}>Kediaman Mempelai Wanita</span>
                            </div>
                            
                            {/* Tombol Klik Maps */}
                            <a 
                                href={mapLink} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center px-6 py-3 text-white text-sm font-medium rounded-full shadow-lg transition-colors"
                                style={{ backgroundColor: buttonColor }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = buttonHoverColor)}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = buttonColor)}
                            >
                                <span style={{fontFamily: "Markazi Text, serif"}}>Klik Maps</span>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventSection;

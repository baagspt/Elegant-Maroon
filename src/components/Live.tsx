import React from 'react';

const Live: React.FC = () => {
    // === ID VIDEO YOUTUBE (Video Vertikal) ===
    const YOUTUBE_VIDEO_ID = 'vju6z7BxkDc'; 
    
    // URL embed untuk ditampilkan di iframe
    const youtubeEmbedUrl = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&rel=0`;

    // Warna gelap dari palet: #561C24 (Digunakan untuk teks deskripsi)
    const darkTextColor = '#561C24'; 
    // Warna putih: #FFFFFF (Digunakan untuk blok nama dan tanggal)
    const whiteTextColor = '#FFFFFF';

    return (
        <section 
            className="py-16 md:py-20"
            style={{
                // Gradasi dari atas ke bawah (to bottom): #E8D8C4 (atas) ke #6D2932 (bawah)
                backgroundImage: 'linear-gradient(to bottom, #E8D8C4, #6D2932)',
            }}
        >
            <div className="container mx-auto px-4 max-w-4xl"> 
                <div className="text-center">
                    {/* Header with icon */}
                    <div className="mb-8">
                        <img 
                            src="/assets/images/live.png" 
                            alt="Live Streaming" 
                            className="mx-auto max-w-[200px] md:max-w-[280px]"
                        />
                    </div>
                    
                    {/* Description */}
                    <p className="text-base leading-relaxed mb-8" style={{ fontFamily: "Markazi Text, serif", color: darkTextColor }}>
                        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/I berkenan hadir untuk memberikan doa restu kepada kedua mempelai
                    </p>
                    
                    {/* Live stream embed - TETAP ADA */}
                    <div className="mb-8">
                        <div className="aspect-w-9 aspect-h-16 bg-gray-200 rounded-xl overflow-hidden max-w-md mx-auto">
                            <iframe 
                                className="w-full h-full" 
                                src={youtubeEmbedUrl}
                                title="YouTube Live Stream"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                                frameBorder="0"
                            ></iframe>
                        </div>
                    </div>
                    
                    {/* === BLOK JUDUL NAMA PASANGAN (Diubah menjadi warna PUTIH) === */}
                    <div style={{ color: whiteTextColor }}> 
                        {/* 1. The Wedding Of */}
                        <div className="mb-3"> 
                            <p 
                                className="text-xs md:text-sm tracking-widest font-bold" 
                                style={{ fontFamily: "Montserrat, sans-serif" }} 
                            >
                                The Wedding Of
                            </p>
                        </div>

                        {/* 2. Yudhistira & Pacar */}
                        <h1 
                            className="text-3xl md:text-5xl font-normal tracking-tight mb-3" 
                            style={{ fontFamily: "Whisper, cursive" }} 
                        >
                            Yudhistira &amp; Pacar
                        </h1>
                        {/* 3. 02.02.2026 */}
                        <p className="text-sm font-bold font-Alan-Sans mb-0">02.02.2026</p>
                    </div>
                    {/* ============================================= */}

                </div>
            </div>
        </section>
    );
};

export default Live;
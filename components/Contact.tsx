import React from 'react';
import { WaterButton } from './WaterButton';
import { MapPin, Phone, MessageCircle, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <footer className="bg-zinc-950 pt-32 pb-12 relative overflow-hidden" id="contact">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                <div>
                    <h2 className="text-5xl md:text-8xl font-serif font-bold mb-10 text-white tracking-tight">
                        Let's Talk.
                    </h2>
                    <p className="text-xl text-gray-400 max-w-md mb-12 font-light">
                        Ready to start your next project? I specialize in building high-quality, advanced web applications that stand out.
                    </p>
                    <WaterButton onClick={() => window.open('https://wa.me/8801787305146', '_blank')}>
                        Chat on WhatsApp
                    </WaterButton>
                </div>

                <div className="flex flex-col justify-center space-y-12 lg:pl-12 border-l border-white/5">
                    <div className="group">
                        <div className="flex items-center gap-4 mb-2">
                            <MapPin className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Location</h3>
                        </div>
                        <p className="text-2xl text-white font-serif">Dhaka, Mirpur, Bangladesh</p>
                    </div>

                    <div className="group">
                         <div className="flex items-center gap-4 mb-2">
                            <Phone className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Phone</h3>
                        </div>
                        <p className="text-2xl text-white font-serif">01787305146</p>
                    </div>

                    <div className="group">
                         <div className="flex items-center gap-4 mb-2">
                            <MessageCircle className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">WhatsApp</h3>
                        </div>
                        <p className="text-2xl text-white font-serif">01787305146</p>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                  <h4 className="text-3xl font-serif font-bold text-white mb-2">DOYAIKI.</h4>
                  <p className="text-gray-600 text-sm">
                      © {new Date().getFullYear()} Doyaiki. All rights reserved.
                  </p>
                </div>
                
                <p className="text-gray-500 text-sm font-semibold tracking-[0.2em] uppercase">
                    Designed by Doyaiki
                </p>
            </div>
        </div>
    </footer>
  );
};
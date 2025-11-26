import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Check, Mail, Phone, MapPin, Zap, Target, Users, TrendingUp, ArrowRight, Star, Play } from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: Zap, title: 'Inovasi Terdepan', desc: 'Solusi teknologi terkini untuk bisnis modern', color: 'from-yellow-400 to-orange-500' },
    { icon: Target, title: 'Presisi Tinggi', desc: 'Fokus pada hasil dan pencapaian target bisnis', color: 'from-blue-400 to-cyan-500' },
    { icon: Users, title: 'Tim Profesional', desc: 'Berpengalaman dan berdedikasi tinggi', color: 'from-purple-400 to-pink-500' },
    { icon: TrendingUp, title: 'Pertumbuhan Cepat', desc: 'Strategi yang terbukti meningkatkan revenue', color: 'from-green-400 to-emerald-500' }
  ];

  const services = [
    { 
      name: 'Starter Plan', 
      price: '5 Juta', 
      period: '/bulan',
      features: ['Website Professional', 'SEO Basic', 'Support Email', '2 Revisi'],
      popular: false,
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Business Plan', 
      price: '15 Juta', 
      period: '/bulan',
      features: ['Website + Mobile App', 'SEO Premium', 'Support 24/7', 'Unlimited Revisi', 'Analytics Dashboard'],
      popular: true,
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'Enterprise', 
      price: 'Custom', 
      period: '',
      features: ['Full Stack Solution', 'AI Integration', 'Dedicated Team', 'Custom Features', 'Priority Support'],
      popular: false,
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const testimonials = [
    { name: 'Budi Santoso', company: 'Tech Startup Indonesia', text: 'Luar biasa! Revenue kami meningkat 300% dalam 6 bulan.', rating: 5 },
    { name: 'Sarah Wijaya', company: 'E-Commerce Fashion', text: 'Tim yang sangat profesional dan hasil melebihi ekspektasi.', rating: 5 },
    { name: 'Andi Pratama', company: 'Fintech Solution', text: 'Partner terbaik untuk transformasi digital perusahaan kami.', rating: 5 }
  ];

  const stats = [
    { number: '500+', label: 'Klien Puas' },
    { number: '98%', label: 'Success Rate' },
    { number: '50+', label: 'Expert Team' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                <Zap className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                NexGen
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Beranda', 'Fitur', 'Layanan', 'Testimoni', 'Kontak'].map((item, idx) => (
                <a 
                  key={idx}
                  href={`#${item.toLowerCase()}`} 
                  className="text-gray-300 hover:text-white transition relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            <button className="hidden md:block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105">
              Mulai Gratis
            </button>

            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-purple-500/20">
            <div className="px-4 py-6 space-y-4">
              {['Beranda', 'Fitur', 'Layanan', 'Testimoni', 'Kontak'].map((item, idx) => (
                <a 
                  key={idx}
                  href={`#${item.toLowerCase()}`} 
                  className="block text-gray-300 hover:text-white transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full">
                Mulai Gratis
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm backdrop-blur-sm">
                🚀 Platform #1 untuk Transformasi Digital
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Wujudkan
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                  Bisnis Impian
                </span>
                Anda
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Transformasi digital yang cepat, efisien, dan terukur. Tingkatkan revenue hingga 300% dengan teknologi terdepan dan strategi yang terbukti.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 flex items-center justify-center">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button className="group border-2 border-purple-500/50 text-white px-8 py-4 rounded-full hover:bg-purple-500/10 transition-all flex items-center justify-center">
                  <Play className="mr-2" size={20} />
                  Lihat Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 pt-8">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center transform hover:scale-110 transition-transform">
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-xs md:text-sm text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image/Animation */}
            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg border border-purple-500/30 p-8 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" 
                    alt="Analytics Dashboard"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </div>
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-4 shadow-2xl animate-float">
                <div className="text-2xl font-bold">+300%</div>
                <div className="text-sm opacity-90">Revenue Growth</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 shadow-2xl animate-float" style={{animationDelay: '1s'}}>
                <div className="flex items-center space-x-2">
                  <Star className="text-yellow-300" fill="currentColor" size={20} />
                  <span className="text-2xl font-bold">4.9/5</span>
                </div>
                <div className="text-sm opacity-90">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fitur" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Mengapa <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Memilih Kami?</span>
            </h2>
            <p className="text-xl text-gray-400">Keunggulan yang membedakan kami dari kompetitor</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="group relative bg-slate-800/50 backdrop-blur-lg border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 transform group-hover:rotate-12 group-hover:scale-110 transition-all`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Paket <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Layanan</span>
            </h2>
            <p className="text-xl text-gray-400">Pilih paket yang sesuai dengan kebutuhan bisnis Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className={`relative bg-slate-800/50 backdrop-blur-lg border ${service.popular ? 'border-purple-500 scale-105' : 'border-purple-500/20'} rounded-3xl p-8 transform hover:scale-105 transition-all duration-300 ${service.popular ? 'shadow-2xl shadow-purple-500/30' : ''}`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">{service.name}</h3>
                  <div className="flex items-end justify-center">
                    <span className={`text-5xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                      {service.price}
                    </span>
                    <span className="text-gray-400 ml-2 mb-2">{service.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <Check className="text-green-400 mr-3 flex-shrink-0" size={20} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <button className={`w-full bg-gradient-to-r ${service.gradient} text-white py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105`}>
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimoni" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Apa Kata <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Klien Kami?</span>
            </h2>
            <p className="text-xl text-gray-400">Testimoni dari klien yang telah merasakan manfaatnya</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testi, idx) => (
              <div 
                key={idx}
                className="bg-slate-800/50 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all transform hover:-translate-y-2"
              >
                <div className="flex mb-4">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400" fill="currentColor" size={20} />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testi.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xl font-bold">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{testi.name}</div>
                    <div className="text-sm text-gray-400">{testi.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg border border-purple-500/30 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Siap Memulai Transformasi Digital?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Dapatkan konsultasi gratis dan lihat bagaimana kami bisa membantu bisnis Anda tumbuh
            </p>
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105">
              Hubungi Kami Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Mari <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Berdiskusi</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Tim kami siap membantu Anda menemukan solusi terbaik untuk bisnis Anda.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Mail, text: 'hello@nexgen.com' },
                  { icon: Phone, text: '+62 812-3456-7890' },
                  { icon: MapPin, text: 'Jakarta, Indonesia' }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center space-x-4 group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={24} />
                      </div>
                      <span className="text-lg text-gray-300 group-hover:text-white transition">{item.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Image */}
              <div className="mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" 
                  alt="Team Meeting"
                  className="rounded-2xl w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Nama Lengkap</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-700/50 border border-purple-500/30 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-slate-700/50 border border-purple-500/30 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Nomor Telepon</label>
                  <input 
                    type="tel" 
                    className="w-full bg-slate-700/50 border border-purple-500/30 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition"
                    placeholder="+62 812-3456-7890"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Pesan</label>
                  <textarea 
                    rows="4"
                    className="w-full bg-slate-700/50 border border-purple-500/30 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition resize-none"
                    placeholder="Ceritakan tentang proyek Anda..."
                  ></textarea>
                </div>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Terima kasih! Pesan Anda telah dikirim. Tim kami akan segera menghubungi Anda.');
                  }}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
                >
                  Kirim Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  NexGen
                </span>
              </div>
              <p className="text-gray-400">Transformasi digital untuk masa depan bisnis Anda.</p>
            </div>
            
            {['Produk', 'Perusahaan', 'Sumber Daya'].map((title, idx) => (
              <div key={idx}>
                <h3 className="font-semibold mb-4">{title}</h3>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white cursor-pointer transition">Link 1</li>
                  <li className="hover:text-white cursor-pointer transition">Link 2</li>
                  <li className="hover:text-white cursor-pointer transition">Link 3</li>
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-purple-500/20 pt-8 text-center text-gray-400">
            <p>© 2024 NexGen. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
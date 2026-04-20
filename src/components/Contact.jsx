import { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Calendar, Users, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const timeSlots = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];
const occasions = ['Casual Dining', 'Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Family Gathering'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', requests: '' });
  const [submitted, setSubmitted] = useState(false);
  const leftRef = useScrollAnimation();
  const rightRef = useScrollAnimation();

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', requests: '' });
    }, 4000);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-on-scroll">
          <p className="text-amber-500 font-medium uppercase tracking-widest text-sm mb-2">Reservations</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-4">Reserve Your Table</h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Secure your spot for an unforgettable dining experience. We recommend booking at least 2 days in advance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info */}
          <div ref={leftRef} className="animate-on-scroll lg:col-span-2 flex flex-col gap-4">
            {/* Contact cards */}
            {[
              { icon: MapPin, title: 'Location', lines: ['12 Rue de la Paix, Paris', 'Open for dine-in & private events'] },
              { icon: Phone, title: 'Phone', lines: ['+33 1 23 45 67 89', 'Reservations & enquiries'] },
              { icon: Mail, title: 'Email', lines: ['hello@saveur.com', 'Catering & events: events@saveur.com'] },
              { icon: Clock, title: 'Hours', lines: ['Mon–Fri: 12pm–10pm', 'Sat–Sun: 10am–11pm'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-stone-800 mb-0.5">{title}</p>
                  {lines.map(l => <p key={l} className="text-stone-500 text-sm">{l}</p>)}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-44 relative bg-stone-200">
              <img
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69c6df?w=600&q=60"
                alt="Restaurant location map"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="bg-white rounded-full px-4 py-2 text-sm font-medium text-stone-700 shadow-lg flex items-center gap-2">
                  <MapPin size={14} className="text-amber-500" /> 12 Rue de la Paix, Paris
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div ref={rightRef} className="animate-on-scroll lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-sm p-7 md:p-9">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-stone-800 mb-2">Booking Confirmed!</h3>
                  <p className="text-stone-500">We've received your reservation. A confirmation email will be sent shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="font-display text-xl font-bold text-stone-800">Booking Details</h3>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                        placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                        placeholder="your@email.com" />
                    </div>
                  </div>

                  {/* Phone + Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">Phone Number</label>
                      <input name="phone" value={form.phone} onChange={handleChange}
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
                        placeholder="+1 234 567 890" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">
                        <Users size={14} className="inline mr-1" />Guests *
                      </label>
                      <select name="guests" value={form.guests} onChange={handleChange} required
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition bg-white">
                        {[1,2,3,4,5,6,7,8,10,12].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Date + Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">
                        <Calendar size={14} className="inline mr-1" />Date *
                      </label>
                      <input name="date" type="date" value={form.date} onChange={handleChange} required min={today}
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-600 mb-1.5">Preferred Time *</label>
                      <select name="time" value={form.time} onChange={handleChange} required
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition bg-white">
                        <option value="">Select a time slot</option>
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="block text-sm font-medium text-stone-600 mb-1.5">Occasion</label>
                    <div className="flex flex-wrap gap-2">
                      {occasions.map(occ => (
                        <button type="button" key={occ}
                          onClick={() => setForm(prev => ({ ...prev, occasion: occ }))}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all
                            ${form.occasion === occ ? 'bg-amber-500 border-amber-500 text-white' : 'border-stone-200 text-stone-600 hover:border-amber-400'}`}>
                          {occ}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special requests */}
                  <div>
                    <label className="block text-sm font-medium text-stone-600 mb-1.5">Special Requests</label>
                    <textarea name="requests" value={form.requests} onChange={handleChange} rows={3}
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition resize-none"
                      placeholder="Dietary restrictions, allergies, special arrangements..." />
                  </div>

                  <button type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-200 active:scale-95">
                    Confirm Reservation
                  </button>

                  <p className="text-xs text-stone-400 text-center">
                    By booking, you agree to our cancellation policy. Free cancellation up to 24 hours before your reservation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

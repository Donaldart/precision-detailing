import { Helmet } from 'react-helmet-async';
import { Star, Quote, Heart } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      location: 'Phoenix, AZ',
      rating: 5,
      date: '2 weeks ago',
      text: 'Absolutely incredible service! They came to my office and detailed my SUV while I worked. The interior looks brand new, and the ceramic coating they applied makes it shine like crazy. Highly recommend Prism Detailing!',
      category: 'Full Detail + Ceramic'
    },
    {
      name: 'Michael Chen',
      location: 'Scottsdale, AZ',
      rating: 5,
      date: '1 month ago',
      text: 'Best mobile detailing in the valley. They were on time, extremely professional, and the attention to detail was impressive. They even cleaned the spots I usually miss. Truly a premium experience.',
      category: 'Interior Shine'
    },
    {
      name: 'David Wilson',
      location: 'Peoria, AZ',
      rating: 5,
      date: '2 months ago',
      text: 'I\'ve tried several detailing services, but Prism is on another level. The "vibrant" description is accurate—my car literally looks more colorful after their treatment. Great value for the price.',
      category: 'Exterior Gloss'
    },
    {
      name: 'Elena Rodriguez',
      location: 'Glendale, AZ',
      rating: 5,
      date: '3 months ago',
      text: 'Great experience from start to finish. Easy booking process and fantastic results. My kids made a mess of the back seat, and I thought the stains were permanent, but Prism got them all out!',
      category: 'Interior Deep Clean'
    }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen py-12 md:py-20">
      <Helmet>
        <title>Customer Reviews | Detailing Hub</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary mb-6">
            <Heart size={16} fill="currentColor" />
            Loved by 1,250+ Drivers
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">What Our <span className="text-primary italic">Clients</span> Say</h1>
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="flex text-yellow-500">
               {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <span className="text-2xl font-bold">4.9/5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="glass-card p-8 relative">
              <div className="absolute top-8 right-8 text-primary/10">
                <Quote size={60} />
              </div>
              <div className="flex text-yellow-500 mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">{review.location} • {review.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div class="glass-card p-10 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Experienced the Detailing Hub Shine?</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8">We love hearing from our clients. Your feedback helps us maintain our high standard of "Professional Automotive Care".</p>
            <button className="btn-prism px-10">
              Leave a Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;

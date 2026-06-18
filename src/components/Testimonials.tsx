import React, { useState } from 'react';
import { INITIAL_REVIEWS, Review } from '../data';
import { Star, MessageSquarePlus, User, Calendar, CheckSquare } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showAddForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newText, setNewText] = useState('');
  const [newRating, setNewRating] = useState(5);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newName.trim() || !newText.trim()) {
      alert("Please fill in your name and comment.");
      return;
    }

    const addedReview: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newName,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      reviewText: newText,
      bikeModel: newModel.trim() || 'General Two-Wheeler Owner'
    };

    setReviews([addedReview, ...reviews]);
    setNewName('');
    setNewModel('');
    setNewText('');
    setNewRating(5);
    setShowForm(false);
  };

  return (
    <div className="bg-surface py-20" id="about">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        
        {/* Header Block Description */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-secondary/10 text-secondary border border-secondary/25 px-3 py-1 rounded-full mb-3">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span className="font-label-bold text-label-sm uppercase tracking-wider">Client Feedbacks</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-primary font-bold">Trusted by Thousands of Bengaluru Riders</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mt-2">
              Transparency, speed, and absolute structural precision are what make riders choose AK Automobiles year after year. Read some verified case studies.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showAddForm)}
            className="flex items-center gap-2 bg-secondary text-black px-6 py-3 rounded-sm font-label-bold text-label-bold shadow-lg hover:scale-105 active:scale-95 transition-all text-sm cursor-pointer font-bold"
          >
            <MessageSquarePlus className="w-5 h-5 text-black" />
            {showAddForm ? 'CANCEL WRITE' : 'SUBMIT YOUR REVIEW'}
          </button>
        </div>

        {/* Add Testimonial Form Drawer */}
        {showAddForm && (
          <form 
            onSubmit={handleSubmitReview}
            className="bg-surface-container border border-secondary p-6 rounded-sm mb-12 max-w-2xl mx-auto space-y-4 gold-shadow animate-fade-in"
          >
            <h4 className="font-headline-md text-headline-md text-secondary font-bold border-b border-outline pb-2">
              Share Your Mechanical Experience
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-bold text-label-bold text-primary mb-1">Your Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="E.g., Anand Kumar"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
              <div>
                <label className="block text-label-bold text-label-bold text-primary mb-1">Your Two-Wheeler Model</label>
                <input 
                  type="text" 
                  placeholder="E.g., Activa 125, Pulsar NS200"
                  value={newModel}
                  onChange={(e) => setNewModel(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-label-bold text-label-bold text-primary mb-1">Rating: {newRating} Stars</label>
              <div className="flex gap-2 text-secondary text-2xl pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="focus:outline-none hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <Star className={`w-8 h-8 ${newRating >= star ? 'fill-secondary text-secondary' : 'text-zinc-700'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-label-bold text-label-bold text-primary mb-1">Your Customer Review *</label>
              <textarea 
                rows={3}
                required
                placeholder="Give feedback on original quality filters, workshop hygiene, engine performance, timing, or mechanic behavior."
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-secondary text-black py-3 rounded-sm font-label-bold text-label-bold hover:bg-secondary/90 z-30 transition-all font-semibold text-center cursor-pointer uppercase tracking-wider"
            >
              PUBLISH REVIEW ON LIVE TIMELINE
            </button>
          </form>
        )}

        {/* Testimonials cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-surface-container border border-outline p-6 rounded-sm shadow-md flex flex-col justify-between hover:border-secondary transition-all"
            >
              <div>
                {/* Stars Indicator */}
                <div className="flex gap-1 text-secondary mb-4">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`w-5 h-5 ${idx < rev.rating ? 'fill-secondary text-secondary' : 'text-zinc-800'}`} 
                    />
                  ))}
                </div>

                <p className="font-body-md text-primary italic leading-relaxed mb-6">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Reviewer signature */}
              <div className="pt-4 border-t border-outline/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center font-bold">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-label-bold text-label-bold text-primary">{rev.name}</h5>
                    <p className="text-xs text-on-surface-variant font-medium">{rev.bikeModel}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-on-surface-variant font-bold uppercase bg-surface px-2 py-0.5 rounded-sm flex items-center gap-1">
                    <CheckSquare className="w-3 h-3 text-secondary" />
                    VERIFIED
                  </span>
                  <p className="text-[10px] text-on-surface-variant opacity-60 font-semibold mt-1">{rev.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

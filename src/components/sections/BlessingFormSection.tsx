import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2, Heart, Sparkles, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { saveBlessing } from '../../utils/storage';
import { weddingConfig } from '../../config/weddingConfig';
import { GoldDivider } from '../decorative/GoldDivider';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';

const blessingSchema = z.object({
  guestName: z
    .string()
    .min(2, 'Please enter your name (minimum 2 characters)')
    .max(60, 'Name must be under 60 characters'),
  relationship: z.string().max(60).optional(),
  message: z
    .string()
    .min(5, 'Please write a heartfelt blessing (at least 5 characters)')
    .max(500, 'Blessing must be within 500 characters'),
  attendance: z.enum(['attending', 'regret', 'undecided']).optional(),
  isPublic: z.boolean().default(true),
});

type BlessingFormValues = z.infer<typeof blessingSchema>;

export const BlessingFormSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<BlessingFormValues>({
    resolver: zodResolver(blessingSchema),
    defaultValues: {
      guestName: '',
      relationship: '',
      message: '',
      attendance: 'attending',
      isPublic: true,
    },
  });

  const messageValue = watch('message') || '';

  const onSubmit = async (data: BlessingFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate brief network delay for polish
      await new Promise((resolve) => setTimeout(resolve, 800));

      saveBlessing({
        guestName: data.guestName.trim(),
        relationship: data.relationship?.trim(),
        message: data.message.trim(),
        attendance: data.attendance,
        isPublic: data.isPublic,
      });

      // Trigger celebratory confetti
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#C5A253', '#781F32', '#F3E5AB', '#A77B35'],
      });

      setIsSuccess(true);
      reset();
    } catch (e) {
      console.error('Failed to submit blessing', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="blessings"
      className="relative py-14 xs:py-16 sm:py-20 px-3 xs:px-4 sm:px-6 bg-ivory overflow-hidden"
    >
      <div className="max-w-2xl w-full mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 xs:mb-10">
          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-gold-deep font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-semibold mb-2">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
            <span>Send Warm Wishes</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-gold" />
          </div>

          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-maroon-dark font-bold tracking-wide">
            Your Blessings Mean the World to Us
          </h2>

          <GoldDivider variant="lotus" className="my-2" />

          <p className="font-serif italic text-sm sm:text-lg text-royalText-muted max-w-lg mx-auto px-2">
            Your presence and blessings will make our celebration even more special. Leave us a heartfelt message.
          </p>
        </div>

        {/* Form Container Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-card-paper rounded-2xl sm:rounded-3xl p-4 xs:p-6 sm:p-10 shadow-royal-lg border-2 border-gold-antique"
        >
          <CardCornerOrnaments />

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="py-6 xs:py-10 text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 xs:w-16 xs:h-16 rounded-full bg-ivory-200 border-2 border-gold flex items-center justify-center text-maroon mb-3 xs:mb-4 shadow-sm">
                  <CheckCircle2 className="w-8 h-8 xs:w-10 xs:h-10 text-gold-deep stroke-[2]" />
                </div>

                <h3 className="font-display text-xl xs:text-2xl sm:text-3xl text-maroon-dark font-bold mb-2">
                  Dhanyavaad! Thank You for Your Blessings
                </h3>

                <p className="font-serif text-sm xs:text-base sm:text-lg text-royalText max-w-md mx-auto mb-5 xs:mb-6">
                  Your heartfelt wishes have been received with immense gratitude by{' '}
                  <span className="font-semibold text-maroon-DEFAULT">
                    {weddingConfig.brideName} &amp; {weddingConfig.groomName}
                  </span>{' '}
                  and their families.
                </p>

                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="inline-flex items-center space-x-2 px-5 xs:px-6 py-2 xs:py-2.5 rounded-full border border-gold bg-ivory-100 hover:bg-gold-light/20 text-maroon-dark font-royal text-[11px] xs:text-xs uppercase tracking-wider font-semibold transition-all active:scale-95 shadow-xs"
                >
                  <Heart className="w-3.5 h-3.5 xs:w-4 xs:h-4 fill-maroon text-maroon" />
                  <span>Send Another Blessing</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 xs:space-y-5"
                noValidate
              >
                {/* Guest Name Field */}
                <div>
                  <label
                    htmlFor="guestName"
                    className="block font-royal text-[11px] xs:text-xs uppercase tracking-wider text-maroon-dark font-bold mb-1"
                  >
                    Your Name <span className="text-maroon">*</span>
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    placeholder="e.g. Rahul &amp; Priya Sharma"
                    {...register('guestName')}
                    className={`w-full px-3.5 xs:px-4 py-2.5 xs:py-3 rounded-xl bg-ivory-100 border text-royalText text-sm placeholder-royalText-muted/50 focus:outline-none focus:ring-2 focus:ring-gold transition-all ${
                      errors.guestName ? 'border-red-500' : 'border-gold-antique/50'
                    }`}
                  />
                  {errors.guestName && (
                    <p className="mt-1 text-xs text-red-600 font-sans">
                      {errors.guestName.message}
                    </p>
                  )}
                </div>

                {/* Relationship Field */}
                <div>
                  <label
                    htmlFor="relationship"
                    className="block font-royal text-[11px] xs:text-xs uppercase tracking-wider text-maroon-dark font-bold mb-1"
                  >
                    Relationship with Couple <span className="text-royalText-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id="relationship"
                    type="text"
                    placeholder="e.g. Bride's Cousin, Groom's Friend, Family Well-wisher"
                    {...register('relationship')}
                    className="w-full px-3.5 xs:px-4 py-2.5 xs:py-3 rounded-xl bg-ivory-100 border border-gold-antique/50 text-royalText text-sm placeholder-royalText-muted/50 focus:outline-none focus:ring-2 focus:ring-gold transition-all"
                  />
                </div>

                {/* Attendance RSVP Option */}
                <div>
                  <label className="block font-royal text-[11px] xs:text-xs uppercase tracking-wider text-maroon-dark font-bold mb-1.5">
                    Will you be joining us in Udaipur?
                  </label>
                  <div className="grid grid-cols-1 xs:grid-cols-3 gap-2 sm:gap-3">
                    <label className="flex items-center justify-center p-2 xs:p-2.5 rounded-xl border border-gold-antique/50 bg-ivory-100 cursor-pointer hover:bg-gold-light/20 transition-colors text-xs font-medium text-royalText has-[:checked]:border-maroon has-[:checked]:bg-maroon has-[:checked]:text-gold-light">
                      <input
                        type="radio"
                        value="attending"
                        {...register('attendance')}
                        className="sr-only"
                      />
                      <span>Joyfully Yes</span>
                    </label>
                    <label className="flex items-center justify-center p-2 xs:p-2.5 rounded-xl border border-gold-antique/50 bg-ivory-100 cursor-pointer hover:bg-gold-light/20 transition-colors text-xs font-medium text-royalText has-[:checked]:border-maroon has-[:checked]:bg-maroon has-[:checked]:text-gold-light">
                      <input
                        type="radio"
                        value="regret"
                        {...register('attendance')}
                        className="sr-only"
                      />
                      <span>In Spirit</span>
                    </label>
                    <label className="flex items-center justify-center p-2 xs:p-2.5 rounded-xl border border-gold-antique/50 bg-ivory-100 cursor-pointer hover:bg-gold-light/20 transition-colors text-xs font-medium text-royalText has-[:checked]:border-maroon has-[:checked]:bg-maroon has-[:checked]:text-gold-light">
                      <input
                        type="radio"
                        value="undecided"
                        {...register('attendance')}
                        className="sr-only"
                      />
                      <span>Awaiting Dates</span>
                    </label>
                  </div>
                </div>

                {/* Blessing Message Field */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label
                      htmlFor="message"
                      className="font-royal text-[11px] xs:text-xs uppercase tracking-wider text-maroon-dark font-bold"
                    >
                      Heartfelt Blessing &amp; Wishes <span className="text-maroon">*</span>
                    </label>
                    <span className="text-[10px] xs:text-[11px] text-royalText-muted font-sans">
                      {messageValue.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="May your journey together be filled with boundless joy, divine blessings, and endless love..."
                    {...register('message')}
                    className={`w-full px-3.5 xs:px-4 py-2.5 xs:py-3 rounded-xl bg-ivory-100 border text-royalText text-sm placeholder-royalText-muted/50 focus:outline-none focus:ring-2 focus:ring-gold transition-all resize-none ${
                      errors.message ? 'border-red-500' : 'border-gold-antique/50'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 font-sans">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Public Display Permission Checkbox */}
                <div className="flex items-start space-x-2 pt-1">
                  <input
                    type="checkbox"
                    id="isPublic"
                    {...register('isPublic')}
                    className="mt-1 h-4 w-4 rounded border-gold-antique text-maroon focus:ring-gold cursor-pointer"
                  />
                  <label
                    htmlFor="isPublic"
                    className="text-[11px] xs:text-xs text-royalText-muted cursor-pointer select-none leading-relaxed"
                  >
                    Display this blessing on the public Guest Wishes Wall (attendance details will remain strictly private).
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-2 sm:pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2 py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-gold-antique via-gold to-gold-deep text-maroon-dark font-royal font-bold text-xs xs:text-sm tracking-wider uppercase shadow-royal hover:brightness-105 active:scale-98 transition-all disabled:opacity-60 border border-gold-light"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Blessings...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                        <span>Send Sacred Blessings</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

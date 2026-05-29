/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ConsultationBooking, TailoringSpec } from "../types";
import { Calendar, Phone, Mail, Clock, ShieldCheck, MapPin, Trash2, ArrowRight, Sparkles } from "lucide-react";

interface BookingFormProps {
  formData?: TailoringSpec | null;
  onClearFormSpecs?: () => void;
  aiReferenceImage?: string | null;
  onClearAiReference?: () => void;
}

export default function BookingForm({ 
  formData = null, 
  onClearFormSpecs, 
  aiReferenceImage = null, 
  onClearAiReference 
}: BookingFormProps) {
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [fittingType, setFittingType] = useState<"showroom" | "video">("showroom");
  const [notes, setNotes] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (aiReferenceImage) {
      setUploadedImage(aiReferenceImage);
    }
  }, [aiReferenceImage]);

  const handleClearReference = () => {
    setUploadedImage(null);
    if (onClearAiReference) {
      onClearAiReference();
    }
  };

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date || !time) return;

    // Simulate luxury appointment registry
    const reservation: ConsultationBooking = {
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
      preferredDate: date,
      preferredTimeSlot: time,
      sizingSpec: formData || undefined,
      extraNotes: notes,
    };

    console.log("Registered Booking spec:", reservation);
    setSuccess(true);
  };

  const handleResetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setTime("");
    setNotes("");
    setUploadedImage(null);
    setSuccess(false);
  };

  // Pre-fill email hyperlink content to enable direct luxury mail initiation
  const generateMailtoLink = () => {
    const subject = encodeURIComponent("Bespoke Fitting Appointment Request - V.S Couture Signature");
    let bodyText = `Hello V.S Couture Team,\n\nI would like to request an exclusive style appointment.\n`;
    bodyText += `Name: ${name || "[Name]"}\n`;
    bodyText += `Phone: ${phone || "[Phone]"}\n`;
    bodyText += `Fitting Mode: ${fittingType === "showroom" ? "Showroom Fitting" : "Virtual Video Consultation"}\n`;
    bodyText += `Date: ${date || "[Preferred Date]"}\n`;
    bodyText += `Time: ${time || "[Preferred Time]"}\n\n`;

    if (formData) {
      bodyText += `Drafted Garment Blueprint:\n`;
      bodyText += `- Garment Type: ${formData.garmentType.replace("_", " ").toUpperCase()}\n`;
      bodyText += `- Textile Selected: ${formData.textile.replace("_", " ").toUpperCase()}\n`;
      bodyText += `- Occasion Silhouette: ${formData.occasion.replace("_", " ")}\n`;
      bodyText += `- Dimensions: Chest ${formData.chestSize}cm | Waist ${formData.waistSize}cm | Hips ${formData.hipsSize}cm | Height ${formData.heightCm}cm\n\n`;
    }

    if (notes) {
      bodyText += `Additional Notes: ${notes}\n`;
    }

    if (uploadedImage) {
      bodyText += `Reference Image Selected: [Client uploaded custom inspiration design photo]\n`;
    }

    bodyText += `\nBest regards,\n${name || "[Your Name]"}`;
    return `mailto:info@vscouturesignature.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  return (
    <section id="appointments" className="py-20 bg-[#F9F7F2] border-t border-[#D4C4B5]/40 flex items-center justify-center relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Quick Info Pillar - Span 5 */}
          <div className="lg:col-span-4 bg-white border border-[#D4C4B5]/60 rounded-none p-6 md:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#8B7355] block mb-2 font-bold">
                 showroom fits
              </span>
              <h3 className="text-3xl font-serif text-[#1A1A1A] mb-6 font-light leading-snug">
                Exclusive Appointment
              </h3>
              <p className="text-neutral-600 text-xs leading-relaxed mb-8 font-light font-sans">
                Secure your individual pattern fitting in our private showroom suite, or coordinate via a high-definition style video conference with our stylists.
              </p>

              <div className="space-y-6">
                {/* Physical Location info */}
                <div className="flex gap-3 text-xs">
                  <MapPin size={16} className="text-[#8B7355] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#1A1A1A] font-serif">Flagship Showroom</h5>
                    <p className="text-neutral-525 font-light mt-0.5 leading-relaxed font-sans">
                      Custom-fittings booked via telephone or direct reservation in Abuja & Lagos.
                    </p>
                  </div>
                </div>

                {/* Direct Dial Link */}
                <div className="flex gap-3 text-xs">
                  <Phone size={16} className="text-[#8B7355] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#1A1A1A] font-serif">Direct Showroom Dial</h5>
                    <a href="tel:09161288183" id="direct-dial-contact" className="text-[#8B7355] font-bold hover:text-[#745F45] block mt-0.5 font-sans">
                      09161288183
                    </a>
                  </div>
                </div>

                {/* Direct Email Link */}
                <div className="flex gap-3 text-xs">
                  <Mail size={16} className="text-[#8B7355] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#1A1A1A] font-serif">Enquiry Hotline</h5>
                    <a href="mailto:info@vscouturesignature.com" id="direct-email-contact" className="text-[#8B7355] font-bold hover:text-[#745F45] block mt-0.5 font-sans">
                      info@vscouturesignature.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF7ED] p-4 rounded-none border border-[#D4C4B5]/40 mt-8 flex gap-2 text-[10px] text-neutral-500 font-sans">
              <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
              <p>Your measurements represent private, locked style assets. Zero data profiles are ever exposed.</p>
            </div>
          </div>

          {/* Form Panel - Span 8 */}
          <div className="lg:col-span-8 bg-white border border-[#D4C4B5]/60 rounded-none p-6 md:p-8 shadow-xl">
            
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  id="form-booking"
                  onSubmit={handleBookingSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  
                  {/* Sizing Blueprint badge if exists */}
                  {formData && (
                    <motion.div
                      layout
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-4 bg-[#FAF7ED] rounded-none border border-[#8B7355]/40 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-none bg-[#8B7355]/10 flex items-center justify-center text-[#8B7355]">
                          <Clock size={14} className="animate-pulse" />
                        </div>
                        <div>
                          <p className="text-[10px] text-[#8B7355] font-mono font-bold uppercase tracking-wider">
                            Active Drapery Specs Attached
                          </p>
                          <p className="text-neutral-600 text-xs font-light">
                            {formData.garmentType.replace("_", " ").toUpperCase()} using {formData.textile.replace("_", " ").toUpperCase()} ({formData.chestSize} / {formData.waistSize} / {formData.hipsSize} cm)
                          </p>
                        </div>
                      </div>
                      <button
                        id="btn-remove-specs"
                        type="button"
                        onClick={onClearFormSpecs}
                        title="Remove attached specifications"
                        className="p-2 text-neutral-400 hover:text-red-500 hover:bg-neutral-100 rounded-none transition-all"
                      >
                        <Trash2 size={13} />
                      </button>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Client full name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Victor Otsoge"
                        className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs text-[#1A1A1A] bg-white focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. client@name.com"
                        className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs text-[#1A1A1A] bg-white focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Phone contact
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 09161288183"
                        className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs text-[#1A1A1A] bg-white focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                      />
                    </div>

                    {/* Fitting Type */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Fitting Mode
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          id="btn-fitting-showroom"
                          onClick={() => setFittingType("showroom")}
                          className={`py-3 px-2 text-xs border rounded-none transition-all ${
                            fittingType === "showroom"
                              ? "bg-[#1A1A1A] border-[#1A1A1A] font-bold text-white shadow-sm"
                              : "border-[#D4C4B5] bg-white text-neutral-600 hover:bg-[#F9F7F2]/40"
                          }`}
                        >
                          Showroom Abuja/Lagos
                        </button>
                        <button
                          type="button"
                          id="btn-fitting-video"
                          onClick={() => setFittingType("video")}
                          className={`py-3 px-2 text-xs border rounded-none transition-all ${
                            fittingType === "video"
                              ? "bg-[#1A1A1A] border-[#1A1A1A] font-bold text-white shadow-sm"
                              : "border-[#D4C4B5] bg-white text-neutral-600 hover:bg-[#F9F7F2]/40"
                          }`}
                        >
                          Secure Video Drape
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Date */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs text-[#1A1A1A] bg-white focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                        Preferred Timeslot
                      </label>
                      <select
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs bg-white text-[#1A1A1A] focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                      >
                        <option value="">Choose fitting hour...</option>
                        <option value="09:00 - 11:00 AM">Morning slots: 09:00 - 11:00 AM</option>
                        <option value="11:30 - 01:30 PM">Midday slots: 11:30 - 01:30 PM</option>
                        <option value="02:00 - 04:00 PM">Afternoon slots: 02:00 - 04:00 PM</option>
                        <option value="04:30 - 06:30 PM">Twilight slots: 04:30 - 06:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Reference Design Photo Upload */}
                  <div className="border border-[#D4C4B5]/60 p-5 bg-[#FAF7ED]/35 rounded-none">
                    <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-2 flex items-center gap-1.5">
                      <Sparkles size={12} className="text-[#8B7355] animate-pulse" /> Upload Reference Style Photo
                    </label>
                    <p className="text-[11px] text-neutral-500 font-light mb-4">
                      Have a specific style design, pants cut, skirt flow, Bubu pattern, or picnic wear you would like us to craft? Upload your reference image below.
                    </p>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFileChange(e.target.files[0]);
                        }
                      }}
                      accept="image/*"
                      className="hidden"
                    />

                    {!uploadedImage ? (
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-none p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                          isDragging
                            ? "border-[#8B7355] bg-[#8B7355]/5"
                            : "border-[#D4C4B5]/80 hover:border-[#8B7355] bg-white hover:bg-[#FAF7ED]/25"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-none bg-[#FAF7ED] flex items-center justify-center text-[#8B7355] border border-[#D4C4B5]">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#1A1A1A] font-serif">
                            Drag & drop reference image
                          </p>
                          <p className="text-[9px] text-neutral-500 mt-1 font-mono uppercase tracking-wider">
                            or click to browse library
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3 border border-[#D4C4B5] relative">
                        <div className="relative w-20 h-20 border border-[#D4C4B5]/60 overflow-hidden shrink-0">
                          <img
                            src={uploadedImage}
                            alt="Reference"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-grow text-center sm:text-left space-y-1">
                          <h4 className="text-xs font-serif font-bold text-[#1A1A1A]">
                            Client Style Reference Attached
                          </h4>
                          <p className="text-[10px] text-neutral-505 leading-snug">
                            Reference logged. Our master tailors will cross-check this inspiration during your fit session.
                          </p>
                          <button
                            type="button"
                            onClick={handleClearReference}
                            className="text-[10px] font-mono tracking-wider uppercase text-red-500 hover:text-red-700 font-bold flex items-center justify-center sm:justify-start gap-1 mx-auto sm:mx-0"
                          >
                            <Trash2 size={11} /> Clear Reference
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider text-neutral-505 uppercase font-bold mb-1.5">
                      Personal styling requests
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Detail physical styling preferences (silhouettes, pocket variations, waist adjustments, height preferences)..."
                      className="w-full px-4 py-3 rounded-none border border-[#D4C4B5] text-xs text-[#1A1A1A] bg-white focus:ring-1 focus:ring-[#8B7355] focus:outline-none"
                    />
                  </div>

                  {/* Submit and Mail Option */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      id="btn-book-showroom-submit"
                      type="submit"
                      className="flex-grow py-4 bg-[#1A1A1A] hover:bg-[#8B7355] text-white rounded-none transition-all font-bold uppercase tracking-[0.15em] text-xs shrink-0 text-center flex items-center justify-center gap-1.5 font-sans border border-[#1A1A1A]"
                    >
                      Process Offline Booking <Calendar size={14} />
                    </button>
                    <a
                      id="btn-direct-mailto"
                      href={generateMailtoLink()}
                      className="px-6 py-4 bg-white border border-[#D4C4B5] text-[#1A1A1A] rounded-none hover:bg-[#F9F7F2] transition-all uppercase tracking-[0.15em] text-xs text-center font-bold flex items-center justify-center gap-1.5 font-sans"
                    >
                      Dispatch Email Directly <ArrowRight size={13} />
                    </a>
                  </div>

                </motion.form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95 }}
                  className="py-12 px-6 text-center space-y-6 font-sans"
                >
                  <div className="w-16 h-16 rounded-none bg-[#8B7355]/10 text-[#8B7355] flex items-center justify-center mx-auto border border-[#8B7355]/20">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#8B7355] font-mono font-bold uppercase block mb-1">
                      booking register success
                    </span>
                    <h3 className="text-3xl font-serif text-[#1A1A1A] font-light">
                      Aesthetic Reserved
                    </h3>
                    <p className="text-neutral-600 text-xs max-w-md mx-auto leading-relaxed mt-3 font-sans font-light">
                      Master tailor of V.S Couture has logged your spec profile. We will contact you or email within 6 hours to confirm slot timings at our showroom.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FAF7ED] rounded-none max-w-md mx-auto border border-[#D4C4B5]/60 text-left text-xs font-sans space-y-1">
                    <p className="text-[#8B7355] font-mono text-[9px] uppercase tracking-wider font-bold">Logged Summary</p>
                    <p className="text-neutral-800"><span className="text-neutral-400">Reserved Name:</span> {name}</p>
                    <p className="text-neutral-800"><span className="text-neutral-400">Pref. Timing:</span> {date} during {time}</p>
                    {formData && (
                      <p className="text-neutral-800 font-medium">
                        <span className="text-[#8B7355] font-normal">Blueprint:</span> {formData.garmentType.replace("_", " ").toUpperCase()} Fitted in {formData.textile.replace("_", " ")}
                      </p>
                    )}
                    {uploadedImage && (
                      <div className="pt-2.5 flex items-center gap-3 border-t border-[#D4C4B5]/30">
                        <img src={uploadedImage} alt="Success uploaded ref" className="w-10 h-10 object-cover border border-[#D4C4B5]" />
                        <span className="text-[10px] text-[#8B7355] font-mono uppercase tracking-wider font-bold">Inspiration Photo Blocked & Registered</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      id="btn-re-fit"
                      onClick={handleResetForm}
                      className="px-6 py-3 bg-[#F9F7F2] hover:bg-[#EDE9E1] text-[#1A1A1A] text-xs rounded-none font-bold uppercase tracking-wider transition-all border border-[#D4C4B5]/50"
                    >
                      Book Another Fitting
                    </button>
                    <a
                      id="btn-dial-quick-confirm"
                      href="tel:09161288183"
                      className="px-6 py-3 bg-[#8B7355] hover:bg-[#745F45] text-white text-xs rounded-none font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                    >
                      Call Showroom Now <Phone size={13} />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}

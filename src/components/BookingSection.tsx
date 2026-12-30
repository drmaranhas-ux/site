import { useState, useEffect } from 'react';
import {
  AlertCircle,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
  User,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { Translations } from '../lib/i18n';
import {
  type ServiceId,
  getTimeSlotsForDate,
  getNextAvailableDate,
  getTodayISO,
  generateConfirmationCode,
  buildWhatsappBookingUrl,
  formatDateBR,
} from '../lib/schedule';

interface BookingSectionProps {
  t: Translations;
  preselectedService: ServiceId | null;
}

export function BookingSection({ t, preselectedService }: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [service, setService] = useState<ServiceId>('consultation');
  const [date, setDate] = useState(getNextAvailableDate());
  const [timeSlot, setTimeSlot] = useState('');
  const [insurance, setInsurance] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<{
    code: string;
    name: string;
    serviceTitle: string;
    date: string;
    timeSlot: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const availableSlots = getTimeSlotsForDate(date);

  useEffect(() => {
    if (!availableSlots.includes(timeSlot)) {
      setTimeSlot(availableSlots[0] || '');
    }
  }, [date]);

  const serviceOptions: { id: ServiceId; label: string }[] = [
    { id: 'consultation', label: t.services.items.consultation.title },
    { id: 'knee', label: t.services.items.knee.title },
    { id: 'fracture', label: t.services.items.fracture.title },
    { id: 'spine', label: t.services.items.spine.title },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = patientName.trim();
    const cleanPhone = patientPhone.trim();
    const cleanEmail = patientEmail.trim();
    const cleanInsurance = insurance.trim().slice(0, 80);
    const cleanNotes = notes.trim().slice(0, 500);

    if (
      cleanName.length < 2 ||
      cleanPhone.length < 8 ||
      !/^[0-9+()\-\s]+$/.test(cleanPhone) ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail) ||
      !date ||
      !timeSlot
    ) {
      setErrorMsg(t.booking.errorInvalid);
      return;
    }

    setSubmitting(true);
    const confirmationCode = generateConfirmationCode();
    const currentUser = auth.currentUser;

    const payload: Record<string, unknown> = {
      patientName: cleanName.slice(0, 120),
      patientPhone: cleanPhone.slice(0, 30),
      patientEmail: cleanEmail.slice(0, 160),
      service,
      date,
      timeSlot,
      status: 'pending',
      confirmationCode,
      createdAt: serverTimestamp(),
    };

    if (cleanInsurance) payload.insurance = cleanInsurance;
    if (cleanNotes) payload.notes = cleanNotes;
    if (currentUser?.uid) payload.patientUid = currentUser.uid;

    try {
      await addDoc(collection(db, 'appointments'), payload);
      const serviceTitle =
        serviceOptions.find((s) => s.id === service)?.label || serviceOptions[0].label;
      setConfirmed({
        code: confirmationCode,
        name: cleanName,
        serviceTitle,
        date,
        timeSlot,
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'appointments');
      } catch {
        // Logged structured context for diagnostics; show patient-friendly fallback message
      }
      setErrorMsg(t.booking.errorSave);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="agendamento"
      className="py-20 md:py-24 bg-[#F4F9FC] dark:bg-[#081520] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Schedule Reference */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#087E8B] dark:text-[#BFD7EA] mb-3">
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.booking.kicker}</span>
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B3954] dark:text-white leading-tight text-balance">
                {t.booking.title}
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4] leading-relaxed">
                {t.booking.subtitle}
              </p>
            </div>

            <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5 text-[#0B3954] dark:text-white">
                <Clock className="w-5 h-5 text-[#B89242]" />
                <h3 className="font-semibold text-base">{t.booking.scheduleCardTitle}</h3>
              </div>

              <ul className="space-y-3 text-sm text-[#1F2937] dark:text-[#E5EDF2] tabular-nums">
                <li className="flex items-center gap-2 border-b border-[#0B3954]/8 dark:border-white/10 pb-2.5">
                  <Calendar className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                  <span>{t.booking.mon}</span>
                </li>
                <li className="flex items-center gap-2 border-b border-[#0B3954]/8 dark:border-white/10 pb-2.5">
                  <Calendar className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                  <span>{t.booking.tueThu}</span>
                </li>
                <li className="flex items-center gap-2 pb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0" strokeWidth={1.65} aria-hidden="true" />
                  <span>{t.booking.wedFri}</span>
                </li>
              </ul>

              <p className="text-xs text-[#1F2937]/70 dark:text-[#BFD7EA] pt-2 leading-relaxed border-t border-[#0B3954]/8 dark:border-white/10">
                {t.booking.weekendNote}
              </p>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#B89242]/10 dark:bg-[#D4B46A]/10 border border-[#B89242]/30 dark:border-[#D4B46A]/30 text-xs text-[#0B3954] dark:text-[#F4E8C6] leading-relaxed">
                <Info className="w-4 h-4 text-[#B89242] dark:text-[#D4B46A] shrink-0 mt-0.5" />
                <span>{t.booking.cmrbAvailabilityNote}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Online Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 md:p-8 shadow-sm">
              {confirmed ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#087E8B]/10 text-[#087E8B] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-semibold text-[#0B3954] dark:text-white">
                      {t.booking.successTitle}
                    </h3>
                    <p className="text-sm text-[#1F2937]/75 dark:text-[#CBD9E4] max-w-md mx-auto">
                      {t.booking.successMsg}
                    </p>
                  </div>

                  <div className="inline-block bg-[#E8F2F8] dark:bg-white/5 border border-[#0B3954]/10 dark:border-white/10 rounded-xl px-6 py-4 text-left space-y-1 text-sm tabular-nums">
                    <p className="text-xs text-[#1F2937]/60 dark:text-[#BFD7EA]">
                      {t.booking.codeLabel}
                    </p>
                    <p className="text-xl font-bold tracking-wider text-[#0B3954] dark:text-[#D4B46A]">
                      {confirmed.code}
                    </p>
                    <p className="pt-1 text-[#1F2937] dark:text-white">
                      {confirmed.serviceTitle} · {formatDateBR(confirmed.date)} · {confirmed.timeSlot}
                    </p>
                  </div>

                  <div className="max-w-md mx-auto flex items-start gap-2.5 p-3.5 rounded-xl bg-[#B89242]/10 dark:bg-[#D4B46A]/10 border border-[#B89242]/30 dark:border-[#D4B46A]/30 text-left text-xs text-[#0B3954] dark:text-[#F4E8C6] leading-relaxed">
                    <Info className="w-4 h-4 text-[#B89242] dark:text-[#D4B46A] shrink-0 mt-0.5" />
                    <span>{t.booking.cmrbAvailabilityNote}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsappBookingUrl(confirmed)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5B] text-white text-sm font-semibold transition-colors"
                    >
                      <i className="bi bi-whatsapp text-base leading-none" aria-hidden="true" />
                      {t.booking.whatsappConfirm}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmed(null);
                        setNotes('');
                      }}
                      className="px-5 py-3 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-white text-sm font-medium hover:bg-[#0B3954]/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      {t.booking.newBooking}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-[#0B3954]/10 dark:border-white/10">
                    <Calendar className="w-5 h-5 text-[#087E8B]" />
                    <h3 className="text-lg font-semibold text-[#0B3954] dark:text-white">
                      {t.booking.formTitle}
                    </h3>
                  </div>

                  {errorMsg && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <User className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.nameLabel} *</span>
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.booking.namePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.phoneLabel} *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={30}
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder={t.booking.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.emailLabel} *</span>
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={160}
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        placeholder={t.booking.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.serviceLabel} *</span>
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value as ServiceId)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.dateLabel} *</span>
                      </label>
                      <input
                        type="date"
                        required
                        min={getTodayISO()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                        <span>{t.booking.insuranceLabel}</span>
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        value={insurance}
                        onChange={(e) => setInsurance(e.target.value)}
                        placeholder={t.booking.insurancePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none"
                      />
                    </div>
                  </div>

                  {/* Interactive Time Slots Grid */}
                  <div>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                      <span>{t.booking.timeLabel} *</span>
                    </label>
                    {availableSlots.length === 0 ? (
                      <p className="text-xs text-[#B89242] bg-[#B89242]/10 border border-[#B89242]/25 rounded-lg px-3.5 py-2.5">
                        {date ? t.booking.noSlotsDay : t.booking.selectDateFirst}
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {availableSlots.map((slot) => {
                          const active = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                                  : 'bg-[#F5F5F5] dark:bg-[#081520] border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#E5EDF2] hover:border-[#087E8B]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A]" strokeWidth={1.65} aria-hidden="true" />
                      <span>{t.booking.notesLabel}</span>
                    </label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white focus:border-[#087E8B] outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#B89242]/10 dark:bg-[#D4B46A]/10 border border-[#B89242]/30 dark:border-[#D4B46A]/30 text-xs text-[#0B3954] dark:text-[#F4E8C6] leading-relaxed">
                    <Info className="w-4 h-4 text-[#B89242] dark:text-[#D4B46A] shrink-0 mt-0.5" />
                    <span>{t.booking.cmrbAvailabilityNote}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || availableSlots.length === 0}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#087E8B] hover:bg-[#06636E] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{submitting ? t.booking.submitting : t.booking.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

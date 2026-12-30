import { useState, useEffect } from 'react';
import {
  X,
  LogOut,
  Trash2,
  Check,
  EyeOff,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Pencil,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  collection,
  query,
  limit,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  addDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  db,
  signInWithGoogle,
  signOutUser,
  isVerifiedAdmin,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { Translations } from '../lib/i18n';
import { INITIAL_CURATED_TESTIMONIALS, formatDateBR } from '../lib/schedule';

interface AdminPanelProps {
  t: Translations;
  user: User | null;
  open: boolean;
  onClose: () => void;
  onOpenVisualEditor?: () => void;
}

interface AppointmentRow {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  service: string;
  date: string;
  timeSlot: string;
  insurance?: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  confirmationCode: string;
}

interface TestimonialRow {
  id: string;
  authorName: string;
  treatment: string;
  comment: string;
  rating: number;
  approved: boolean;
}

export function AdminPanel({
  t,
  user,
  open,
  onClose,
  onOpenVisualEditor,
}: AdminPanelProps) {
  const [tab, setTab] = useState<'appointments' | 'testimonials' | 'updates'>('appointments');
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [newVersion, setNewVersion] = useState(`2026.12.${new Date().getDate()}-v2`);
  const [newMessage, setNewMessage] = useState('');
  const [publishOk, setPublishOk] = useState('');

  const authorized = isVerifiedAdmin(user);

  const loadData = async () => {
    if (!authorized) return;
    setLoading(true);
    try {
      const [aptSnap, testSnap] = await Promise.all([
        getDocs(query(collection(db, 'appointments'), limit(50))),
        getDocs(query(collection(db, 'testimonials'), limit(50))),
      ]);

      setAppointments(
        aptSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            patientName: String(data.patientName || ''),
            patientPhone: String(data.patientPhone || ''),
            patientEmail: String(data.patientEmail || ''),
            service: String(data.service || 'consultation'),
            date: String(data.date || ''),
            timeSlot: String(data.timeSlot || ''),
            insurance: data.insurance ? String(data.insurance) : undefined,
            notes: data.notes ? String(data.notes) : undefined,
            status: (data.status as AppointmentRow['status']) || 'pending',
            confirmationCode: String(data.confirmationCode || ''),
          };
        })
      );

      setTestimonials(
        testSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorName: String(data.authorName || ''),
            treatment: String(data.treatment || ''),
            comment: String(data.comment || ''),
            rating: Number(data.rating || 5),
            approved: Boolean(data.approved),
          };
        })
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'appointments/testimonials');
      } catch {
        // Logged structured context
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authorized) {
      loadData();
    }
  }, [open, authorized]);

  if (!open) return null;

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch {
      setAuthError('Não foi possível concluir o login com o Google.');
    }
  };

  const updateAppointmentStatus = async (
    id: string,
    status: AppointmentRow['status']
  ) => {
    try {
      await updateDoc(doc(db, 'appointments', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `appointments/${id}`);
      } catch {
        // Logged
      }
    }
  };

  const deleteAppointment = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'appointments', id));
      setAppointments((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `appointments/${id}`);
      } catch {
        // Logged
      }
    }
  };

  const toggleTestimonialApproval = async (item: TestimonialRow) => {
    try {
      await updateDoc(doc(db, 'testimonials', item.id), {
        approved: !item.approved,
      });
      setTestimonials((prev) =>
        prev.map((r) => (r.id === item.id ? { ...r, approved: !r.approved } : r))
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `testimonials/${item.id}`);
      } catch {
        // Logged
      }
    }
  };

  const deleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setTestimonials((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
      } catch {
        // Logged
      }
    }
  };

  const seedInitialTestimonials = async () => {
    setLoading(true);
    try {
      for (const item of INITIAL_CURATED_TESTIMONIALS) {
        await addDoc(collection(db, 'testimonials'), {
          authorName: item.authorName,
          treatment: item.treatment,
          comment: item.comment,
          rating: item.rating,
          approved: true,
          createdAt: serverTimestamp(),
        });
      }
      await loadData();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'testimonials');
      } catch {
        // Logged
      }
    } finally {
      setLoading(false);
    }
  };

  const publishSiteUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishOk('');
    if (!newVersion.trim()) return;
    try {
      await setDoc(doc(db, 'site_meta', 'current'), {
        version: newVersion.trim().slice(0, 40),
        message: newMessage.trim().slice(0, 200) || 'Novos conteúdos publicados no site.',
        updatedAt: serverTimestamp(),
      });
      setPublishOk(t.admin.publishSuccess);
      setNewMessage('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'site_meta/current');
      } catch {
        // Logged
      }
    }
  };

  const filteredAppointments =
    statusFilter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  const statusLabel: Record<AppointmentRow['status'], string> = {
    pending: t.admin.statusPending,
    confirmed: t.admin.statusConfirmed,
    completed: t.admin.statusCompleted,
    cancelled: t.admin.statusCancelled,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-white dark:bg-[#0B1E2D] border-l border-[#0B3954]/10 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#087E8B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#D4B46A]" />
            <h2 className="text-base font-semibold">{t.admin.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={signOutUser}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.admin.signOutBtn}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar painel"
              className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!authorized ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-5">
            <ShieldCheck className="w-12 h-12 text-[#087E8B]" />
            <div className="max-w-sm space-y-2">
              <h3 className="text-xl font-display font-semibold text-[#0B3954] dark:text-white">
                {t.admin.title}
              </h3>
              <p className="text-sm text-[#1F2937]/75 dark:text-[#CBD9E4]">
                {user ? t.admin.notAuthorized : t.admin.loginSubtitle}
              </p>
            </div>
            {authError && (
              <p className="text-xs text-red-600 dark:text-red-300">{authError}</p>
            )}
            <button
              type="button"
              onClick={handleLogin}
              className="px-6 py-3 rounded-lg bg-[#0B3954] hover:bg-[#087E8B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.admin.signInBtn}
            </button>
          </div>
        ) : (
          <>
            {onOpenVisualEditor && (
              <div className="px-6 py-3 bg-[#F4F9FC] dark:bg-[#0F2333] border-b border-[#0B3954]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-xs text-[#0B3954] dark:text-[#E5EDF2]">
                  Edite textos, imagens, blocos e publique o site em tempo real.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenVisualEditor();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B3954] hover:bg-[#087E8B] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#D4B46A]" />
                  Abrir Editor Visual
                </button>
              </div>
            )}

            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-[#0B3954]/10 dark:border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-4 text-xs font-semibold">
                {(
                  [
                    ['appointments', `${t.admin.tabAppointments} (${appointments.length})`],
                    ['testimonials', `${t.admin.tabTestimonials} (${testimonials.length})`],
                    ['updates', t.admin.tabUpdates],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      tab === id
                        ? 'border-[#087E8B] text-[#087E8B] dark:text-[#BFD7EA]'
                        : 'border-transparent text-[#1F2937]/60 dark:text-[#CBD9E4]/70 hover:text-[#0B3954]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={loadData}
                aria-label="Atualizar dados"
                className="mb-2 p-1.5 rounded-lg hover:bg-[#0B3954]/5 dark:hover:bg-white/10 text-[#0B3954] dark:text-[#BFD7EA] cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {tab === 'appointments' && (
                <>
                  <div className="flex flex-wrap gap-1.5 pb-2">
                    {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                            statusFilter === st
                              ? 'bg-[#0B3954] text-white dark:bg-[#087E8B]'
                              : 'bg-[#F5F5F5] dark:bg-white/10 text-[#1F2937] dark:text-[#CBD9E4]'
                          }`}
                        >
                          {st === 'all' ? 'Todos' : statusLabel[st]}
                        </button>
                      )
                    )}
                  </div>

                  {filteredAppointments.length === 0 ? (
                    <p className="text-sm text-[#1F2937]/60 dark:text-[#CBD9E4] py-8 text-center">
                      {t.admin.emptyAppointments}
                    </p>
                  ) : (
                    filteredAppointments.map((apt) => {
                      const cleanPhone = apt.patientPhone.replace(/\D/g, '');
                      const waUrl = `https://api.whatsapp.com/send/?phone=${
                        cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`
                      }&text=${encodeURIComponent(
                        `Olá ${apt.patientName}, confirmando sua solicitação de consulta (${apt.confirmationCode}) com o Dr. José Roberto Maranhas Júnior em ${formatDateBR(apt.date)} às ${apt.timeSlot} no Centro Médico Rio Branco.`
                      )}`;
                      return (
                        <div
                          key={apt.id}
                          className="bg-[#F5F5F5] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold text-sm text-[#0B3954] dark:text-white">
                                {apt.patientName}{' '}
                                <span className="text-xs font-normal text-[#B89242] tabular-nums">
                                  · {apt.confirmationCode}
                                </span>
                              </p>
                              <p className="text-xs text-[#1F2937]/70 dark:text-[#CBD9E4] tabular-nums mt-0.5">
                                {formatDateBR(apt.date)} · {apt.timeSlot} · {apt.patientPhone}
                              </p>
                              <p className="text-xs text-[#1F2937]/60 dark:text-[#BFD7EA]">
                                {apt.patientEmail}
                                {apt.insurance ? ` · ${apt.insurance}` : ''}
                              </p>
                            </div>
                            <span className="text-xs font-semibold text-[#087E8B] dark:text-[#D4B46A]">
                              {statusLabel[apt.status]}
                            </span>
                          </div>

                          {apt.notes && (
                            <p className="text-xs text-[#1F2937]/80 dark:text-[#E5EDF2] bg-white dark:bg-[#081520] rounded-lg px-3 py-2 border border-[#0B3954]/5">
                              {apt.notes}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
                            <div className="flex flex-wrap gap-1.5">
                              {(['pending', 'confirmed', 'completed', 'cancelled'] as const).map(
                                (st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => updateAppointmentStatus(apt.id, st)}
                                    className={`px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer ${
                                      apt.status === st
                                        ? 'bg-[#087E8B] border-[#087E8B] text-white'
                                        : 'border-[#0B3954]/15 dark:border-white/15 text-[#0B3954] dark:text-[#CBD9E4]'
                                    }`}
                                  >
                                    {statusLabel[st]}
                                  </button>
                                )
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-[#25D366] text-white hover:bg-[#1EBE5B]"
                                title="WhatsApp"
                              >
                                <i className="bi bi-whatsapp text-sm leading-none" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => deleteAppointment(apt.id)}
                                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                                title={t.admin.remove}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </>
              )}

              {tab === 'testimonials' && (
                <>
                  {testimonials.length === 0 && (
                    <div className="text-center py-8 space-y-3">
                      <p className="text-sm text-[#1F2937]/65 dark:text-[#CBD9E4]">
                        {t.admin.emptyTestimonials}
                      </p>
                      <button
                        type="button"
                        onClick={seedInitialTestimonials}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#06636E] cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        {t.admin.seedTestimonialsBtn}
                      </button>
                    </div>
                  )}

                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#F5F5F5] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#0B3954] dark:text-white">
                            {item.authorName} · {item.rating}/5
                          </p>
                          <p className="text-xs text-[#1F2937]/60 dark:text-[#BFD7EA]">
                            {item.treatment}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-semibold ${
                            item.approved ? 'text-[#087E8B]' : 'text-[#B89242]'
                          }`}
                        >
                          {item.approved ? 'Publicado' : 'Pendente'}
                        </span>
                      </div>
                      <p className="text-xs text-[#1F2937]/85 dark:text-[#E5EDF2]">
                        {item.comment}
                      </p>
                      <div className="flex items-center gap-2 pt-2 border-t border-[#0B3954]/10 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => toggleTestimonialApproval(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#087E8B] text-white text-xs font-medium hover:bg-[#06636E] cursor-pointer"
                        >
                          {item.approved ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              {t.admin.hide}
                            </>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              {t.admin.approve}
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTestimonial(item.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 text-xs font-medium hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t.admin.remove}
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {tab === 'updates' && (
                <form onSubmit={publishSiteUpdate} className="space-y-4 max-w-md">
                  <h3 className="text-base font-semibold text-[#0B3954] dark:text-white">
                    {t.admin.publishUpdateTitle}
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                      {t.admin.publishVersionLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={40}
                      value={newVersion}
                      onChange={(e) => setNewVersion(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                      {t.admin.publishMessageLabel}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={200}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm resize-none"
                    />
                  </div>
                  {publishOk && (
                    <p className="text-xs font-medium text-[#087E8B] dark:text-[#BFD7EA]">
                      {publishOk}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#B89242] hover:bg-[#9F7C32] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.admin.publishBtn}
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

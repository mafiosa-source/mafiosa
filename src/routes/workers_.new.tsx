import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppLayout, PageHeader } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Upload, Loader2, X, Image as ImageIcon, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAppUser } from "@/lib/app-user";
import {
  listAgents,
  createCandidate,
  updateCandidate,
  getCandidate,
  serialCodeExists,
  uploadCandidatePhoto,
  uploadPassportScan,
  ageFromDob,
  COUNTRIES,
  COUNTRY_CODE_BY_NAME,
  POSITIONS,
  AVAILABILITY_STATUSES,
  MARITAL_STATUSES,
  RELIGIONS,
  COMMON_SKILLS,
  COMMON_LANGUAGES,
  type Agent,
  type CandidateInput,
} from "@/lib/cv-management";
import { cn } from "@/lib/utils";
import { scanPassport } from "@/lib/passport-ocr.functions";
import { scanCv, summarizeCvRemarks } from "@/lib/cv-ocr.functions";
import { passportExists } from "@/lib/recruitment";
import { NameConfirmDialog } from "@/components/NameConfirmDialog";
import { scannedCvSkills, skillsFromText, usesDomesticSkills } from "@/lib/cv-skills";

export const Route = createFileRoute("/workers_/new")({
  head: () => ({
    meta: [
      { title: "Add Candidate · Alhakeem Group ERP" },
      { name: "description", content: "Generate recruitment CVs from original candidate documents and profession-specific skills." },
      { property: "og:title", content: "Add Candidate · Alhakeem Group ERP" },
      { property: "og:description", content: "Generate recruitment CVs with skills and experience from candidate documents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AddCandidatePage,
});

const NONE = "__none";

function AddCandidatePage() {
  return <CandidateForm />;
}

export function CandidateForm({ editId }: { editId?: string }) {
  const navigate = useNavigate();
  const { user, isAdmin } = useAppUser();
  const [serialCode, setSerialCode] = useState("");
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [nationality, setNationality] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [position, setPosition] = useState("Housemaid");
  const [experienceYears, setExperienceYears] = useState("0");
  const [experienceCountry, setExperienceCountry] = useState("");
  const [experiencePosition, setExperiencePosition] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [childrenCount, setChildrenCount] = useState("0");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [religion, setReligion] = useState("");
  const [education, setEducation] = useState("");
  const [agentId, setAgentId] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [professionalSkillsText, setProfessionalSkillsText] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [passportNumber, setPassportNumber] = useState("");
  const [confirmName, setConfirmName] = useState(false);
  const [passportIssueDate, setPassportIssueDate] = useState("");
  const [passportExpiryDate, setPassportExpiryDate] = useState("");
  const [passportScanUrl, setPassportScanUrl] = useState("");
  const [placeOfBirth, setPlaceOfBirth] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [monthlySalary, setMonthlySalary] = useState("");
  const [remarks, setRemarks] = useState("");
  const [summarizingRemarks, setSummarizingRemarks] = useState(false);
  const [notes, setNotes] = useState("");
  const [scanning, setScanning] = useState(false);
  const [status, setStatus] = useState("Available");
  const [availabilityStatus, setAvailabilityStatus] = useState("Available");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingPassport, setUploadingPassport] = useState(false);
  const [scanningCv, setScanningCv] = useState(false);
  const [cvFileName, setCvFileName] = useState("");

  const scope = user?.role === "admin" || user?.fullAccess ? [] : (user?.agentScope ?? []);

  useEffect(() => {
    (async () => {
      try {
        const all = await listAgents();
        const visible = scope.length ? all.filter((a) => scope.includes(a.id)) : all;
        setAgents(visible);
        if (visible.length === 1 && !editId) setAgentId(visible[0]!.id);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not load agents");
      }
      if (!editId) {
        setLoading(false);
        return;
      }
      try {
        const c = await getCandidate(editId);
        if (!c) {
          toast.error("CV not found");
          return;
        }
        setSerialCode(c.candidateCode);
        setFullName(c.fullName);
        setNationality(c.nationality);
        setDateOfBirth(c.dateOfBirth ?? "");
        setPosition(c.position);
        setExperienceYears(String(c.experienceYears));
        setExperienceCountry(c.experienceCountry ?? "");
        setExperiencePosition(c.experiencePosition ?? "");
        setMaritalStatus(c.maritalStatus ?? "");
        setChildrenCount(String(c.childrenCount));
        setHeight(c.height ?? "");
        setWeight(c.weight ?? "");
        setReligion(c.religion ?? "");
        setEducation(c.education ?? "");
        setAgentId(c.agentId ?? "");
        setSelectedLanguages(c.languages);
        setSelectedSkills(c.skills);
        setProfessionalSkillsText(c.skills.join("\n"));
        setPhotoUrl(c.photoUrl);
        setGalleryUrls(c.galleryUrls);
        setPassportNumber(c.passportNumber ?? "");
        setPassportIssueDate(c.passportIssueDate ?? "");
        setPassportExpiryDate(c.passportExpiryDate ?? "");
        setPassportScanUrl(c.passportScanUrl ?? "");
        setPlaceOfBirth(c.placeOfBirth ?? "");
        setContactNumber(c.contactNumber ?? "");
        setAddress(c.address ?? "");
        setMonthlySalary(c.monthlySalary ?? "");
        setRemarks(c.remarks ?? "");
        setNotes(c.notes ?? "");
        setStatus(c.status);
        setAvailabilityStatus(c.availabilityStatus);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not load this CV");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope.join(","), editId]);

  const countryCode = nationality ? (COUNTRY_CODE_BY_NAME[nationality] ?? "") : "";

  function toggleLanguage(lang: string) {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang],
    );
  }

  function toggleSkill(skill: string) {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  }

  async function handlePhotoUpload(file: File) {
    setUploadingPhoto(true);
    try {
      const url = await uploadCandidatePhoto(file);
      setPhotoUrl(url);
      toast.success("Photo uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleGalleryUpload(files: FileList) {
    setUploadingGallery(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files).slice(0, 5)) {
        urls.push(await uploadCandidatePhoto(file));
      }
      setGalleryUrls((prev) => [...prev, ...urls].slice(0, 5));
      toast.success(`${urls.length} photo(s) uploaded`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingGallery(false);
    }
  }

  async function handlePassportUpload(file: File) {
    setUploadingPassport(true);
    try {
      const url = await uploadPassportScan(file);
      setPassportScanUrl(url);
      toast.success("Passport scan uploaded");
      if (file.type.startsWith("image/")) await readPassport(file);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingPassport(false);
    }
  }

  /** Reads an existing CV (image or PDF) and fills every field it can find. */
  async function readCv(file: File) {
    if (file.size > 15 * 1024 * 1024) return toast.error("CV file is too large (max 15 MB)");
    setScanningCv(true);
    setCvFileName(file.name);
    try {
      const fileBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
        reader.onerror = () => reject(new Error("Could not read the file"));
        reader.readAsDataURL(file);
      });
      const mimeType = file.type || (file.name.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg");
      const r = await scanCv({ data: { fileBase64, mimeType, fileName: file.name } });
      const filled: string[] = [];
      const pick = <T extends string>(options: readonly T[], value?: string) =>
        value ? options.find((o) => o.toLowerCase() === value.toLowerCase()) : undefined;

      if (r.fullName) { setFullName(r.fullName); filled.push("name"); }
      if (r.passportNumber) { setPassportNumber(r.passportNumber); filled.push("passport"); }
      if (r.passportIssueDate) setPassportIssueDate(r.passportIssueDate);
      if (r.passportExpiryDate) setPassportExpiryDate(r.passportExpiryDate);
      if (r.dateOfBirth) { setDateOfBirth(r.dateOfBirth); filled.push("date of birth"); }
      if (r.placeOfBirth) setPlaceOfBirth(r.placeOfBirth);
      if (r.nationality) {
        const match = COUNTRIES.find((c) => c.name.toLowerCase() === r.nationality!.toLowerCase());
        if (match) { setNationality(match.name); filled.push("nationality"); }
      }
      const extracted = scannedCvSkills(r, position);
      setPosition(extracted.position);
      setProfessionalSkillsText(extracted.skills.join("\n"));
      if (r.experienceYears !== undefined) { setExperienceYears(String(r.experienceYears)); filled.push("experience"); }
      if (r.experienceCountry) setExperienceCountry(r.experienceCountry);
      if (r.experiencePosition) setExperiencePosition(r.experiencePosition);
      const ms = pick(MARITAL_STATUSES, r.maritalStatus);
      if (ms) setMaritalStatus(ms);
      if (r.childrenCount !== undefined) setChildrenCount(String(r.childrenCount));
      if (r.heightCm) setHeight(r.heightCm);
      if (r.weightKg) setWeight(r.weightKg);
      const rel = pick(RELIGIONS, r.religion);
      if (rel) setReligion(rel);
      if (r.education) setEducation(r.education);
      if (r.languages?.length) {
        const langs = r.languages
          .map((l) => COMMON_LANGUAGES.find((c) => c.toLowerCase() === l.toLowerCase()) ?? l)
          .filter((l, i, a) => a.indexOf(l) === i);
        setSelectedLanguages(langs);
        filled.push("languages");
      }
      if (r.skills) {
        const skills = r.skills
          .map((s) => COMMON_SKILLS.find((c) => c.toLowerCase() === s.toLowerCase()) ?? s)
          .filter((s, i, a) => a.indexOf(s) === i);
        setSelectedSkills(skills);
        filled.push("skills");
      }
      if (r.contactNumber) setContactNumber(r.contactNumber);
      if (r.address) setAddress(r.address);
      if (r.monthlySalary) setMonthlySalary(r.monthlySalary);
      if (r.notes) setNotes(r.notes);
      if (r.remarks) { setRemarks(r.remarks); filled.push("remarks"); }

      toast[filled.length ? "success" : "info"](
        filled.length
          ? `Filled from CV: ${filled.join(", ")}. Please check everything before saving.`
          : "Nothing could be read from this CV — please type the details.",
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read the CV");
    } finally {
      setScanningCv(false);
    }
  }

  async function generateRemarks() {
    setSummarizingRemarks(true);
    try {
      const summary = await summarizeCvRemarks({ data: {
        fullName, position,
        skills: usesDomesticSkills(position) ? selectedSkills : skillsFromText(professionalSkillsText),
        experienceYears: Number(experienceYears) || 0,
        experienceCountry, languages: selectedLanguages, education,
      } });
      setRemarks(summary);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not summarize remarks.");
    } finally { setSummarizingRemarks(false); }
  }

  /** Reads the passport photo page and fills name, passport number, date & place of birth. */
  async function readPassport(file: File) {
    setScanning(true);
    try {
      const imageBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
        reader.onerror = () => reject(new Error("Could not read the image"));
        reader.readAsDataURL(file);
      });
      const result = await scanPassport({
        data: { imageBase64, mimeType: file.type || "image/jpeg" },
      });
      const filled: string[] = [];
      if (result.fullName) { setFullName(result.fullName); filled.push("name"); }
      if (result.passportNumber) { setPassportNumber(result.passportNumber); filled.push("passport number"); }
      if (result.dateOfBirth) { setDateOfBirth(result.dateOfBirth); filled.push("date of birth"); }
      if (result.placeOfBirth) { setPlaceOfBirth(result.placeOfBirth); filled.push("place of birth"); }
      if (result.issueDate) setPassportIssueDate(result.issueDate);
      if (result.expiryDate) setPassportExpiryDate(result.expiryDate);
      if (result.nationality) {
        const match = COUNTRIES.find(
          (c) => c.name.toLowerCase() === result.nationality!.toLowerCase(),
        );
        if (match) setNationality(match.name);
      }
      toast[filled.length ? "success" : "info"](
        filled.length ? `Read from passport: ${filled.join(", ")}` : "Nothing could be read — please type the details.",
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read the passport");
    } finally {
      setScanning(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim()) return toast.error("Full name is required");
    if (!photoUrl) return toast.error("A main photo is required");
    if (!nationality) return toast.error("Nationality is required");
    if (!agentId) return toast.error("Please select an agent");
    if (scope.length && !scope.includes(agentId))
      return toast.error("You may only add candidates under your assigned agent");
    if (!countryCode) return toast.error("Could not determine country code");
    if (passportNumber.trim()) {
      try {
        if (await passportExists(passportNumber, editId)) {
          return toast.error("This passport number already exists", {
            description: "A CV with the same passport is already in the system. Duplicates are not allowed.",
          });
        }
      } catch {
        /* the database also blocks duplicates */
      }
    }
    if (editId && isAdmin) {
      const code = serialCode.trim().toUpperCase();
      if (!/^[A-Z]{2}-\d{3,}$/.test(code))
        return toast.error("Serial code must look like KE-001");
      if (!code.startsWith(`${countryCode}-`))
        return toast.error(`Serial code must start with ${countryCode}- to match the nationality`);
      try {
        if (await serialCodeExists(code, editId))
          return toast.error("That serial code is already used by another CV");
      } catch {
        /* the database also blocks duplicates */
      }
    }
    setConfirmName(true);
  }

  async function saveCandidate() {
    setConfirmName(false);
    setSaving(true);
    try {
      const input: CandidateInput = {
        fullName: fullName.trim(),
        photoUrl,
        galleryUrls,
        nationality,
        countryCode,
        age: ageFromDob(dateOfBirth),
        dateOfBirth: dateOfBirth || undefined,
        position,
        experienceYears: Number(experienceYears) || 0,
        experienceCountry: experienceCountry || undefined,
        experiencePosition: experiencePosition || undefined,
        languages: selectedLanguages,
        availabilityStatus: availabilityStatus as CandidateInput["availabilityStatus"],
        maritalStatus: maritalStatus || undefined,
        childrenCount: Number(childrenCount) || 0,
        height: height || undefined,
        weight: weight || undefined,
        religion: religion || undefined,
        education: education || undefined,
        skills: usesDomesticSkills(position) ? selectedSkills : skillsFromText(professionalSkillsText),
        agentId,
        passportNumber: passportNumber || undefined,
        passportIssueDate: passportIssueDate || undefined,
        passportExpiryDate: passportExpiryDate || undefined,
        passportScanUrl: passportScanUrl || undefined,
        placeOfBirth: placeOfBirth || undefined,
        contactNumber: contactNumber || undefined,
        address: address || undefined,
        monthlySalary: monthlySalary || undefined,
        remarks: remarks || undefined,
        notes: notes || undefined,
        status: status as CandidateInput["status"],
      };
      if (editId) {
        await updateCandidate(editId, {
          ...input,
          ...(isAdmin && serialCode.trim() ? { candidateCode: serialCode } : {}),
        });
        toast.success("CV updated");
      } else {
        const created = await createCandidate(input);
        toast.success(`Candidate created · ${created.candidateCode}`);
      }
      navigate({ to: "/workers" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : editId ? "Could not save changes" : "Could not create candidate");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <PageHeader
        title={editId ? "Edit CV" : "Add Candidate"}
        description={
          editId
            ? "Change any detail of this CV. The serial code stays unique across the system."
            : "Create a new domestic worker CV. The candidate code is auto-generated on save."
        }
        action={
          <Button size="sm" variant="outline" onClick={() => navigate({ to: "/workers" })}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {editId && (
          <Card>
            <CardHeader><CardTitle className="text-base">Serial Code</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {isAdmin ? (
                <>
                  <Field label={`Serial code (format ${countryCode || "KE"}-001)`}>
                    <Input
                      value={serialCode}
                      onChange={(e) => setSerialCode(e.target.value.toUpperCase())}
                      className="max-w-[200px] font-mono"
                    />
                  </Field>
                  <p className="text-xs text-muted-foreground">
                    Must be unique. Two CVs can never share a serial code.
                  </p>
                </>
              ) : (
                <div className="font-mono text-sm">{serialCode || "—"}</div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Upload existing CV (auto-fill everything) */}
        <Card className="border-primary/40">
          <CardHeader>
            <CardTitle className="text-base">Upload Existing CV · Auto-fill</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Have a CV from the agent already? Upload the scan (image or PDF) and every detail it contains — name,
              passport, personal details, experience, languages, skills, contact, salary and remarks — is filled in
              below. Review and correct anything before saving.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <label
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-md border bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/90",
                  scanningCv && "pointer-events-none opacity-60",
                )}
              >
                {scanningCv ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {scanningCv ? "Reading CV..." : "Upload CV & fill form"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  className="hidden"
                  disabled={scanningCv}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void readCv(f);
                    e.target.value = "";
                  }}
                />
              </label>
              {cvFileName ? <span className="text-sm text-muted-foreground">{cvFileName}</span> : null}
            </div>
          </CardContent>
        </Card>

        {/* Step 1 — Passport scan (auto-fill) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Step 1 · Passport Scan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Upload the passport photo page first. The name, passport number, date of birth and place of birth are read
              automatically and filled in below — you can correct anything before saving.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="Passport Number">
                <Input value={passportNumber} onChange={(e) => setPassportNumber(e.target.value)} placeholder="Auto-fill from scan" />
              </Field>
              <Field label="Issue Date">
                <Input type="date" value={passportIssueDate} onChange={(e) => setPassportIssueDate(e.target.value)} />
              </Field>
              <Field label="Expiry Date">
                <Input type="date" value={passportExpiryDate} onChange={(e) => setPassportExpiryDate(e.target.value)} />
              </Field>
              <Field label="Full Name (from passport)">
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Read from scan" />
              </Field>
              <Field label="Date of Birth">
                <Input type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
              </Field>
              <Field label="Place of Birth">
                <Input value={placeOfBirth} onChange={(e) => setPlaceOfBirth(e.target.value)} placeholder="Read from scan" />
              </Field>
            </div>
            {scanning ? (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Reading the passport...
              </p>
            ) : null}
            <div className="space-y-2">
              <Label>Passport Scan (PDF/Image)</Label>
              <div className="flex items-center gap-3">
                {passportScanUrl ? (
                  <a href={passportScanUrl} target="_blank" rel="noreferrer" className="text-sm text-primary underline">
                    View uploaded scan
                  </a>
                ) : (
                  <span className="text-sm text-muted-foreground">No scan uploaded</span>
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border bg-background px-3 py-1.5 text-sm hover:bg-accent">
                  {uploadingPassport ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  Upload scan
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handlePassportUpload(e.target.files[0])}
                  />
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 2 — Personal Section */}
        <Card>
          <CardHeader><CardTitle className="text-base">Step 2 · Personal Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {/* Main photo */}
            <div className="space-y-2">
              <Label>Main Photo (required)</Label>
              <div className="flex items-start gap-4">
                <div className="h-32 w-24 shrink-0 overflow-hidden rounded-lg border bg-muted flex items-center justify-center">
                  {photoUrl ? (
                    <img src={photoUrl} alt="Main" className="h-full w-full object-cover" />
                  ) : (
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
                <div className="space-y-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border bg-background px-3 py-1.5 text-sm hover:bg-accent">
                    {uploadingPhoto ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                    Upload photo
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0])}
                    />
                  </label>
                  {photoUrl && (
                    <Button type="button" size="sm" variant="ghost" onClick={() => setPhotoUrl("")}>
                      <X className="h-3 w-3" /> Remove
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Additional photos */}
            <div className="space-y-2">
              <Label>Additional Photos (up to 5)</Label>
              <div className="flex flex-wrap gap-2">
                {galleryUrls.map((url, i) => (
                  <div key={i} className="relative h-20 w-16 overflow-hidden rounded border">
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setGalleryUrls((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute right-0 top-0 rounded-bl bg-black/60 p-0.5 text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {galleryUrls.length < 5 && (
                  <label className="flex h-20 w-16 cursor-pointer items-center justify-center rounded border border-dashed hover:bg-accent">
                    {uploadingGallery ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4 text-muted-foreground" />}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={(e) => e.target.files && handleGalleryUpload(e.target.files)}
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name *">
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </Field>
              <Field label="Nationality *">
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((c) => <SelectItem key={c.code} value={c.name}>{c.flag} {c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Date of Birth">
                <Input type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
              </Field>
              <Field label="Position">
                <Select
                  value={(POSITIONS as readonly string[]).includes(position) ? position : "__custom"}
                  onValueChange={(v) => setPosition(v === "__custom" ? "" : v)}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {POSITIONS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    <SelectItem value="__custom">Custom…</SelectItem>
                  </SelectContent>
                </Select>
                {!(POSITIONS as readonly string[]).includes(position) ? (
                  <Input className="mt-2" value={position} onChange={(e) => setPosition(e.target.value)} placeholder="Type the position applied for" />
                ) : null}
              </Field>
              <Field label="Experience (years)">
                <Input type="number" step="0.1" min="0" value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} />
              </Field>
              <Field label="Previous Job Position">
                <Input value={experiencePosition} onChange={(e) => setExperiencePosition(e.target.value)} placeholder="e.g. Housemaid, Nanny" />
              </Field>
              <Field label="Experience Country">
                <Input value={experienceCountry} onChange={(e) => setExperienceCountry(e.target.value)} placeholder="e.g. Saudi Arabia" />
              </Field>
              <Field label="Marital Status">
                <Select value={maritalStatus || NONE} onValueChange={(v) => setMaritalStatus(v === NONE ? "" : v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NONE}>—</SelectItem>
                    {MARITAL_STATUSES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Children">
                <Input type="number" min="0" value={childrenCount} onChange={(e) => setChildrenCount(e.target.value)} />
              </Field>
              <Field label="Height">
                <Input value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 165 cm" />
              </Field>
              <Field label="Weight">
                <Input value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 60 kg" />
              </Field>
              <Field label="Religion">
                <Select value={religion || NONE} onValueChange={(v) => setReligion(v === NONE ? "" : v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NONE}>—</SelectItem>
                    {RELIGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Education">
                <Input value={education} onChange={(e) => setEducation(e.target.value)} placeholder="e.g. High School" />
              </Field>
              <Field label="Place of Birth">
                <Input value={placeOfBirth} onChange={(e) => setPlaceOfBirth(e.target.value)} placeholder="e.g. Nairobi" />
              </Field>
              <Field label="Monthly Salary">
                <Input value={monthlySalary} onChange={(e) => setMonthlySalary(e.target.value)} placeholder="e.g. QAR 1,200" />
              </Field>
              <Field label="Contact Number">
                <Input value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="e.g. +254 7XX XXX XXX" />
              </Field>
              <Field label="Address">
                <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Home address" />
              </Field>
            </div>

            {/* Languages */}
            <div className="space-y-2">
              <Label>Languages</Label>
              <div className="flex flex-wrap gap-2">
                {COMMON_LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition-colors",
                      selectedLanguages.includes(lang)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "hover:bg-accent",
                    )}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              {usesDomesticSkills(position) ? <>
              <Label>Skills</Label>
              <div className="flex flex-wrap gap-2">
                {COMMON_SKILLS.map((skill) => (
                  <Button
                    key={skill}
                    type="button"
                    variant={selectedSkills.includes(skill) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleSkill(skill)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition-colors",
                      selectedSkills.includes(skill)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "hover:bg-accent",
                    )}
                  >
                    {skill}
                  </Button>
                ))}
              </div>
              </> : <>
                <Label htmlFor="professional-skills">Skills &amp; Experience</Label>
                <Textarea id="professional-skills" value={professionalSkillsText} onChange={(e) => setProfessionalSkillsText(e.target.value)} rows={7} />
              </>}
            </div>
          </CardContent>
        </Card>

        {/* Step 3 — Assignment Section */}
        <Card>
          <CardHeader><CardTitle className="text-base">Step 3 · Assignment</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Agent *">
                <Select value={agentId} onValueChange={setAgentId}>
                  <SelectTrigger><SelectValue placeholder="Select agent..." /></SelectTrigger>
                  <SelectContent>
                    {agents.map((a) => (
                      <SelectItem key={a.id} value={a.id}>{a.agentCode} · {a.name} ({a.country})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Status">
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                    <SelectItem value="Deployed">Deployed</SelectItem>
                    <SelectItem value="Cancelled"><span className="text-destructive">Cancelled</span></SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
              Uploaded by: <span className="font-medium text-foreground">{user?.name ?? "—"}</span>
              <span className="ml-2 text-xs">(set automatically, cannot be changed)</span>
            </div>
          </CardContent>
        </Card>

        {/* Remarks and notes */}
        <Card>
          <CardHeader><CardTitle className="text-base">Remarks &amp; Notes</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Field label="CV Remarks">
              <Button type="button" variant="outline" size="sm" disabled={summarizingRemarks || scanningCv} onClick={generateRemarks}>
                {summarizingRemarks ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Summarize remarks
              </Button>
              <Textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={4} placeholder="Summary shown in the printed CV remarks section..." />
            </Field>
            <Field label="Internal Notes">
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Any additional notes..." />
            </Field>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-2 pb-8">
          <Button type="button" variant="outline" onClick={() => navigate({ to: "/workers" })}>Cancel</Button>
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Save Candidate
          </Button>
        </div>
      </form>
      <NameConfirmDialog
        open={confirmName}
        name={fullName.trim()}
        entity="housemaid"
        documentLabel="passport"
        onConfirm={saveCandidate}
        onCancel={() => setConfirmName(false)}
      />
    </AppLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}

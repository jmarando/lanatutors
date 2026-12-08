import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Star, SlidersHorizontal, Calendar as CalendarIcon, Clock, MapPin, Award, Sparkles, ArrowRight, CheckCircle, Loader2, Eye } from "lucide-react";
import { SEO } from "@/components/SEO";
import { TutorAvatar, TutorBioDisplay } from "@/components/TutorDisplayInfo";
import { formatName, cleanDisplayText } from "@/utils/textFormatting";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { analytics } from "@/utils/analytics";
import { CURRICULUM_DATA, getCurriculums, getAllSubjects, getLevelsForCurriculum, getSubjectsForCurriculumLevel } from "@/utils/curriculumData";
import { NAIROBI_LOCATIONS } from "@/utils/locationData";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import calvinProfilePhoto from "@/assets/calvin-profile.png";
import { toPublicTutors, type PublicTutor } from "@/lib/publicTutors";
import { prerenderData } from "@/lib/prerenderData";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GeneralLearningPlanRequest } from "@/components/GeneralLearningPlanRequest";
const TutorSearch = () => {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedCurriculum, setSelectedCurriculum] = useState("all");
  const [selectedTeachingLevel, setSelectedTeachingLevel] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  // In the prerendered page (and its first render in the browser) the cards come from the build; the fetch below
  // then refreshes them.
  const [tutors, setTutors] = useState<PublicTutor[]>(() => prerenderData("tutors") ?? []);
  const [loading, setLoading] = useState(() => !prerenderData("tutors"));
  const [showLearningPlanDialog, setShowLearningPlanDialog] = useState(false);
  // Safety: ensure any legacy references to `sortBy` won't crash the page
  const [sortBy, setSortBy] = useState<string>("relevance");

  // Restore filter state from URL parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'request-plan') {
      setShowLearningPlanDialog(true);
      // Clean up URL
      navigate('/tutors', {
        replace: true
      });
    }

    // Restore filters from URL
    const curriculum = params.get('curriculum');
    const level = params.get('level');
    const subject = params.get('subject');
    const location = params.get('location');
    if (curriculum) setSelectedCurriculum(curriculum);
    if (level) setSelectedTeachingLevel(level);
    if (subject) setSelectedSubject(subject);
    if (location) setSelectedLocation(location);
  }, []);
  useEffect(() => {
    fetchTutors();
  }, []);
  const fetchTutors = async () => {
    try {
      // Use the secure RPC function that includes tutor names and avatars from profiles table
      const { data: tutorProfiles, error: tutorError } = await supabase.rpc("get_public_tutor_profiles");
      if (tutorError) throw tutorError;

      // Pricing tiers for all tutors, for their rate ranges
      const tutorProfileIds = (tutorProfiles || []).map((tp) => tp.id);
      const {
        data: pricingTiers
      } = await supabase.from("tutor_pricing_tiers").select("*").in("tutor_id", tutorProfileIds);
      setTutors(toPublicTutors(tutorProfiles || [], pricingTiers || []));
    } catch (err) {
      console.error("Error fetching tutors:", err);
      toast.error("Failed to load tutors");
    } finally {
      setLoading(false);
    }
  };
  const curriculums = ["all", ...getCurriculums()];

  // Dynamic level options based on selected curriculum
  const levelOptions = selectedCurriculum !== "all" ? getLevelsForCurriculum(selectedCurriculum) : [];
  const visibleLevelOptions = selectedCurriculum === "all" ? [{
    value: "Early Years",
    label: "Early Years"
  }, {
    value: "Primary",
    label: "Primary"
  }, {
    value: "Middle School/Junior Secondary",
    label: "Middle School/Junior Secondary"
  }, {
    value: "Secondary/A-Level",
    label: "Secondary/A-Level"
  }] : levelOptions;

  // Subjects derived from curriculum + level (fallback to all subjects so it's not restrictive)
  const subjectOptions: string[] = (() => {
    if (selectedCurriculum !== "all" && selectedTeachingLevel !== "all") {
      return getSubjectsForCurriculumLevel(selectedCurriculum, selectedTeachingLevel) || [];
    }
    if (selectedCurriculum !== "all") {
      const levels = CURRICULUM_DATA[selectedCurriculum] || [];
      const set = new Set<string>();
      levels.forEach(l => l.subjects.forEach(s => set.add(s)));
      return Array.from(set).sort();
    }
    return getAllSubjects();
  })();
  const subjectChoices = ["all", ...subjectOptions];

  // Map detailed level names to broad categories used in tutor profiles to avoid over-filtering
  const mapLevelToBroad = (curriculum: string, level: string) => {
    const l = level.toLowerCase();
    if (/form\s*[1-4]|igcse|a-?levels?|high\s*school|diploma|dp/.test(l)) return "Secondary/A-Level";
    if (/junior|key\s*stage\s*3|middle\s*school|myp/.test(l)) return "Middle School/Junior Secondary";
    if (/early\s*years|pre-?primary|pp1|pp2/.test(l)) return "Early Years";
    if (/lower\s*primary|upper\s*primary|elementary|key\s*stage\s*[12]|pyp|grade\s*[1-6]/.test(l)) return "Primary";
    return level; // fallback to exact
  };
  const filteredTutors = tutors.filter(tutor => {
    const matchesSubject = selectedSubject === "all" || tutor.subjects.some((s: string) => s.toLowerCase().includes(selectedSubject.toLowerCase()) || selectedSubject.toLowerCase().includes(s.toLowerCase()));
    const matchesCurriculum = selectedCurriculum === "all" || tutor.curriculum?.includes(selectedCurriculum) || tutor.teachingLevels?.some((lvl: string) => lvl.toLowerCase().includes(selectedCurriculum.toLowerCase()));
    const selectedBroad = mapLevelToBroad(selectedCurriculum, selectedTeachingLevel).toLowerCase();
    const matchesTeachingLevel = selectedTeachingLevel === "all" || (tutor.teachingLevels?.some((lvl: string) => {
      const l = lvl.toLowerCase();
      return l === selectedTeachingLevel.toLowerCase() || l.includes(selectedTeachingLevel.toLowerCase()) || selectedCurriculum !== "all" && l.includes(`${selectedCurriculum.toLowerCase()} - ${selectedTeachingLevel.toLowerCase()}`) || mapLevelToBroad(selectedCurriculum, lvl).toLowerCase() === selectedBroad;
    }) ?? false);
    const matchesLocation = selectedLocation === "all" || selectedLocation === "online" && tutor.teachingMode?.includes("Online") || selectedLocation === "in-person" && tutor.teachingMode?.includes("In-Person") || (tutor.teachingLocation || "").toLowerCase().includes(selectedLocation.toLowerCase());
    return matchesSubject && matchesCurriculum && matchesTeachingLevel && matchesLocation;
  });
  const tutorsFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "How much do tutors in Kenya cost?", acceptedAnswer: { "@type": "Answer", text: "It depends on the curriculum (CBC, KCSE, IGCSE, IB), the level and the tutor. Book a free assessment call and a learning coordinator will recommend tutors and walk you through pricing. Diaspora families can pay in USD, GBP, EUR or KES." } },
      { "@type": "Question", name: "How do I find a private tutor in Kenya?", acceptedAnswer: { "@type": "Answer", text: "Browse verified tutors on this page, filter by curriculum, subject, level and location, then view a tutor's profile and book a free call with a learning coordinator to arrange lessons. We match most families with the right tutor within 48 hours." } },
      { "@type": "Question", name: "Do you offer online tutoring across Kenya and for the diaspora?", acceptedAnswer: { "@type": "Answer", text: "Yes. All our tutors offer online lessons over Google Meet, so students in Nairobi, Mombasa, Kisumu — or Kenyan families abroad in the UK, US, UAE and Australia — can learn from a verified Kenyan teacher." } },
      { "@type": "Question", name: "Are Lana tutors verified?", acceptedAnswer: { "@type": "Answer", text: "Every tutor goes through ID verification, qualification checks and a subject-knowledge assessment before being listed. Most are practising teachers in top Kenyan schools." } },
      { "@type": "Question", name: "Which curricula do your tutors cover?", acceptedAnswer: { "@type": "Answer", text: "We support CBC, KCSE (8-4-4), IGCSE (Cambridge), A-Levels, IB and American curricula across primary, secondary and exam-prep levels." } },
    ],
  };

  return <div className="min-h-screen bg-[image:var(--gradient-page)]">
      <SEO
        title="Tuition in Kenya: Browse Verified Tutors"
        description="Filter verified tutors for CBC, KCSE, IGCSE, A-Level and IB by subject, curriculum and location, then talk to a learning coordinator. Online or in Nairobi."
        keywords="tutors in kenya, online tutor in kenya, private tutors in kenya, tutoring in kenya, kcse tutor, cbc tutor, igcse tutor, ib tutor, find a tutor kenya"
        canonical="https://lanatutors.africa/tutors"
        structuredData={tutorsFaqSchema}
      />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">Online Tutors in Kenya — Verified &amp; Vetted</h1>
            <p className="text-lg text-muted-foreground mb-4 max-w-3xl mx-auto">
              Find a private tutor in Kenya for KCSE, CBC, IGCSE, A-Level or IB. Every tutor on Lana is a verified teacher from a top Kenyan school — book one-on-one online tutoring from anywhere in Kenya, or from the diaspora.
            </p>
            <p className="text-sm text-muted-foreground mb-6 max-w-3xl mx-auto">
              Found a tutor you like? Book a free call with a learning coordinator to talk through fit, schedule and pricing. Most students are matched within 48 hours.
            </p>
            
            {/* How It Works Section */}
            <div className="max-w-4xl mx-auto mb-8">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">How It Works</h2>
                  <div className="grid md:grid-cols-4 gap-4 text-left">
                    <div className="flex flex-col items-start">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <SlidersHorizontal className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">1. Filter</h3>
                      <p className="text-sm text-muted-foreground">Use filters to find tutors by subject, curriculum, level, and location for physical classes.</p>
                    </div>
                    <div className="flex flex-col items-start">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <Eye className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">2. View Profile</h3>
                      <p className="text-sm text-muted-foreground">Browse tutor profiles to see qualifications, experience, and availability</p>
                    </div>
                    <div className="flex flex-col items-start">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">3. Talk to a Coordinator</h3>
                      <p className="text-sm text-muted-foreground">Book a free call. A learning coordinator confirms the right tutor and walks you through pricing</p>
                    </div>
                    <div className="flex flex-col items-start">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">4. Start Learning</h3>
                      <p className="text-sm text-muted-foreground">Confirm payment and begin your tutoring sessions online or in-person</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-8 max-w-5xl mx-auto flex-wrap">
          <Select value={selectedCurriculum} onValueChange={value => {
          setSelectedCurriculum(value);
          // Reset level and subject when curriculum changes
          setSelectedTeachingLevel("all");
          setSelectedSubject("all");
        }}>
            <SelectTrigger aria-label="Curriculum" className="w-48 h-12 bg-background z-50">
              <SelectValue placeholder="All Curricula" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              {curriculums.map(curriculum => <SelectItem key={curriculum} value={curriculum}>
                  {curriculum === "all" ? "All Curricula" : curriculum}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={selectedTeachingLevel} onValueChange={val => {
          setSelectedTeachingLevel(val);
          setSelectedSubject("all");
        }}>
            <SelectTrigger aria-label="Level" className="w-48 h-12 bg-background z-50">
              <SelectValue placeholder="All Levels" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="all">All Levels</SelectItem>
              {visibleLevelOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger aria-label="Subject" className="w-48 h-12 bg-background z-50">
              <SelectValue placeholder="All Subjects" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 max-h-[300px]">
              {subjectChoices.map(subject => <SelectItem key={subject} value={subject}>
                  {subject === "all" ? "All Subjects" : subject}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger aria-label="Location" className="w-48 h-12 bg-background z-50">
              <SelectValue placeholder="All Locations" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50 max-h-[300px]">
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="online">Online Only</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              {NAIROBI_LOCATIONS.map(location => <SelectItem key={location} value={location}>
                  {location}
                </SelectItem>)}
            </SelectContent>
          </Select>


        </div>

        {/* Results Count */}
        <div className="max-w-7xl mx-auto mb-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            {!loading && <p className="text-sm text-muted-foreground">
              Showing {filteredTutors.length} of {tutors.length} tutors
            </p>}
            {(selectedSubject !== "all" || selectedCurriculum !== "all" || selectedTeachingLevel !== "all" || selectedLocation !== "all") && <Button variant="ghost" size="sm" onClick={() => {
            setSelectedSubject("all");
            setSelectedCurriculum("all");
            setSelectedTeachingLevel("all");
            setSelectedLocation("all");
          }}>
                Clear Filters
              </Button>}
          </div>
        </div>
        {loading ? <div className="text-center py-16">
            <p className="text-muted-foreground">Loading tutors...</p>
          </div> : filteredTutors.length === 0 ? <div className="text-center py-16">
            <p className="text-xl font-semibold mb-2">No tutors found</p>
            <p className="text-muted-foreground mb-6">Try adjusting your filters or search criteria</p>
            <Button variant="outline" onClick={() => {
          setSelectedSubject("all");
          setSelectedCurriculum("all");
          setSelectedTeachingLevel("all");
          setSelectedLocation("all");
        }}>
              Reset Filters
            </Button>
          </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredTutors.map(tutor => <Card key={tutor.id} className="overflow-hidden border-border/50 bg-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <TutorAvatar
                      name={tutor.name}
                      avatarUrl={tutor.photoUrl}
                      tutorId={tutor.id}
                      size="lg"
                      className="border-2 border-black ring-2 ring-black/10"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{formatName(tutor.name)}</h3>
                      {tutor.school && <p className="text-sm text-muted-foreground">{tutor.school}</p>}
                      <p className="mt-2 text-xs text-muted-foreground">
                        <span className="font-semibold">Subjects:</span> {tutor.subjects.slice(0, 3).join(", ")}
                        {tutor.subjects.length > 3 ? "…" : ""}
                      </p>
                      {tutor.curriculum && tutor.curriculum.length > 0 && <p className="mt-1 text-xs text-muted-foreground">
                          <span className="font-semibold">Curricula:</span> {tutor.curriculum.join(", ")}
                        </p>}
                    </div>
                  </div>
                  <Button onClick={() => {
              const params = new URLSearchParams();
              if (selectedCurriculum !== "all") params.set("curriculum", selectedCurriculum);
              if (selectedTeachingLevel !== "all") params.set("level", selectedTeachingLevel);
              if (selectedSubject !== "all") params.set("subject", selectedSubject);
              if (selectedLocation !== "all") params.set("location", selectedLocation);
              const qs = params.toString();
              // Use slug if available, otherwise fall back to ID
              const profilePath = tutor.profileSlug || tutor.id;
              navigate(`/tutors/${profilePath}${qs ? `?${qs}` : ""}`);
            }} className="w-full">
                    View Profile
                  </Button>
                </CardContent>
              </Card>)}
          </div>}
      </div>

      {/* Learning Plan Request Dialog */}
      <Dialog open={showLearningPlanDialog} onOpenChange={setShowLearningPlanDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Request a Custom Learning Plan</DialogTitle>
          </DialogHeader>
          <GeneralLearningPlanRequest onClose={() => setShowLearningPlanDialog(false)} onSubmitSuccess={() => setShowLearningPlanDialog(false)} />
        </DialogContent>
      </Dialog>
    </div>;
};
export default TutorSearch;
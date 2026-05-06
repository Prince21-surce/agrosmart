import { useState, useRef, useEffect, useCallback } from "react";

// ── TRANSLATIONS ──────────────────────────────────────────────────
const LANGS = {
  en:"English", tw:"Twi", ga:"Ga", ee:"Ewe", dag:"Dagbani"
};

const T = {
  home:     {en:"Home",     tw:"Fie",    ga:"Fie",    ee:"Fe",    dag:"Yili"},
  scan:     {en:"Scan",     tw:"Hwε",    ga:"Le",     ee:"Kpo",   dag:"Nye"},
  weather:  {en:"Weather",  tw:"Oje",    ga:"San",    ee:"Dzudzor",dag:"Sagim"},
  market:   {en:"Market",   tw:"Dwam",   ga:"Lobi",   ee:"Dodo",  dag:"Zaga"},
  soil:     {en:"Soil",     tw:"Asase",  ga:"Sagisibu",ee:"Anyigba",dag:"Sagisibu"},
  livestock:{en:"Livestock",tw:"Mmoa",   ga:"Mmoa",   ee:"Nuvito",dag:"Mmoa"},
  board:    {en:"Board",    tw:"Bood",   ga:"Bood",   ee:"Bood",  dag:"Bood"},
  chat:     {en:"AgroBot",  tw:"AgroBot",ga:"AgroBot",ee:"AgroBot",dag:"AgroBot"},
  scanCrop: {en:"Scan Crop",tw:"Hwe Nnua",ga:"Le Blenyoo",ee:"Kpo Agble",dag:"Nye Tibsi"},
  mktPrices:{en:"Prices",   tw:"Dwam Bo",ga:"Lobi",   ee:"Dodo",  dag:"Zaga"},
  weatherT: {en:"Weather",  tw:"Oje",    ga:"San",    ee:"Dzudzor",dag:"Sagim"},
  soilT:    {en:"Soil Check",tw:"Asase Hwe",ga:"Sagisibu Hwe",ee:"Anyigba Kpo",dag:"Sagisibu Nye"},
  liveT:    {en:"Livestock",tw:"Mmoa Hwe",ga:"Mmoa Lε",ee:"Nuvito Kpo",dag:"Mmoa Nye"},
  boardT:   {en:"Buy & Sell",tw:"Ton Na Ton",ga:"Ton Na Ton",ee:"Tro Na Tro",dag:"Ton Na Ton"},
  askBot:   {en:"Ask AgroBot anything",tw:"Bisa AgroBot biribiara",ga:"Bisa AgroBot",ee:"Sro AgroBot",dag:"Bisa AgroBot"},
  takePhoto:{en:"Tap to photograph your crop",tw:"Kyi na sua foto",ga:"Kyi na sua foto",ee:"Yi na deo foto",dag:"Kyi na sua foto"},
  analyze:  {en:"Analyze Now",tw:"Hwe Seisei",ga:"Le Seisei",ee:"Kpo Enumake",dag:"Nye Seisei"},
  scanning: {en:"AI analyzing...",tw:"AI rehwe...",ga:"AI rele...",ee:"AI le kpom...",dag:"AI renye..."},
  treatment:{en:"Treatment",tw:"Ano Aduru",ga:"Aduro",ee:"Atso",dag:"Aduro"},
  localRem: {en:"Local Remedy",tw:"Oman Aduro",ga:"Oman Aduro",ee:"Xome Atso",dag:"Oman Aduro"},
  prevention:{en:"Prevention",tw:"Wiee Kwan",ga:"Wiee Kwan",ee:"Wiee Kwan",dag:"Wiee Kwan"},
  readAloud:{en:"Read Aloud",tw:"Kenkan",ga:"Kasa",ee:"Gblo Kpuia",dag:"Kasa"},
  scanAgain:{en:"Scan Again",tw:"Hwe Bio",ga:"Le Bio",ee:"Kpo Megbe",dag:"Nye Bio"},
  saveRep:  {en:"Save Report",tw:"Sie Nhoma",ga:"Sie Nhoma",ee:"Nlo Nhoma",dag:"Sie Nhoma"},
  repCopied:{en:"Copied to clipboard!",tw:"Afiri!",ga:"Afiri!",ee:"Afiri!",dag:"Afiri!"},
  emergency:{en:"EMERGENCY - Act Now",tw:"OHAW KESE - Ye Ntem",ga:"OHAW KESE",ee:"VEVIE DZESI",dag:"OHAW KESE"},
  getWeather:{en:"Get Live Weather",tw:"Hu Oje Ntem",ga:"Hu San Ntem",ee:"Xo Dzudzor",dag:"Hu Sagim Ntem"},
  fetching: {en:"Fetching...",tw:"Regyina...",ga:"Regyina...",ee:"Le xom...",dag:"Regyina..."},
  farmTips: {en:"Farming Tips",tw:"Akuafoo Afotuo",ga:"Gbedzolo Afotuo",ee:"Agble Kpekpedenu",dag:"Tibnu Afotuo"},
  plantNow: {en:"Plant Now",tw:"Dua Nne",ga:"Dua Gbe",ee:"Do Egbe",dag:"Dua Ten"},
  ghMarket: {en:"Market Prices",tw:"Dwam Bo",ga:"Lobi Jeje",ee:"Dodo Adanu",dag:"Zaga Jeje"},
  bestSell: {en:"Best time to sell:",tw:"Bere pa a wotOn:",ga:"Bere pa a wotOn:",ee:"Gafofо nyui la:",dag:"Bere pa a wotOn:"},
  aiAdvice: {en:"AI Sell Advice",tw:"AI Afotuo",ga:"AI Afotuo",ee:"AI Kpekpedenu",dag:"AI Afotuo"},
  soilTitle:{en:"Soil Health Check",tw:"Asase Ho Hwe",ga:"Sagisibu Ho Le",ee:"Anyigba Sese Kpo",dag:"Sagisibu Ho Nye"},
  soilSub:  {en:"Answer 5 questions for AI soil advice",tw:"Bua asem 5 - nya AI asase afotuo",ga:"Bua asem 5 - nya AI afotuo",ee:"Nlo asem 5 - xo AI anyigba kpekpedenu",dag:"Bua asem 5 - nya AI afotuo"},
  analyze2: {en:"Analyze My Soil",tw:"Hwe Me Asase",ga:"Le Me Sagisibu",ee:"Kpo Me Anyigba",dag:"Nye Me Sagisibu"},
  soilRes:  {en:"Soil Diagnosis",tw:"Asase Yadee",ga:"Sagisibu Yeli",ee:"Anyigba Do",dag:"Sagisibu Niyeli"},
  recs:     {en:"Recommendations",tw:"Afotuo",ga:"Afotuo",ee:"Kpekpedenu",dag:"Afotuo"},
  checkAgn: {en:"Check Again",tw:"Hwe Bio",ga:"Le Bio",ee:"Kpo Megbe",dag:"Nye Bio"},
  liveTitle:{en:"Livestock Health",tw:"Mmoa Apo Hwe",ga:"Mmoa Apo Le",ee:"Nuvito Nyuienyui",dag:"Mmoa Apo Nye"},
  selAnimal:{en:"Select animal",tw:"Yi wo mmoa",ga:"Yi wo mmoa",ee:"Tia nuvito",dag:"Yi wo mmoa"},
  symptoms: {en:"Describe symptoms",tw:"Kyere yadee",ga:"Kyere yeli",ee:"Gblo do",dag:"Kyere niyeli"},
  checkAnim:{en:"Check Animal",tw:"Hwe Mmoa No",ga:"Le Mmoa No",ee:"Kpo Nuvito La",dag:"Nye Mmoa No"},
  checking: {en:"Diagnosing...",tw:"Rehwe...",ga:"Rele...",ee:"Le kpom...",dag:"Renye..."},
  postItem: {en:"Post Item",tw:"Hye Adee Gu",ga:"Hye Adee Gu",ee:"Nlo Nu",dag:"Hye Adee Gu"},
  selling:  {en:"Selling",tw:"TON",ga:"TON",ee:"TRO",dag:"TON"},
  buying:   {en:"Buying",tw:"Twe",ga:"Twe",ee:"Xo",dag:"Twe"},
  contact:  {en:"Contact",tw:"Fre",ga:"Fre",ee:"Bla",dag:"Fre"},
  noList:   {en:"No listings yet. Post the first one!",tw:"Hwe - hyema adeε biara. Yε εkan!",ga:"Lε - adeε biara. Yε εkan!",ee:"Nunonlowo mele o. Nlo gbogbo!",dag:"Adeε biara. Yε εkan!"},
  todayTask:{en:"Today's Task",tw:"Nnε Adwuma",ga:"Gbe Kuli",ee:"Egbe Dowo",dag:"Ten Kuli"},
  yourRegion:{en:"Your Region",tw:"Wo Mpoano",ga:"Wo Gboi",ee:"Wo Xome",dag:"Wuhigu"},
  quickAct: {en:"Quick Actions",tw:"Ntem Adwuma",ga:"Hio Adwuma",ee:"Hia Dowo",dag:"Hio Kuli"},
  online:   {en:"Live",tw:"Ntamkwan",ga:"Ntamkwan",ee:"Internet Le",dag:"Poni"},
  offline:  {en:"Offline",tw:"Nni Ho",ga:"Mli Ho",ee:"Mele O",dag:"Mli Ho"},
  speaking: {en:"Speaking...",tw:"Rekasa...",ga:"Rekasa...",ee:"Le glom...",dag:"Rekasa..."},
  confident:{en:"confidence",tw:"nimdee",ga:"nimdee",ee:"kpokpo",dag:"nimdee"},
  actNow:   {en:"Act immediately",tw:"Ye ntem",ga:"Ye ntem",ee:"Wo enumake",dag:"Ye ntem"},
  actWeek:  {en:"Act this week",tw:"Ye wiemhyen",ga:"Ye gbe ko",ee:"Wo nkeke sia me",dag:"Ye ten ko"},
  monitor:  {en:"Monitor closely",tw:"Hwe keke",ga:"Hwe keke",ee:"Kpo akokoε",dag:"Hwe keke"},
  healthy:  {en:"Healthy",tw:"Apo",ga:"Apo",ee:"Nyui",dag:"Apo"},
  mild:     {en:"Mild",tw:"Kakra",ga:"Kakra",ee:"Didi",dag:"Kakra"},
  moderate: {en:"Moderate",tw:"Mmom",ga:"Mmom",ee:"Nutso",dag:"Mmom"},
  severe:   {en:"Severe",tw:"Kese",ga:"Kese",ee:"Ga",dag:"Kese"},
  whatISee: {en:"Symptoms Observed",tw:"Dee Mehwe",ga:"Dee Mehwe",ee:"Do Si Makpo",dag:"Dee Mehwe"},
};

const g = (key, lang) => T[key]?.[lang] || T[key]?.en || key;

// ── MONTHS ────────────────────────────────────────────────────────
const MONTHS = {
  en:  ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  tw:  ["OpepOn","Ogyefuo","Obenem","Oforisuo","Kotonimaa","Ayewohomumu","Kitawonsa","Osannaa","Ebo","Ahinime","Oberefew","Openimaa"],
  ga:  ["DzOgbla","Fele","DjOtswe","AfOfli","Memi","Ofaase","Dzuli","OgOsiti","Septeba","Oktoba","Noveba","Deseba"],
  ee:  ["Dzove","Dzodze","Tedoxe","AfOfie","Dama","Masa","Siamlom","Deasiamime","AnyOnyo","Kele","Adeemekpoxe","Dzome"],
  dag: ["KOkOweli","Dugri","Pugim","Sogim","GbOligim","Zibeli","GOligim","Saligim","KOligim","KOkO-daa","Sagim","DOlig"],
};

// ── CROPS ────────────────────────────────────────────────────────
const CROPS = {
  en:  {Maize:"Maize",Cassava:"Cassava",Cocoa:"Cocoa",Yam:"Yam",Tomato:"Tomato",Pepper:"Pepper",Rice:"Rice",Groundnut:"Groundnut",Plantain:"Plantain",Soybean:"Soybean"},
  tw:  {Maize:"Aburow",Cassava:"Bankye",Cocoa:"Kookoo",Yam:"Ede",Tomato:"Tomato",Pepper:"Mako",Rice:"Omo",Groundnut:"Nkatie",Plantain:"Borode",Soybean:"Soya"},
  ga:  {Maize:"Bloo",Cassava:"Bankye",Cocoa:"Kookoo",Yam:"Kpakpo",Tomato:"Tomati",Pepper:"Kaklo",Rice:"Moo",Groundnut:"Nkatie",Plantain:"Prete",Soybean:"Soya"},
  ee:  {Maize:"Eto",Cassava:"Agbeli",Cocoa:"Coco",Yam:"Te",Tomato:"Tomati",Pepper:"Ata",Rice:"Mo",Groundnut:"Nkatie",Plantain:"Abladza",Soybean:"Soya"},
  dag: {Maize:"Daawuri",Cassava:"Bankye",Cocoa:"Kookoo",Yam:"Saang",Tomato:"Tamati",Pepper:"Zafanu",Rice:"Moo",Groundnut:"Nankara",Plantain:"Borode",Soybean:"Soya"},
};

// ── REGIONS ──────────────────────────────────────────────────────
const REGIONS = {
  ashanti:  {en:"Ashanti",  tw:"Asante",    ga:"Asante",  ee:"Asante",  dag:"Asante",  crops:["Cocoa","Plantain","Cassava","Maize"]},
  northern: {en:"Northern", tw:"Atifi",     ga:"Atifi",   ee:"Dziehe",  dag:"Gun",     crops:["Millet","Sorghum","Yam","Groundnut"]},
  volta:    {en:"Volta",    tw:"Volta",     ga:"Volta",   ee:"Volta",   dag:"Volta",   crops:["Yam","Maize","Rice","Soybean"]},
  central:  {en:"Central",  tw:"Mfinimfini",ga:"Mfinimfini",ee:"Gbome",dag:"Mfinimfini",crops:["Cocoa","Cassava","Plantain","Pepper"]},
  coastal:  {en:"Accra",    tw:"Accra",     ga:"Accra",   ee:"Accra",   dag:"Accra",   crops:["Cassava","Tomato","Maize","Pepper"]},
};

// ── CALENDAR ─────────────────────────────────────────────────────
const CAL = {
  1:{tasks:["Harvest dry season crops","Clear land","Apply compost"],alert:"",crops:["Tomato","Pepper","Onion"]},
  2:{tasks:["Land preparation","Soil testing","First rains coming"],alert:"",crops:["Groundnut","Cowpea"]},
  3:{tasks:["First planting season","Plant early maize","Apply basal fertilizer"],alert:"Watch for armyworm",crops:["Maize","Sorghum","Millet"]},
  4:{tasks:["Peak planting - maize, cassava, yam","First weeding","Monitor pests"],alert:"Major rains begin",crops:["Maize","Cassava","Yam","Cowpea"]},
  5:{tasks:["Top-dress maize with NPK","Second weeding","Plant cassava cuttings"],alert:"High pest risk",crops:["Cassava","Vegetables"]},
  6:{tasks:["Monitor for diseases","Apply fungicide if needed","Harvest early crops"],alert:"Disease pressure peaks",crops:["Tomato","Pepper"]},
  7:{tasks:["Irrigate during dry spell","Plant second-season crops","Weed control"],alert:"Short dry season",crops:["Maize","Rice","Soybean"]},
  8:{tasks:["Second season planting","Apply foliar fertilizer","Bird scaring"],alert:"",crops:["Maize","Cowpea","Groundnut"]},
  9:{tasks:["Maize silking - critical water stage","Monitor for weevils","Pre-harvest checks"],alert:"Maize critical stage",crops:["Maize","Soybean"]},
  10:{tasks:["Harvest first-season maize","Cocoa harvest begins","Dry and store grains"],alert:"Cocoa harvest",crops:["Maize","Cocoa","Yam"]},
  11:{tasks:["Cocoa fermentation and drying","Clear land for dry season","Irrigate vegetables"],alert:"",crops:["Cocoa","Vegetables","Tomato"]},
  12:{tasks:["Sell festive crops","Plan next season","Apply organic matter"],alert:"Festive prices rise",crops:["Yam","Plantain","Vegetables"]},
};

// ── MARKET PRICES ────────────────────────────────────────────────
const MKT = {
  Maize:    {price:900, unit:"100kg",trend:"up",   change:"+18%",best:"Aug-Oct"},
  Cassava:  {price:350, unit:"50kg", trend:"stable",change:"+5%", best:"Jan-Mar"},
  Cocoa:    {price:3200,unit:"64kg", trend:"up",   change:"+12%",best:"Nov-Jan"},
  Yam:      {price:35,  unit:"tuber",trend:"up",   change:"+20%",best:"Dec-Feb"},
  Tomato:   {price:150, unit:"bucket",trend:"down",change:"-10%",best:"Oct-Nov"},
  Rice:     {price:625, unit:"50kg", trend:"down", change:"-5%", best:"Jun-Aug"},
  Groundnut:{price:800, unit:"50kg", trend:"up",   change:"+8%", best:"Feb-Apr"},
  Plantain: {price:20,  unit:"bunch",trend:"stable",change:"+2%",best:"Jul-Sep"},
};

// ── ANIMALS ──────────────────────────────────────────────────────
const ANIMALS = ["Cattle","Goats","Sheep","Pigs","Chickens","Guinea Fowl","Rabbits","Ducks"];
const ANIMAL_ICONS = ["cow","goat","ram","pig","chicken","bird","rabbit","droplets"];

// ── DAILY TASKS ──────────────────────────────────────────────────
const DAILY = [
  "Water crops before 7am to reduce evaporation.",
  "Check leaf undersides for early pest damage.",
  "Test soil moisture - finger 5cm deep. Water if dry.",
  "Maize over 60cm? Apply nitrogen top-dress now.",
  "Check maize leaves for armyworm eggs - destroy them.",
  "Remove yellowing leaves to improve airflow.",
  "Photograph your healthiest plant for progress tracking.",
  "Check fertilizer expiry before applying today.",
  "Check weather forecast before spraying chemicals.",
  "Check market prices before deciding harvest time.",
];

// ── SOIL QUESTIONS ───────────────────────────────────────────────
const SOIL_Q = [
  {id:"color",q:"What colour is your soil?",opts:["Dark brown / Black","Light brown / Sandy","Red / Reddish","Grey / Pale"]},
  {id:"drain",q:"How fast does water drain away?",opts:["Very fast (minutes)","Medium (1-2 hours)","Slow (stays wet)","Waterlogged often"]},
  {id:"last", q:"What did you grow last season?",opts:["Maize / Cereals","Cassava / Yam","Legumes (cowpea, soy)","Nothing / Fallow"]},
  {id:"burn", q:"Did you burn the field recently?",opts:["Yes, last season","No, never burn","2+ years ago","Sometimes"]},
  {id:"yield",q:"How was your last harvest?",opts:["Excellent","Average","Poor","Very poor / Failed"]},
];

// ── SUPPLIERS ────────────────────────────────────────────────────
const SUPPLIERS = [
  {name:"Wienco Ghana",type:"Agro-chemical",tel:"+233302661688",products:"Fertilizers, Fungicides, Seeds"},
  {name:"Agricare Ghana",type:"Agro-dealer",tel:"+233244567890",products:"Pesticides, Seeds, Tools"},
  {name:"COCOBOD Input",type:"Cocoa Inputs",tel:"+233302662000",products:"Cocoa fertilizer, Fungicides"},
  {name:"MoFA District Office",type:"Government",tel:"0800-662-000",products:"Subsidised inputs, Free soil testing"},
];

// ── API HELPER ───────────────────────────────────────────────────
const claude = async (messages, system) => {
  const body = {model:"claude-sonnet-4-20250514", max_tokens:800, messages};
  if (system) body.system = system;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(body),
  });
  const d = await r.json();
  return d.content?.find(b => b.type==="text")?.text || "";
};

const cleanForSpeech = (text) => text.replace(/[^\x00-\x7F]/g, "").trim();

// ── COLORS ───────────────────────────────────────────────────────
const C = {
  green:"#166534", green2:"#22C55E", greenL:"#DCFCE7", greenXL:"#F0FDF4",
  slate:"#0F172A", slate2:"#334155", slate3:"#64748B", slateL:"#CBD5E1", slateXL:"#F1F5F9",
  amber:"#D97706", amberL:"#FEF3C7",
  sky:"#0284C7", skyL:"#E0F2FE",
  rose:"#F43F5E", roseL:"#FFE4E6",
  white:"#FFFFFF",
};

const sevColor = s => ({None:C.green2,Low:"#F59E0B",Medium:"#F97316",High:"#EF4444"}[s]||C.slate3);
const sevLabel = (s,lang) => ({None:g("healthy",lang),Low:g("mild",lang),Medium:g("moderate",lang),High:g("severe",lang)}[s]||s);

// ── COMPONENTS ───────────────────────────────────────────────────
const Btn = ({children, onClick, style={}, disabled=false, cls=""}) => (
  <button onClick={onClick} disabled={disabled} style={{cursor:disabled?"not-allowed":"pointer",border:"none",fontFamily:"inherit",opacity:disabled?.5:1,...style}}>{children}</button>
);

const Card = ({children, style={}}) => (
  <div style={{background:C.white,borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 3px rgba(0,0,0,.06),0 4px 12px rgba(0,0,0,.04)",border:"1px solid transparent",...style}}>{children}</div>
);

const SLabel = ({children}) => (
  <div style={{fontSize:10,fontWeight:700,color:C.slate3,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:8}}>{children}</div>
);

const Badge = ({children, bg="#F0FDF4", color="#166534", border="#BBF7D0"}) => (
  <span style={{display:"inline-flex",alignItems:"center",background:bg,color,border:`1px solid ${border}`,borderRadius:9999,padding:"3px 10px",fontSize:11,fontWeight:700}}>{children}</span>
);

const WaveLoader = ({color=C.green2, label=""}) => (
  <div style={{textAlign:"center",padding:"24px 0"}}>
    <div style={{display:"flex",gap:4,justifyContent:"center",alignItems:"flex-end",height:24,marginBottom:10}}>
      {[1,.5,.8,.4,.9,.6,.7].map((h,i) => (
        <div key={i} style={{width:3,borderRadius:3,background:color,transformOrigin:"bottom",height:24*h,animation:`wave .7s ease-in-out ${i*.1}s infinite`}} />
      ))}
    </div>
    {label && <div style={{fontSize:13,color,fontWeight:600}}>{label}</div>}
  </div>
);

const Skel = () => (
  <div style={{background:"linear-gradient(90deg,#f0fdf4,#dcfce7,#f0fdf4)",backgroundSize:"400px 100%",borderRadius:10,height:80,marginBottom:12,animation:"shimmer 1.4s ease infinite"}} />
);

// ══════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════
export default function AgroSmart() {
  const [lang, setLang]     = useState("en");
  const [region, setRegion] = useState("ashanti");
  const [tab, setTab]       = useState("home");
  const [online, setOnline] = useState(true);
  const [onboarded, setOnboarded] = useState(false);

  // scan
  const [imgPrev, setImgPrev] = useState(null);
  const [imgB64, setImgB64]   = useState(null);
  const [scanMode, setScanMode] = useState("disease");
  const [selCrop, setSelCrop] = useState("");
  const [scanRes, setScanRes] = useState(null);
  const [scanBusy, setScanBusy] = useState(false);
  const [photos, setPhotos]   = useState([]);
  const [repCopied, setRepCopied] = useState(false);

  // weather
  const [wx, setWx]   = useState(null);
  const [wxBusy, setWxBusy] = useState(false);

  // market
  const [mktCrop, setMktCrop] = useState("Maize");
  const [mktAdv, setMktAdv]   = useState(null);
  const [mktBusy, setMktBusy] = useState(false);

  // chat
  const [msgs, setMsgs]   = useState([]);
  const [chatIn, setChatIn] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking]   = useState(false);

  // soil
  const [soilStep, setSoilStep]     = useState(0);
  const [soilAnswers, setSoilAns]   = useState({});
  const [soilRes, setSoilRes]       = useState(null);
  const [soilBusy, setSoilBusy]     = useState(false);

  // livestock
  const [animal, setAnimal]     = useState("");
  const [animalSx, setAnimalSx] = useState("");
  const [animalRes, setAnimalRes] = useState(null);
  const [animalBusy, setAnimalBusy] = useState(false);

  // board
  const [listings, setListings] = useState([
    {id:1,type:"selling",crop:"Maize",qty:"5 bags",price:"GHS 900",contact:"0244-111222",date:"Today"},
    {id:2,type:"buying", crop:"Yam",  qty:"10 tubers",price:"GHS 35",contact:"0200-333444",date:"Today"},
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({type:"selling",crop:"Maize",qty:"",price:"",contact:""});

  // voice first
  const [vfOpen, setVfOpen]   = useState(false);
  const [vfPhase, setVfPhase] = useState("idle");
  const [vfTx, setVfTx]       = useState("");
  const [vfReply, setVfReply] = useState("");
  const vfPhaseRef             = useRef("idle");

  const fileRef    = useRef(null);
  const chatEndRef = useRef(null);
  const msgsRef    = useRef([]);
  msgsRef.current  = msgs;

  const currMonth = new Date().getMonth() + 1;
  const calData   = CAL[currMonth] || CAL[4];
  const cropMap   = CROPS[lang] || CROPS.en;
  const months    = MONTHS[lang] || MONTHS.en;
  const rName     = REGIONS[region]?.[lang] || REGIONS[region]?.en || region;

  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    setOnline(navigator.onLine);
    return () => { window.removeEventListener("online",on); window.removeEventListener("offline",off); };
  }, []);

  useEffect(() => { setMsgs([]); }, [lang, region]);

  // ── SPEAK ──────────────────────────────────────────────────────
  const speak = useCallback((text, onEnd) => {
    if (!("speechSynthesis" in window)) { onEnd?.(); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text));
    u.lang = "en-GH"; u.rate = 0.88;
    u.onstart = () => setSpeaking(true);
    u.onend   = () => { setSpeaking(false); onEnd?.(); };
    u.onerror = () => { setSpeaking(false); onEnd?.(); };
    window.speechSynthesis.speak(u);
  }, []);

  // ── SCAN ───────────────────────────────────────────────────────
  const handleImg = f => {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => { setImgPrev(e.target.result); setImgB64(e.target.result.split(",")[1]); setScanRes(null); };
    r.readAsDataURL(f);
  };

  const doScan = async () => {
    if (!imgB64) return;
    setScanBusy(true); setScanRes(null);
    const modeMap = {disease:"crop diseases (blight, mosaic, rot, rust)",pest:"pests (armyworm, aphids, weevils)",nutrient:"nutrient deficiencies"};
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan) language of Ghana":lang==="ga"?"Ga language of Ghana":lang==="ee"?"Ewe language of Ghana":"Dagbani language of Ghana";
    const prompt = "Analyze for "+modeMap[scanMode]+". "+(selCrop?"Crop: "+selCrop+".":" ")+"Respond ONLY in "+langName+". JSON only: {\"issue\":\"name\",\"severity\":\"None|Low|Medium|High\",\"confidence\":80,\"symptoms\":\"what you see\",\"treatment\":\"steps\",\"prevention\":\"advice\",\"local_remedy\":\"local remedy\",\"emergency\":false,\"emergency_message\":\"\",\"urgency\":\"immediate|this week|monitor\"}";
    try {
      const raw = await claude([{role:"user",content:[
        {type:"image",source:{type:"base64",media_type:"image/jpeg",data:imgB64}},
        {type:"text",text:prompt}
      ]}]);
      const parsed = JSON.parse(raw.replace(/```json|```/g,"").trim());
      setScanRes(parsed);
      if (imgPrev) setPhotos(p => [...p.slice(-5),{date:new Date().toLocaleDateString(),img:imgPrev,issue:parsed.issue,sev:parsed.severity}]);
      if (parsed.emergency) speak(g("emergency",lang)+" "+parsed.emergency_message);
    } catch(e) {
      setScanRes({issue:"Error",severity:"None",symptoms:"",treatment:g("takePhoto",lang),confidence:0,urgency:"monitor",emergency:false,local_remedy:"",prevention:""});
    }
    setScanBusy(false);
  };

  // ── WEATHER ────────────────────────────────────────────────────
  const doWeather = async () => {
    setWxBusy(true); setWx(null);
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan)":lang==="ga"?"Ga":lang==="ee"?"Ewe":"Dagbani";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,
          tools:[{type:"web_search_20250305",name:"web_search"}],
          messages:[{role:"user",content:"Search Ghana weather now. Give farming advice for "+rName+" region. Respond ONLY in JSON all text in "+langName+": {\"summary\":\"\",\"temp\":\"\",\"rainfall\":\"\",\"tips\":[\"\",\"\",\"\",\"\"],\"plant_now\":[\"\",\"\"],\"warning\":\"\"}"}]
        })
      });
      const d = await res.json();
      const txt = d.content?.filter(b=>b.type==="text").map(b=>b.text).join("")||"{}";
      const jm = txt.match(/\{[\s\S]*\}/);
      setWx(jm ? JSON.parse(jm[0]) : null);
    } catch {
      setWx({summary:rName+" - "+months[currMonth-1],temp:"28-34C",rainfall:"Moderate",tips:calData.tasks,plant_now:calData.crops.slice(0,2),warning:calData.alert});
    }
    setWxBusy(false);
  };

  // ── MARKET ─────────────────────────────────────────────────────
  const doMarket = async () => {
    setMktBusy(true); setMktAdv(null);
    const crop = MKT[mktCrop];
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan)":lang==="ga"?"Ga":lang==="ee"?"Ewe":"Dagbani";
    try {
      const adv = await claude([{role:"user",content:"Ghana market expert. "+mktCrop+": GHS "+crop.price+"/"+crop.unit+", "+crop.trend+" "+crop.change+". Sell now or wait? Which Ghana market? 30-day forecast? Max 70 words. Respond entirely in "+langName+"."}]);
      setMktAdv(adv);
    } catch { setMktAdv(mktCrop+": GHS "+crop.price); }
    setMktBusy(false);
  };

  // ── CHAT ───────────────────────────────────────────────────────
  const sendMsg = useCallback(async text => {
    const userMsg = text.trim();
    if (!userMsg || chatBusy) return;
    setChatIn("");
    const history = msgsRef.current;
    const newMsgs = [...history,{role:"user",content:userMsg}];
    setMsgs(newMsgs);
    setChatBusy(true);
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan) language of Ghana":lang==="ga"?"Ga language of Ghana":lang==="ee"?"Ewe language of Ghana":"Dagbani language of Ghana";
    const sys = "You are AgroBot, expert AI farming assistant for farmers in "+rName+" region, Ghana. RULE: Respond ONLY in "+langName+". No English unless chemical name (NPK, urea, fungicide). Warm, practical, brief. Start with emoji.";
    try {
      const reply = await claude(newMsgs, sys);
      setMsgs([...newMsgs,{role:"assistant",content:reply||"..."}]);
      speak(reply||"");
    } catch {
      const err = {en:"Connection failed. Try again.",tw:"Ntamkwan nni ho. Saw bio.",ga:"Ntamkwan mli ho. Saw bio.",ee:"Internet mele. Go megbe.",dag:"Poni mli ho. Saw bio."};
      setMsgs([...newMsgs,{role:"assistant",content:err[lang]||err.en}]);
    }
    setChatBusy(false);
    setTimeout(()=>chatEndRef.current?.scrollIntoView({behavior:"smooth"}),100);
  }, [chatBusy, lang, rName, speak]);

  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window||"SpeechRecognition" in window)){alert("Use Chrome for voice input.");return;}
    const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
    const rec = new SR(); rec.lang="en-GH"; rec.interimResults=false;
    rec.onresult = e => { const tx=e.results[0][0].transcript; setListening(false); setChatIn(tx); sendMsg(tx); };
    rec.onerror = rec.onend = () => setListening(false);
    rec.start(); setListening(true);
  };

  // ── SOIL ───────────────────────────────────────────────────────
  const soilAnswer = (id, ans) => {
    const updated = {...soilAnswers,[id]:ans};
    setSoilAns(updated);
    setSoilStep(s => s + 1);
  };

  const doSoil = async () => {
    setSoilBusy(true); setSoilRes(null);
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan)":lang==="ga"?"Ga":lang==="ee"?"Ewe":"Dagbani";
    const summary = Object.entries(soilAnswers).map(([k,v])=>k+": "+v).join(", ");
    const prompt = "Soil scientist for Ghana "+rName+" farmers. Answers: "+summary+". Respond in "+langName+". JSON only: {\"health\":\"Poor|Fair|Good|Excellent\",\"problems\":[\"p1\",\"p2\"],\"recommendations\":[\"r1\",\"r2\",\"r3\"],\"best_crops\":[\"c1\",\"c2\",\"c3\"],\"fertilizer\":\"advice\"}";
    try {
      const raw = await claude([{role:"user",content:prompt}]);
      setSoilRes(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch { setSoilRes({health:"Fair",problems:["Analysis error"],recommendations:["Try again"],best_crops:["Maize","Cassava"],fertilizer:"Apply NPK 15-15-15"}); }
    setSoilBusy(false);
  };

  // ── ANIMAL ─────────────────────────────────────────────────────
  const doAnimal = async () => {
    if (!animal||!animalSx.trim()) return;
    setAnimalBusy(true); setAnimalRes(null);
    const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan)":lang==="ga"?"Ga":lang==="ee"?"Ewe":"Dagbani";
    const prompt = "Veterinary expert for "+rName+", Ghana. Animal: "+animal+". Symptoms: "+animalSx+". Respond in "+langName+". JSON: {\"condition\":\"name\",\"severity\":\"Low|Medium|High|Emergency\",\"treatment\":\"steps\",\"local_remedy\":\"remedy\",\"prevention\":\"advice\",\"see_vet\":false}";
    try {
      const raw = await claude([{role:"user",content:prompt}]);
      setAnimalRes(JSON.parse(raw.replace(/```json|```/g,"").trim()));
    } catch { setAnimalRes({condition:"Unknown",severity:"Medium",treatment:"Consult veterinary officer.",local_remedy:"",prevention:"Keep animals clean.",see_vet:true}); }
    setAnimalBusy(false);
  };

  // ── REPORT ─────────────────────────────────────────────────────
  const saveReport = () => {
    if (!scanRes) return;
    const txt = ["AgroSmart Ghana - Crop Report","Date: "+new Date().toLocaleDateString("en-GH"),"Region: "+rName,"","Diagnosis: "+scanRes.issue,"Severity: "+scanRes.severity,"","Treatment:",""+scanRes.treatment,"","Prevention:",""+scanRes.prevention,"","AgroSmart Ghana | +233 244430659"].join("\n");
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(()=>{ setRepCopied(true); setTimeout(()=>setRepCopied(false),3000); }); }
  };

  // ── VOICE FIRST ────────────────────────────────────────────────
  const vfSpeak = useCallback((text, onDone) => {
    if (!("speechSynthesis" in window)){ onDone?.(); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text));
    u.lang="en-GH"; u.rate=0.85;
    u.onstart = ()=>{ setVfPhase("speaking"); vfPhaseRef.current="speaking"; };
    u.onend = u.onerror = ()=>{ setVfPhase("idle"); vfPhaseRef.current="idle"; onDone?.(); };
    window.speechSynthesis.speak(u);
  }, []);

  const vfListen = useCallback(() => {
    window.speechSynthesis.cancel();
    if (!("webkitSpeechRecognition" in window||"SpeechRecognition" in window)){ alert("Use Chrome for voice input."); return; }
    setVfPhase("listening"); vfPhaseRef.current="listening";
    setVfTx(""); setVfReply("");
    const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
    const rec = new SR(); rec.lang="en-GH"; rec.interimResults=false;
    rec.onresult = async e => {
      const heard = e.results[0][0].transcript;
      setVfTx(heard); setVfPhase("thinking"); vfPhaseRef.current="thinking";
      const langName = lang==="en"?"English":lang==="tw"?"Twi (Akan)":lang==="ga"?"Ga":lang==="ee"?"Ewe":"Dagbani";
      const sys = "AgroBot for "+rName+", Ghana. Respond ONLY in "+langName+". Max 2 sentences. Simple warm language.";
      try {
        const reply = await claude([{role:"user",content:heard}], sys);
        setVfReply(reply); vfSpeak(reply);
      } catch { setVfPhase("idle"); vfPhaseRef.current="idle"; }
    };
    rec.onerror = ()=>{ setVfPhase("idle"); vfPhaseRef.current="idle"; };
    rec.onend = ()=>{ if(vfPhaseRef.current==="listening"){ setVfPhase("idle"); vfPhaseRef.current="idle"; } };
    rec.start();
  }, [lang, rName, vfSpeak]);

  const openVF = () => {
    setVfOpen(true); setVfPhase("idle"); vfPhaseRef.current="idle";
    setVfTx(""); setVfReply("");
    const greet = {en:"Hello farmer! I am AgroBot. Tap the big button and ask me anything.",tw:"Akwaaba akuafoo! Mene AgroBot. Kyi tomii kese no na bisa me biribiara.",ga:"Akwaaba gbedzolo! Mene AgroBot. Kyi na bisa me.",ee:"Woezo agblenu! Nye AgroBot. Yi tomii na sro m nubiabia.",dag:"Akwaaba tibnu! N ye AgroBot. Kyi na bisa m biribiara."};
    setTimeout(()=>vfSpeak(greet[lang]||greet.en), 500);
  };

  // ── RENDER ─────────────────────────────────────────────────────
  const TABS = [
    {id:"home",icon:"🏡",lk:"home"},
    {id:"scan",icon:"🔬",lk:"scan"},
    {id:"weather",icon:"🌤",lk:"weather"},
    {id:"market",icon:"📊",lk:"market"},
    {id:"soil",icon:"🪱",lk:"soil"},
    {id:"livestock",icon:"🐄",lk:"livestock"},
    {id:"board",icon:"🛒",lk:"board"},
    {id:"chat",icon:"🤖",lk:"chat"},
  ];
  const ROW1 = TABS.slice(0,4);
  const ROW2 = TABS.slice(4);

  return (
    <div style={{minHeight:"100vh",background:"#F0FDF4",fontFamily:"'DM Sans',system-ui,sans-serif",color:"#0F172A",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,700;1,500&display=swap');
        *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
        @keyframes wave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
        @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes ripple{0%{transform:scale(1);opacity:.5}100%{transform:scale(2.5);opacity:0}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes cardIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes popIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
        @keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
        @keyframes slideR{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
        @keyframes slideL{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:translateX(0)}}
        @keyframes typing1{0%,80%,100%{transform:scale(0);opacity:.3}40%{transform:scale(1);opacity:1}}
        @keyframes typing2{0%,20%,80%,100%{transform:scale(0);opacity:.3}50%{transform:scale(1);opacity:1}}
        @keyframes typing3{0%,40%,80%,100%{transform:scale(0);opacity:.3}60%{transform:scale(1);opacity:1}}
        @keyframes scanPulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.4)}50%{box-shadow:0 0 0 12px rgba(34,197,94,0)}}
        @keyframes aiDot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}
        @keyframes fabGlow{0%,100%{box-shadow:0 4px 20px rgba(22,163,74,.5),0 0 0 0 rgba(34,197,94,.4)}50%{box-shadow:0 4px 20px rgba(22,163,74,.5),0 0 0 10px rgba(34,197,94,0)}}
        .card-in{animation:cardIn .4s cubic-bezier(.16,1,.3,1) both}
        .pop-in{animation:popIn .3s cubic-bezier(.16,1,.3,1) both}
        .slide-r{animation:slideR .3s cubic-bezier(.16,1,.3,1) both}
        .slide-l{animation:slideL .3s cubic-bezier(.16,1,.3,1) both}
        .fab-glow{animation:fabGlow 2.5s ease-in-out infinite}
        button{cursor:pointer;border:none;font-family:inherit;transition:transform .12s ease,filter .12s ease,box-shadow .12s ease,background .15s ease}
        button:hover{filter:brightness(1.06);transform:translateY(-1px)}
        button:active{transform:scale(.94) translateY(0) !important;filter:brightness(.96)}
        button:disabled{cursor:not-allowed;opacity:.5;transform:none !important;filter:none !important}
        @keyframes alertGlow{0%,100%{box-shadow:0 0 0 0 rgba(244,63,94,.3)}50%{box-shadow:0 0 0 8px rgba(244,63,94,0)}}
        .fu{animation:fadeUp .35s cubic-bezier(.16,1,.3,1) both}
        .fi{animation:fadeIn .25s ease both}
        .float{animation:float 3s ease-in-out infinite}
        button{cursor:pointer;border:none;font-family:inherit;transition:all .12s ease}
        button:hover{filter:brightness(1.05);transform:translateY(-1px)}
        button:active{transform:scale(.96) translateY(0)}
        button:disabled{cursor:not-allowed;opacity:.5;transform:none}
        input,textarea,select{font-family:inherit;outline:none}
        .upload:hover{border-color:#22C55E !important;background:#F0FDF4 !important}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:#BBF7D0;border-radius:4px}
        .glow{animation:alertGlow 2s ease-in-out infinite}
      `}</style>

      {/* HEADER */}
      <header style={{background:"rgba(255,255,255,.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid #E2E8F0",padding:"10px 14px",position:"sticky",top:0,zIndex:60}}>
        <div style={{maxWidth:480,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
            <div style={{display:"flex",alignItems:"center",gap:9}}>
              <div style={{width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#166534,#22C55E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:"0 2px 8px rgba(22,163,74,.3)"}}>
                🌿
              </div>
              <div>
                <div style={{fontSize:16,fontWeight:800,color:"#166534",fontFamily:"'Fraunces',Georgia,serif"}}>AgroSmart Ghana</div>
                <div style={{display:"flex",alignItems:"center",gap:5,marginTop:1}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:online?"#22C55E":"#EF4444"}} />
                  <span style={{fontSize:10,color:"#64748B",fontWeight:600}}>{online?g("online",lang):g("offline",lang)}</span>
                  <span style={{fontSize:10,color:"#BBF7D0"}}>·</span>
                  <span style={{fontSize:10,color:"#64748B"}}>{rName}</span>
                </div>
              </div>
            </div>
            <div style={{display:"flex",gap:6}}>
              <Badge bg="#F0FDF4" color="#166534" border="#BBF7D0">AI Powered</Badge>
              <Badge bg="#EFF6FF" color="#1D4ED8" border="#BFDBFE">500+ Farmers</Badge>
            </div>
          </div>
          <div style={{display:"flex",gap:5,overflowX:"auto",marginBottom:6}}>
            {Object.entries(LANGS).map(([k,v])=>(
              <button key={k} onClick={()=>setLang(k)} style={{flexShrink:0,padding:"4px 10px",borderRadius:9999,fontSize:10,fontWeight:700,background:lang===k?"#166534":"white",color:lang===k?"white":"#64748B",border:lang===k?"1px solid #166534":"1px solid #CBD5E1"}}>
                {k==="en"?"🇬🇧":"🇬🇭"} {v}
              </button>
            ))}
          </div>
          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
            {Object.keys(REGIONS).map(r=>(
              <button key={r} onClick={()=>setRegion(r)} style={{padding:"3px 9px",borderRadius:9999,fontSize:10,fontWeight:600,background:region===r?"#DCFCE7":"white",color:region===r?"#166534":"#64748B",border:region===r?"1px solid #22C55E":"1px solid #E2E8F0"}}>
                {REGIONS[r][lang]||REGIONS[r].en}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main style={{padding:"14px 13px 115px",maxWidth:480,margin:"0 auto"}}>

        {/* HOME */}
        {tab==="home" && (
          <div className="fu">
            {!onboarded && (
              <div style={{background:"linear-gradient(135deg,#166534,#22C55E)",borderRadius:20,padding:16,marginBottom:12,display:"flex",alignItems:"center",gap:14,position:"relative"}} className="fi">
                <div style={{fontSize:30}}>👋</div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:700,color:"white",marginBottom:2}}>Welcome to AgroSmart Ghana</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.75)"}}>Your AI farming expert. Tap any section to get started.</div>
                </div>
                <button onClick={()=>setOnboarded(true)} style={{width:26,height:26,borderRadius:"50%",background:"rgba(255,255,255,.2)",color:"white",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>✕</button>
              </div>
            )}

            <div style={{background:"linear-gradient(135deg,#166534 0%,#14532D 100%)",borderRadius:20,padding:"18px 18px 14px",marginBottom:12,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:-24,right:-24,width:96,height:96,borderRadius:"50%",background:"rgba(255,255,255,.07)"}} />
              <div style={{fontSize:10,fontWeight:700,color:"rgba(255,255,255,.6)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:6}}>🧠 {g("todayTask",lang)}</div>
              <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:14,color:"white",lineHeight:1.7,fontStyle:"italic"}}>
                {DAILY[new Date().getDate()%10]}
              </div>
              <div style={{marginTop:10,fontSize:10,color:"rgba(255,255,255,.5)"}}>
                {new Date().toLocaleDateString("en-GH",{weekday:"long",day:"numeric",month:"long"})}
              </div>
            </div>

            {calData.alert && (
              <div className="glow" style={{background:"#FEF2F2",border:"2px solid #FECACA",borderRadius:14,padding:"10px 14px",marginBottom:12,display:"flex",gap:10,alignItems:"center"}}>
                <span style={{fontSize:20,animation:"bounce 1.5s ease-in-out infinite"}}>🚨</span>
                <div>
                  <div style={{fontSize:10,fontWeight:800,color:"#DC2626",textTransform:"uppercase",marginBottom:2}}>Seasonal Alert</div>
                  <div style={{fontSize:13,color:"#991B1B",fontWeight:500}}>{calData.alert}</div>
                </div>
              </div>
            )}

            <Card style={{background:"linear-gradient(135deg,#F0FDF4,#DCFCE7)",border:"1px solid #BBF7D0"}}>
              <SLabel>📍 {g("yourRegion",lang)} — {rName}</SLabel>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {calData.crops.map(c=>(
                  <Badge key={c} bg="white" color="#166534" border="#BBF7D0">{cropMap[c]||c}</Badge>
                ))}
              </div>
            </Card>

            <SLabel>{g("quickAct",lang)}</SLabel>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[
                {icon:"📸",label:g("scanCrop",lang),sub:"Disease · Pest · Nutrients",to:"scan",bg:"linear-gradient(135deg,#F0FDF4,#DCFCE7)",border:"#BBF7D0",accent:"#166534"},
                {icon:"💰",label:g("mktPrices",lang),sub:"Live GHS prices",to:"market",bg:"linear-gradient(135deg,#FFFBEB,#FEF3C7)",border:"#FDE68A",accent:"#D97706"},
                {icon:"🌤",label:g("weatherT",lang),sub:"Farming advice",to:"weather",bg:"linear-gradient(135deg,#EFF6FF,#DBEAFE)",border:"#BFDBFE",accent:"#2563EB"},
                {icon:"🪱",label:g("soilT",lang),sub:"5-question AI check",to:"soil",bg:"linear-gradient(135deg,#FFFBEB,#FEF3C7)",border:"#FDE68A",accent:"#92400E"},
              ].map(item=>(
                <button key={item.to} onClick={()=>setTab(item.to)} style={{background:item.bg,border:"1px solid "+item.border,borderRadius:16,padding:"13px 12px",textAlign:"left",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                  <div style={{fontSize:22,marginBottom:6}}>{item.icon}</div>
                  <div style={{fontSize:13,fontWeight:700,color:"#0F172A",marginBottom:2}}>{item.label}</div>
                  <div style={{fontSize:10,color:"#64748B"}}>{item.sub}</div>
                </button>
              ))}
            </div>

            {photos.length>0 && (
              <Card>
                <SLabel>📷 Crop History</SLabel>
                <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>
                  {photos.map((p,i)=>(
                    <div key={i} style={{flexShrink:0,textAlign:"center"}}>
                      <img src={p.img} alt="" style={{width:56,height:56,borderRadius:10,objectFit:"cover",border:"2.5px solid "+sevColor(p.sev)}} />
                      <div style={{fontSize:9,color:"#94A3B8",marginTop:3}}>{p.date}</div>
                      <div style={{fontSize:9,fontWeight:700,color:sevColor(p.sev)}}>{sevLabel(p.sev,lang)}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}

        {/* SCAN */}
        {tab==="scan" && (
          <div className="fu">
            <div style={{display:"flex",background:"white",borderRadius:12,padding:4,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
              {[["disease","🦠","Disease"],["pest","🐛","Pest"],["nutrient","🌿","Nutrient"]].map(([m,e,l])=>(
                <button key={m} onClick={()=>setScanMode(m)} style={{flex:1,padding:"9px 4px",borderRadius:10,fontSize:11,fontWeight:700,background:scanMode===m?"#166534":"transparent",color:scanMode===m?"white":"#64748B"}}>
                  {e} {l}
                </button>
              ))}
            </div>

            <select value={selCrop} onChange={e=>setSelCrop(e.target.value)} style={{width:"100%",padding:"10px 13px",background:"white",border:"1px solid #E2E8F0",borderRadius:12,color:selCrop?"#0F172A":"#94A3B8",fontSize:13,marginBottom:12}}>
              <option value="">{g("takePhoto",lang)}</option>
              {Object.keys(MKT).map(k=><option key={k} value={cropMap[k]||k}>{cropMap[k]||k}</option>)}
            </select>

            <div className="upload" onClick={()=>fileRef.current?.click()} style={{border:"2px dashed #BBF7D0",borderRadius:18,padding:22,textAlign:"center",cursor:"pointer",background:"#FAFAFA",marginBottom:12,minHeight:170,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>
              {imgPrev
                ? <img src={imgPrev} alt="" style={{maxWidth:"100%",maxHeight:220,borderRadius:12,objectFit:"cover"}} />
                : <div>
                    <div style={{width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,#DCFCE7,#BBF7D0)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,margin:"0 auto 10px"}}>📷</div>
                    <div style={{fontSize:14,fontWeight:700,color:"#334155",marginBottom:4}}>{g("takePhoto",lang)}</div>
                    <div style={{fontSize:11,color:"#94A3B8"}}>JPG / PNG</div>
                  </div>
              }
              <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={e=>handleImg(e.target.files[0])} />
            </div>

            {imgPrev && !scanBusy && !scanRes && (
              <button onClick={doScan} className="pop-in" style={{width:"100%",padding:"13px",borderRadius:14,fontSize:14,fontWeight:800,background:"linear-gradient(135deg,#166534,#15803D)",color:"white",boxShadow:"0 4px 18px rgba(22,163,74,.35)",marginBottom:12,animation:"scanPulse 2s ease-in-out infinite, popIn .3s cubic-bezier(.16,1,.3,1)"}}>
                🔍 {g("analyze",lang)}
              </button>
            )}

            {scanBusy && (
              <div style={{textAlign:"center",padding:"28px 16px",background:"white",borderRadius:16,border:"1px solid #DCFCE7",boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
                <div style={{display:"flex",gap:4,justifyContent:"center",alignItems:"flex-end",height:28,marginBottom:12}}>
                  {[1,.5,.8,.4,.9,.6,.7].map((h,i)=>(
                    <div key={i} style={{width:3,borderRadius:3,background:"#22C55E",transformOrigin:"bottom",height:28*h,animation:"wave .7s ease-in-out "+i*.1+"s infinite"}} />
                  ))}
                </div>
                <div style={{fontSize:13,color:"#166534",fontWeight:700,marginBottom:4}}>{g("scanning",lang)}</div>
                <div style={{fontSize:11,color:"#94A3B8",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#22C55E",animation:"aiDot 1.4s ease-in-out 0s infinite"}} />
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#22C55E",animation:"aiDot 1.4s ease-in-out .2s infinite"}} />
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#22C55E",animation:"aiDot 1.4s ease-in-out .4s infinite"}} />
                </div>
              </div>
            )}

            {scanRes && !scanBusy && (
              <div className="fi" style={{animation:"cardIn .4s cubic-bezier(.16,1,.3,1)"}}>
                {scanRes.emergency && (
                  <div className="glow" style={{background:"#FEF2F2",border:"2px solid #FCA5A5",borderRadius:14,padding:"12px 14px",marginBottom:12}}>
                    <div style={{fontSize:15,fontWeight:900,color:"#DC2626"}}>{g("emergency",lang)}</div>
                    <div style={{fontSize:13,color:"#991B1B",marginTop:4}}>{scanRes.emergency_message}</div>
                  </div>
                )}
                <Card style={{border:"1.5px solid "+sevColor(scanRes.severity)+"44"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                    <div>
                      <SLabel>{g("whatISee",lang)}</SLabel>
                      <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:19,fontWeight:700,fontStyle:"italic"}}>{scanRes.issue}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <Badge bg={sevColor(scanRes.severity)+"22"} color={sevColor(scanRes.severity)} border={sevColor(scanRes.severity)+"44"}>{sevLabel(scanRes.severity,lang)}</Badge>
                      {scanRes.confidence>0 && <div style={{fontSize:10,color:"#94A3B8",marginTop:4}}>{scanRes.confidence}% {g("confident",lang)}</div>}
                    </div>
                  </div>

                  {scanRes.urgency && (
                    <div style={{background:"#F0FDF4",borderRadius:10,padding:"6px 10px",marginBottom:12,fontSize:12,fontWeight:600,color:"#166534",border:"1px solid #BBF7D0"}}>
                      {{immediate:g("actNow",lang),"this week":g("actWeek",lang),monitor:g("monitor",lang)}[scanRes.urgency]||g("monitor",lang)}
                    </div>
                  )}

                  {scanRes.symptoms && (
                    <div style={{marginBottom:12}}>
                      <SLabel>{g("whatISee",lang)}</SLabel>
                      <div style={{fontSize:13,color:"#334155",lineHeight:1.6}}>{scanRes.symptoms}</div>
                    </div>
                  )}

                  <SLabel>💊 {g("treatment",lang)}</SLabel>
                  <div style={{fontSize:13,color:"#92400E",lineHeight:1.65,fontWeight:500,marginBottom:12}}>{scanRes.treatment}</div>

                  {scanRes.local_remedy && (
                    <div style={{marginBottom:12}}>
                      <SLabel>🌿 {g("localRem",lang)}</SLabel>
                      <div style={{fontSize:13,color:"#166534",lineHeight:1.6}}>{scanRes.local_remedy}</div>
                    </div>
                  )}

                  {scanRes.prevention && (
                    <div style={{marginBottom:12}}>
                      <SLabel>🛡 {g("prevention",lang)}</SLabel>
                      <div style={{fontSize:13,color:"#1D4ED8",lineHeight:1.5}}>{scanRes.prevention}</div>
                    </div>
                  )}

                  <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}>
                    <button onClick={()=>speak(scanRes.treatment)} style={{flex:1,padding:"9px",borderRadius:12,background:"#EFF6FF",border:"1px solid #BFDBFE",color:"#1D4ED8",fontSize:12,fontWeight:700,minWidth:90}}>
                      {speaking?g("speaking",lang):"🔊 "+g("readAloud",lang)}
                    </button>
                    <button onClick={()=>{setScanRes(null);setImgPrev(null);setImgB64(null);}} style={{flex:1,padding:"9px",borderRadius:12,background:"white",border:"1px solid #E2E8F0",color:"#334155",fontSize:12,fontWeight:700,minWidth:90}}>
                      📸 {g("scanAgain",lang)}
                    </button>
                    <button onClick={saveReport} style={{width:"100%",padding:"9px",borderRadius:12,background:repCopied?"#DCFCE7":"#F1F5F9",border:"1px solid "+(repCopied?"#BBF7D0":"#CBD5E1"),color:repCopied?"#166534":"#334155",fontSize:12,fontWeight:700}}>
                      {repCopied?"✅ "+g("repCopied",lang):"📄 "+g("saveRep",lang)}
                    </button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* WEATHER */}
        {tab==="weather" && (
          <div className="fu">
            <div style={{background:"linear-gradient(135deg,#0369A1,#0EA5E9)",borderRadius:20,padding:"18px 18px 14px",marginBottom:12,color:"white",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,.07)"}} />
              <div style={{fontSize:11,fontWeight:700,opacity:.75,marginBottom:4}}>🇬🇭 {rName} · {months[currMonth-1]}</div>
              <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:26,fontWeight:700,marginBottom:14}}>{wx?wx.temp:"--°C"}</div>
              <button onClick={doWeather} disabled={wxBusy} style={{padding:"9px 18px",background:"rgba(255,255,255,.2)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,.3)",color:"white",borderRadius:9999,fontSize:13,fontWeight:700}}>
                {wxBusy?g("fetching",lang):"🌐 "+g("getWeather",lang)}
              </button>
            </div>

            {wxBusy && <WaveLoader color="#0EA5E9" label={g("fetching",lang)} />}

            {!wx && !wxBusy && (
              <div style={{textAlign:"center",padding:"32px 16px"}}>
                <div style={{fontSize:48,marginBottom:12,animation:"float 3s ease-in-out infinite"}}>🌤</div>
                <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:16,fontWeight:700,color:"#334155",marginBottom:4}}>Live Weather Advisory</div>
                <div style={{fontSize:13,color:"#64748B"}}>Tap the button above to get real-time farming advice for your region.</div>
              </div>
            )}

            {wx && !wxBusy && (
              <div className="fi">
                {wx.warning && (
                  <Card style={{background:"#FFFBEB",border:"1px solid #FDE68A",padding:"10px 14px"}}>
                    <div style={{display:"flex",gap:10,alignItems:"center"}}>
                      <span style={{fontSize:18}}>⚠️</span>
                      <span style={{fontSize:13,color:"#92400E",fontWeight:500}}>{wx.warning}</span>
                    </div>
                  </Card>
                )}
                <Card style={{background:"linear-gradient(135deg,#EFF6FF,#DBEAFE)",border:"1px solid #BFDBFE"}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#0C4A6E",marginBottom:8}}>☁️ {wx.summary}</div>
                  <div style={{display:"flex",gap:8}}>
                    <Badge bg="white" color="#0284C7" border="#BAE6FD">🌡 {wx.temp}</Badge>
                    <Badge bg="white" color="#0284C7" border="#BAE6FD">🌧 {wx.rainfall}</Badge>
                  </div>
                </Card>
                <SLabel>{g("farmTips",lang)}</SLabel>
                {(wx.tips||[]).map((tip,i)=>(
                  <div key={i} style={{display:"flex",gap:10,background:"white",borderRadius:10,padding:"9px 12px",marginBottom:7,boxShadow:"0 1px 3px rgba(0,0,0,.04)"}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:"#22C55E",marginTop:6,flexShrink:0}} />
                    <span style={{fontSize:13,color:"#334155",lineHeight:1.5}}>{tip}</span>
                  </div>
                ))}
                {wx.plant_now?.length>0 && (
                  <>
                    <SLabel>🌱 {g("plantNow",lang)}</SLabel>
                    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                      {wx.plant_now.map((c,i)=><Badge key={i} bg="white" color="#166534" border="#BBF7D0">{c}</Badge>)}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* MARKET */}
        {tab==="market" && (
          <div className="fu">
            <div style={{background:"linear-gradient(135deg,#92400E,#D97706)",borderRadius:20,padding:"14px 16px",marginBottom:12,color:"white"}}>
              <div style={{fontSize:11,fontWeight:700,opacity:.75,marginBottom:4}}>💰 {g("ghMarket",lang)}</div>
              <div style={{fontSize:11,opacity:.65}}>2025/2026 · MoFA / NAFCO · Updated May 2026</div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
              {Object.entries(MKT).map(([key,d])=>(
                <button key={key} onClick={()=>{setMktCrop(key);setMktAdv(null);}} style={{background:mktCrop===key?"#FFFBEB":"white",border:"1.5px solid "+(mktCrop===key?"#FDE68A":"#E2E8F0"),borderRadius:14,padding:"11px 10px",textAlign:"left",boxShadow:"0 1px 3px rgba(0,0,0,.04)"}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#334155",marginBottom:2}}>{cropMap[key]||key}</div>
                  <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:16,fontWeight:700,color:"#92400E"}}>GHS {d.price}</div>
                  <div style={{fontSize:9,color:"#94A3B8"}}>/{d.unit}</div>
                  <div style={{fontSize:10,fontWeight:700,marginTop:3,color:d.trend==="up"?"#16A34A":d.trend==="down"?"#DC2626":"#D97706"}}>
                    {d.trend==="up"?"▲":d.trend==="down"?"▼":"→"} {d.change}
                  </div>
                </button>
              ))}
            </div>

            {mktCrop && (
              <Card style={{border:"1px solid #FDE68A",background:"#FFFBEB"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div>
                    <SLabel>{g("ghMarket",lang)}</SLabel>
                    <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:24,fontWeight:700,color:"#92400E"}}>GHS {MKT[mktCrop].price}</div>
                    <div style={{fontSize:11,color:"#94A3B8"}}>/{MKT[mktCrop].unit}</div>
                  </div>
                  <Badge bg={MKT[mktCrop].trend==="up"?"#DCFCE7":MKT[mktCrop].trend==="down"?"#FEE2E2":"#FEF3C7"} color={MKT[mktCrop].trend==="up"?"#166534":MKT[mktCrop].trend==="down"?"#DC2626":"#D97706"} border={MKT[mktCrop].trend==="up"?"#BBF7D0":MKT[mktCrop].trend==="down"?"#FECDD3":"#FDE68A"}>
                    {MKT[mktCrop].trend==="up"?"▲ Rising":MKT[mktCrop].trend==="down"?"▼ Falling":"→ Stable"} {MKT[mktCrop].change}
                  </Badge>
                </div>
                <div style={{fontSize:12,color:"#D97706",marginBottom:12}}>🏆 {g("bestSell",lang)} {MKT[mktCrop].best}</div>
                <button onClick={doMarket} disabled={mktBusy} style={{width:"100%",padding:"11px",borderRadius:12,fontWeight:800,fontSize:13,background:mktBusy?"#FEF3C7":"linear-gradient(135deg,#D97706,#B45309)",color:mktBusy?"#D97706":"white",boxShadow:mktBusy?"none":"0 2px 10px rgba(217,119,6,.3)"}}>
                  {mktBusy?"⏳ ...":"🤖 "+g("aiAdvice",lang)}
                </button>
                {mktBusy && <Skel />}
                {mktAdv && !mktBusy && (
                  <div style={{marginTop:12,background:"white",borderRadius:10,padding:"11px 13px",fontSize:13,color:"#334155",lineHeight:1.7,border:"1px solid #FDE68A"}}>
                    {mktAdv}
                    <button onClick={()=>speak(mktAdv)} style={{display:"block",marginTop:8,padding:"5px 12px",borderRadius:8,background:"#EFF6FF",border:"1px solid #BFDBFE",color:"#1D4ED8",fontSize:11,fontWeight:600}}>🔊 {g("readAloud",lang)}</button>
                  </div>
                )}
              </Card>
            )}
          </div>
        )}

        {/* SOIL */}
        {tab==="soil" && (
          <div className="fu">
            <div style={{background:"linear-gradient(135deg,#78350F,#D97706)",borderRadius:20,padding:"18px",marginBottom:12,color:"white",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:-20,right:-20,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.07)"}} />
              <div style={{fontSize:11,fontWeight:700,opacity:.7,marginBottom:6}}>🪱 {g("soilTitle",lang)}</div>
              <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:700,fontStyle:"italic",marginBottom:8}}>{g("soilSub",lang)}</div>
              <div style={{fontSize:11,opacity:.65}}>Step {Math.min(soilStep+1,5)} of 5</div>
              <div style={{marginTop:8,height:4,background:"rgba(255,255,255,.2)",borderRadius:4}}>
                <div style={{height:4,background:"white",borderRadius:4,width:(soilRes?100:Math.min(soilStep/5*100,100))+"%",transition:"width .3s ease"}} />
              </div>
            </div>

            {!soilRes && !soilBusy && soilStep < SOIL_Q.length && (() => {
              const currentQ = SOIL_Q[soilStep];
              return (
              <Card>
                {/* Progress dots */}
                <div style={{display:"flex",gap:5,marginBottom:14,justifyContent:"center"}}>
                  {SOIL_Q.map((_,i)=>(
                    <div key={i} style={{width:i===soilStep?20:8,height:8,borderRadius:9999,background:i<soilStep?"#22C55E":i===soilStep?"#166534":"#E2E8F0",transition:"all .3s ease"}} />
                  ))}
                </div>
                <div style={{fontSize:11,fontWeight:600,color:"#94A3B8",marginBottom:8,textAlign:"center"}}>Question {soilStep+1} of {SOIL_Q.length}</div>
                <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:600,color:"#0F172A",marginBottom:16,fontStyle:"italic"}}>{currentQ.q}</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {currentQ.opts.map((opt,i)=>(
                    <button key={i} onClick={()=>{ const qId=currentQ.id; setSoilAns(prev=>({...prev,[qId]:opt})); setSoilStep(s=>s+1); }} style={{padding:"11px 14px",textAlign:"left",fontSize:13,fontWeight:500,background:"#F8FAFC",border:"1px solid #E2E8F0",borderRadius:12,color:"#334155",animation:"cardIn .25s ease "+i*.05+"s both"}}>
                      <span style={{marginRight:10,color:"#22C55E",fontWeight:700}}>{"ABCD"[i]})</span>{opt}
                    </button>
                  ))}
                </div>
              </Card>
              );
            })()}

            {!soilRes && !soilBusy && soilStep >= SOIL_Q.length && (
              <Card style={{background:"#F0FDF4",border:"1px solid #BBF7D0",textAlign:"center",padding:24}}>
                <div style={{fontSize:40,marginBottom:10}}>🎉</div>
                <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:700,marginBottom:14}}>All questions answered!</div>
                <button onClick={doSoil} style={{width:"100%",padding:"13px",borderRadius:14,fontSize:14,fontWeight:800,background:"linear-gradient(135deg,#78350F,#D97706)",color:"white"}}>
                  🌱 {g("analyze2",lang)}
                </button>
              </Card>
            )}

            {soilBusy && <WaveLoader color="#D97706" label={g("soilTitle",lang)+"..."} />}

            {soilRes && !soilBusy && (
              <div className="fi">
                <Card style={{border:"2px solid "+({Excellent:"#22C55E",Good:"#22C55E",Fair:"#FDE68A",Poor:"#FCA5A5"}[soilRes.health]||"#E2E8F0")}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                    <div>
                      <SLabel>{g("soilRes",lang)}</SLabel>
                      <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:20,fontWeight:700,fontStyle:"italic"}}>{soilRes.health}</div>
                    </div>
                    <div style={{fontSize:44}}>{{Excellent:"🌟",Good:"✅",Fair:"⚠️",Poor:"❌"}[soilRes.health]||"🌱"}</div>
                  </div>
                  {soilRes.problems?.length>0 && (
                    <div style={{marginBottom:12}}>
                      <SLabel>⚠️ Problems</SLabel>
                      {soilRes.problems.map((p,i)=><div key={i} style={{fontSize:13,color:"#92400E",padding:"4px 0",borderBottom:"1px solid #F1F5F9"}}>• {p}</div>)}
                    </div>
                  )}
                  <div style={{marginBottom:12}}>
                    <SLabel>💊 {g("recs",lang)}</SLabel>
                    {(soilRes.recommendations||[]).map((r,i)=>(
                      <div key={i} style={{display:"flex",gap:8,padding:"6px 0",borderBottom:"1px solid #F1F5F9"}}>
                        <span style={{color:"#22C55E",fontWeight:700,flexShrink:0}}>✓</span>
                        <span style={{fontSize:13,color:"#334155",lineHeight:1.5}}>{r}</span>
                      </div>
                    ))}
                  </div>
                  {soilRes.fertilizer && (
                    <div style={{marginBottom:12}}>
                      <SLabel>🧪 Fertilizer</SLabel>
                      <div style={{fontSize:13,color:"#D97706",lineHeight:1.6,fontWeight:500}}>{soilRes.fertilizer}</div>
                    </div>
                  )}
                  {soilRes.best_crops?.length>0 && (
                    <div style={{marginBottom:14}}>
                      <SLabel>🌱 Best Crops</SLabel>
                      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:4}}>
                        {soilRes.best_crops.map(c=><Badge key={c} bg="#F0FDF4" color="#166534" border="#BBF7D0">{c}</Badge>)}
                      </div>
                    </div>
                  )}
                  <button onClick={()=>{ setSoilRes(null); setSoilStep(0); setSoilAns({}); }} style={{width:"100%",padding:"10px",borderRadius:12,background:"white",border:"1px solid #E2E8F0",color:"#334155",fontSize:13,fontWeight:700}}>
                    🔄 {g("checkAgn",lang)}
                  </button>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* LIVESTOCK */}
        {tab==="livestock" && (
          <div className="fu">
            <div style={{background:"linear-gradient(135deg,#831843,#EC4899)",borderRadius:20,padding:"18px",marginBottom:12,color:"white"}}>
              <div style={{fontSize:11,fontWeight:700,opacity:.7,marginBottom:4}}>🐄 {g("liveTitle",lang)}</div>
              <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:700,fontStyle:"italic"}}>AI Vet — describe symptoms, get advice</div>
            </div>

            <Card>
              <SLabel>{g("selAnimal",lang)}</SLabel>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
                {ANIMALS.map((a,i)=>(
                  <button key={i} onClick={()=>{setAnimal(a);setAnimalRes(null);}} style={{padding:"7px 13px",borderRadius:9999,background:animal===a?"#BE185D":"#F8FAFC",color:animal===a?"white":"#334155",border:"1px solid "+(animal===a?"#BE185D":"#E2E8F0"),fontSize:11,fontWeight:600}}>
                    {["🐄","🐐","🐑","🐷","🐔","🦃","🐰","🦆"][i]||"🐾"} {a}
                  </button>
                ))}
              </div>
              {animal && (
                <>
                  <SLabel>{g("symptoms",lang)}</SLabel>
                  <textarea value={animalSx} onChange={e=>setAnimalSx(e.target.value)} placeholder="Not eating, coughing, diarrhoea, limping..." style={{width:"100%",background:"#F8FAFC",border:"1px solid #E2E8F0",borderRadius:12,padding:"10px 12px",color:"#0F172A",fontSize:13,resize:"none",height:80,marginBottom:14}} />
                  <button onClick={doAnimal} disabled={animalBusy||!animalSx.trim()} style={{width:"100%",padding:"12px",borderRadius:14,fontSize:13,fontWeight:800,background:"linear-gradient(135deg,#831843,#BE185D)",color:"white"}}>
                    {animalBusy?"⏳ "+g("checking",lang):"🔍 "+g("checkAnim",lang)}
                  </button>
                </>
              )}
            </Card>

            {animalBusy && <WaveLoader color="#BE185D" label={g("checking",lang)} />}

            {animalRes && !animalBusy && (
              <Card className="fi" style={{border:"1.5px solid "+sevColor(animalRes.severity)+"44"}}>
                {animalRes.see_vet && (
                  <div style={{background:"#FEF2F2",border:"1px solid #FECDD3",borderRadius:12,padding:"10px 14px",marginBottom:12,display:"flex",gap:10}}>
                    <span style={{fontSize:20}}>🚨</span>
                    <div style={{fontSize:13,color:"#F43F5E",fontWeight:600}}>See a veterinary officer immediately!</div>
                  </div>
                )}
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                  <div>
                    <SLabel>Condition</SLabel>
                    <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:18,fontWeight:700,fontStyle:"italic"}}>{animalRes.condition}</div>
                  </div>
                  <Badge bg={sevColor(animalRes.severity)+"22"} color={sevColor(animalRes.severity)} border={sevColor(animalRes.severity)+"44"}>{sevLabel(animalRes.severity,lang)}</Badge>
                </div>
                {[{label:g("treatment",lang),text:animalRes.treatment,color:"#D97706"},{label:g("localRem",lang),text:animalRes.local_remedy,color:"#166534"},{label:g("prevention",lang),text:animalRes.prevention,color:"#0284C7"}].filter(s=>s.text).map(s=>(
                  <div key={s.label} style={{marginBottom:12}}>
                    <SLabel>{s.label}</SLabel>
                    <div style={{fontSize:13,color:s.color,lineHeight:1.65,fontWeight:500}}>{s.text}</div>
                  </div>
                ))}
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>speak(animalRes.treatment)} style={{flex:1,padding:"9px",borderRadius:12,background:"#EFF6FF",border:"1px solid #BFDBFE",color:"#1D4ED8",fontSize:12,fontWeight:700}}>🔊 {g("readAloud",lang)}</button>
                  <button onClick={()=>{setAnimalRes(null);setAnimalSx("");}} style={{flex:1,padding:"9px",borderRadius:12,background:"white",border:"1px solid #E2E8F0",color:"#334155",fontSize:12,fontWeight:700}}>🔄 Again</button>
                </div>
              </Card>
            )}

            {!animal && (
              <div style={{textAlign:"center",padding:"32px 16px"}}>
                <div style={{fontSize:48,marginBottom:12,animation:"float 3s ease-in-out infinite"}}>🐄</div>
                <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:16,fontWeight:700,color:"#334155",marginBottom:4}}>{g("liveTitle",lang)}</div>
                <div style={{fontSize:13,color:"#64748B"}}>Select your animal above then describe the symptoms you see.</div>
              </div>
            )}
          </div>
        )}

        {/* BOARD */}
        {tab==="board" && (
          <div className="fu">
            <div style={{background:"linear-gradient(135deg,#1D4ED8,#3B82F6)",borderRadius:20,padding:"16px 16px 12px",marginBottom:12,color:"white"}}>
              <div style={{fontSize:11,fontWeight:700,opacity:.7,marginBottom:4}}>🛒 {g("boardT",lang)}</div>
              <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:15,fontWeight:700,fontStyle:"italic",marginBottom:10}}>Buy and sell directly with farmers in your region</div>
              <button onClick={()=>setShowForm(f=>!f)} style={{padding:"8px 18px",background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"white",borderRadius:9999,fontSize:13,fontWeight:700}}>
                {showForm?"✕ Cancel":"+ "+g("postItem",lang)}
              </button>
            </div>

            {showForm && (
              <Card style={{border:"1.5px solid #BFDBFE"}}>
                <SLabel>{g("postItem",lang)}</SLabel>
                <div style={{display:"flex",background:"#F8FAFC",borderRadius:10,padding:3,marginBottom:12}}>
                  {["selling","buying"].map(type=>(
                    <button key={type} onClick={()=>setForm(f=>({...f,type}))} style={{flex:1,padding:"8px",borderRadius:8,background:form.type===type?"white":"transparent",fontWeight:700,fontSize:12,color:form.type===type?"#0F172A":"#64748B",boxShadow:form.type===type?"0 1px 2px rgba(0,0,0,.05)":"none"}}>
                      {type==="selling"?"📤 "+g("selling",lang):"📥 "+g("buying",lang)}
                    </button>
                  ))}
                </div>
                <select value={form.crop} onChange={e=>setForm(f=>({...f,crop:e.target.value}))} style={{width:"100%",padding:"10px 12px",background:"#F8FAFC",border:"1px solid #CBD5E1",borderRadius:10,fontSize:13,marginBottom:8,color:"#0F172A"}}>
                  {Object.keys(MKT).map(k=><option key={k} value={k}>{cropMap[k]||k}</option>)}
                </select>
                <div style={{display:"flex",gap:8,marginBottom:8}}>
                  <input value={form.qty} onChange={e=>setForm(f=>({...f,qty:e.target.value}))} placeholder="Quantity (5 bags)" style={{flex:1,padding:"10px 12px",background:"#F8FAFC",border:"1px solid #CBD5E1",borderRadius:10,fontSize:13,color:"#0F172A"}} />
                  <input value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} placeholder="GHS price" style={{flex:1,padding:"10px 12px",background:"#F8FAFC",border:"1px solid #CBD5E1",borderRadius:10,fontSize:13,color:"#0F172A"}} />
                </div>
                <input value={form.contact} onChange={e=>setForm(f=>({...f,contact:e.target.value}))} placeholder="Phone: 0244-123456" style={{width:"100%",padding:"10px 12px",background:"#F8FAFC",border:"1px solid #CBD5E1",borderRadius:10,fontSize:13,marginBottom:12,color:"#0F172A"}} />
                <button onClick={()=>{if(!form.qty||!form.price||!form.contact)return;setListings(prev=>[{id:Date.now(),...form,region,date:"Just now"},...prev]);setForm({type:"selling",crop:"Maize",qty:"",price:"",contact:""});setShowForm(false);}} disabled={!form.qty||!form.price||!form.contact} style={{width:"100%",padding:"11px",borderRadius:12,fontWeight:800,fontSize:13,background:"linear-gradient(135deg,#1D4ED8,#2563EB)",color:"white"}}>
                  📤 {g("postItem",lang)}
                </button>
              </Card>
            )}

            {listings.length===0 ? (
              <div style={{textAlign:"center",padding:"32px 16px"}}>
                <div style={{fontSize:48,marginBottom:12}}>🛒</div>
                <div style={{fontSize:14,color:"#64748B"}}>{g("noList",lang)}</div>
              </div>
            ) : (
              listings.map((listing,li)=>(
                <Card key={listing.id} style={{border:"1.5px solid "+(listing.type==="selling"?"#BBF7D0":"#BFDBFE"),animation:"cardIn .4s cubic-bezier(.16,1,.3,1) "+(li*.08)+"s both"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <Badge bg={listing.type==="selling"?"#F0FDF4":"#EFF6FF"} color={listing.type==="selling"?"#166534":"#1D4ED8"} border={listing.type==="selling"?"#BBF7D0":"#BFDBFE"}>
                        {listing.type==="selling"?"📤 "+g("selling",lang):"📥 "+g("buying",lang)}
                      </Badge>
                      <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:17,fontWeight:700,marginTop:6,fontStyle:"italic"}}>{cropMap[listing.crop]||listing.crop}</div>
                      <div style={{fontSize:13,color:"#64748B",marginTop:2}}>{listing.qty} · <strong style={{color:"#92400E"}}>{listing.price}</strong></div>
                      <div style={{fontSize:11,color:"#94A3B8",marginTop:4}}>📍 {REGIONS[listing.region]?.[lang]||listing.region} · {listing.date}</div>
                    </div>
                    <a href={"tel:"+listing.contact} style={{textDecoration:"none"}}>
                      <button style={{padding:"8px 14px",fontSize:11,borderRadius:9999,background:"linear-gradient(135deg,#166534,#22C55E)",color:"white",fontWeight:700}}>📞 {g("contact",lang)}</button>
                    </a>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* CHAT */}
        {tab==="chat" && (
          <div className="fu">
            <div style={{background:"white",borderRadius:18,overflow:"hidden",boxShadow:"0 2px 16px rgba(0,0,0,.06)",border:"1px solid #E2E8F0"}}>
              <div style={{background:"linear-gradient(135deg,#F0FDF4,#DCFCE7)",padding:"12px 14px",borderBottom:"1px solid #BBF7D0",display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:42,height:42,borderRadius:"50%",background:"linear-gradient(135deg,#166534,#22C55E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,boxShadow:"0 2px 8px rgba(22,163,74,.3)",animation:"float 3s ease-in-out infinite"}}>🤖</div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:14,fontWeight:700,color:"#166534"}}>AgroBot</div>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginTop:2}}>
                    {listening ? (
                      <div style={{display:"flex",gap:4,alignItems:"center"}}>
                        <div style={{width:7,height:7,borderRadius:"50%",background:"#EF4444",animation:"breathe .6s ease-in-out infinite"}} />
                        <span style={{fontSize:10,color:"#DC2626",fontWeight:700}}>AgroBot is listening...</span>
                      </div>
                    ) : chatBusy ? (
                      <div style={{display:"flex",gap:4,alignItems:"center"}}>
                        <div style={{width:7,height:7,borderRadius:"50%",background:"#F59E0B",animation:"breathe .8s ease-in-out infinite"}} />
                        <span style={{fontSize:10,color:"#D97706",fontWeight:700}}>AgroBot is thinking...</span>
                      </div>
                    ) : speaking ? (
                      <div style={{display:"flex",gap:4,alignItems:"center"}}>
                        <div style={{width:7,height:7,borderRadius:"50%",background:"#0EA5E9",animation:"breathe .5s ease-in-out infinite"}} />
                        <span style={{fontSize:10,color:"#0284C7",fontWeight:700}}>AgroBot is speaking...</span>
                      </div>
                    ) : (
                      <>
                        <div style={{width:7,height:7,borderRadius:"50%",background:"#22C55E"}} />
                        <span style={{fontSize:10,color:"#64748B",fontWeight:600}}>Online · {rName}</span>
                      </>
                    )}
                  </div>
                </div>
                {speaking && (
                  <div style={{display:"flex",gap:3,alignItems:"center",background:"#EFF6FF",borderRadius:9999,padding:"4px 10px"}}>
                    {[0,1,2].map(i=><div key={i} style={{width:3,height:10,borderRadius:3,background:"#0EA5E9",transformOrigin:"bottom",animation:"wave .7s ease-in-out "+i*.1+"s infinite"}} />)}
                    <span style={{fontSize:9,color:"#0284C7",fontWeight:700,marginLeft:4}}>SPEAKING</span>
                  </div>
                )}
              </div>

              <div style={{height:330,overflowY:"auto",padding:"12px",display:"flex",flexDirection:"column",gap:10,background:"#F8FAFC"}}>
                {msgs.length===0 && (
                  <div style={{textAlign:"center",paddingTop:20}}>
                    <div style={{fontSize:42,marginBottom:10,animation:"float 3s ease-in-out infinite"}}>🌾</div>
                    <div style={{fontFamily:"'Fraunces',Georgia,serif",fontWeight:700,fontSize:15,color:"#0F172A",marginBottom:4}}>{g("askBot",lang)}</div>
                    <div style={{color:"#64748B",fontSize:11,marginBottom:14}}>{LANGS[lang]}</div>
                    {["How do I treat armyworm on maize?","Best fertilizer for cassava?","When should I harvest yam?","Why are my tomatoes rotting?"].map((q,i)=>(
                      <button key={i} onClick={()=>sendMsg(q)} style={{display:"block",width:"100%",background:"white",border:"1px solid #E2E8F0",borderRadius:12,padding:"9px 13px",fontSize:12,color:"#334155",textAlign:"left",marginBottom:6,boxShadow:"0 1px 3px rgba(0,0,0,.04)"}}>
                        <span style={{marginRight:8,opacity:.5}}>→</span>{q}
                      </button>
                    ))}
                  </div>
                )}
                {msgs.map((m,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",animation:"fadeUp .2s ease"}}>
                    {m.role==="assistant" && (
                      <div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#166534,#22C55E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,marginRight:6,flexShrink:0,alignSelf:"flex-end"}}>🤖</div>
                    )}
                    <div style={{maxWidth:"78%",padding:"9px 13px",borderRadius:m.role==="user"?"16px 16px 3px 16px":"3px 16px 16px 16px",background:m.role==="user"?"linear-gradient(135deg,#166534,#15803D)":"white",fontSize:13,lineHeight:1.65,color:m.role==="user"?"white":"#0F172A",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                      {m.role==="assistant" && (
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                          <span style={{fontSize:9,color:"#22C55E",fontWeight:700}}>🤖 AGROBOT</span>
                          <button onClick={()=>speak(m.content)} style={{fontSize:11,color:"#0EA5E9",background:"none",padding:"0 2px",border:"none"}}>🔊</button>
                        </div>
                      )}
                      {m.content}
                    </div>
                  </div>
                ))}
                {chatBusy && (
                  <div style={{display:"flex",alignItems:"flex-end",gap:8}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#166534,#22C55E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>🤖</div>
                    <div style={{background:"white",borderRadius:"3px 16px 16px 16px",padding:"12px 16px",boxShadow:"0 1px 4px rgba(0,0,0,.06)",display:"flex",gap:5,alignItems:"center"}}>
                      <div style={{width:8,height:8,borderRadius:"50%",background:"#22C55E",animation:"typing1 1.2s ease-in-out infinite"}} />
                      <div style={{width:8,height:8,borderRadius:"50%",background:"#22C55E",animation:"typing2 1.2s ease-in-out infinite"}} />
                      <div style={{width:8,height:8,borderRadius:"50%",background:"#22C55E",animation:"typing3 1.2s ease-in-out infinite"}} />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div style={{padding:"8px 10px",borderTop:"1px solid #E2E8F0",display:"flex",gap:6,background:"white",alignItems:"center"}}>
                <button onClick={startVoice} style={{width:38,height:38,borderRadius:"50%",background:listening?"#FEE2E2":"#F0FDF4",border:"1.5px solid "+(listening?"#FCA5A5":"#BBF7D0"),color:listening?"#DC2626":"#166534",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,position:"relative"}}>
                  {listening && <div style={{position:"absolute",inset:-4,borderRadius:"50%",border:"2px solid #FCA5A5",animation:"ripple 1s ease-out infinite"}} />}
                  {listening?"⏹":"🎤"}
                </button>
                <input value={chatIn} onChange={e=>setChatIn(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg(chatIn)} placeholder={g("chatPH",lang)||"Ask about crops, diseases, market..."} style={{flex:1,background:"#F8FAFC",border:"1px solid #E2E8F0",borderRadius:9999,padding:"9px 14px",color:"#0F172A",fontSize:13}} />
                <button onClick={()=>sendMsg(chatIn)} disabled={chatBusy||!chatIn.trim()} style={{width:38,height:38,borderRadius:"50%",background:(!chatIn.trim()||chatBusy)?"#F0FDF4":"linear-gradient(135deg,#166534,#15803D)",color:(!chatIn.trim()||chatBusy)?"#BBF7D0":"white",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:(!chatIn.trim()||chatBusy)?"none":"0 2px 8px rgba(22,163,74,.35)"}}>↑</button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* BOTTOM NAV */}
      <nav style={{position:"fixed",bottom:0,left:0,right:0,background:"rgba(255,255,255,.97)",backdropFilter:"blur(20px)",borderTop:"1px solid #E2E8F0",padding:"6px 4px 10px",zIndex:60}}>
        <div style={{maxWidth:480,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-around",marginBottom:4}}>
            {ROW1.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 6px",borderRadius:10,background:tab===n.id?"#DCFCE7":"transparent",minWidth:52,border:"none"}}>
                <div style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,background:tab===n.id?"#22C55E":"transparent",boxShadow:tab===n.id?"0 2px 8px rgba(34,197,94,.3)":"none"}}>{n.icon}</div>
                <span style={{fontSize:8,fontWeight:700,color:tab===n.id?"#166534":"#94A3B8",textTransform:"uppercase",letterSpacing:".04em"}}>{g(n.lk,lang)}</span>
              </button>
            ))}
          </div>
          <div style={{height:1,background:"#F1F5F9",margin:"0 8px 4px"}} />
          <div style={{display:"flex",justifyContent:"space-around"}}>
            {ROW2.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 6px",borderRadius:10,background:tab===n.id?"#DCFCE7":"transparent",minWidth:52,border:"none"}}>
                <div style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,background:tab===n.id?"#22C55E":"transparent",boxShadow:tab===n.id?"0 2px 8px rgba(34,197,94,.3)":"none"}}>{n.icon}</div>
                <span style={{fontSize:8,fontWeight:700,color:tab===n.id?"#166534":"#94A3B8",textTransform:"uppercase",letterSpacing:".04em"}}>{g(n.lk,lang)}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* VOICE FIRST FAB — clear purpose as AI voice launcher */}
      {!vfOpen && (
        <div style={{position:"fixed",bottom:82,right:14,zIndex:100,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
          {/* Label */}
          <div style={{background:"rgba(22,101,52,.95)",backdropFilter:"blur(10px)",color:"white",fontSize:9,fontWeight:800,padding:"3px 9px",borderRadius:9999,letterSpacing:".06em",whiteSpace:"nowrap",boxShadow:"0 2px 8px rgba(0,0,0,.2)"}}>
            🎤 VOICE AI
          </div>
          {/* Button */}
          <button onClick={openVF} className="fab-glow" style={{width:54,height:54,borderRadius:"50%",background:"linear-gradient(135deg,#166534,#15803D)",border:"2.5px solid white",color:"white",fontSize:24,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",position:"relative"}}>
            🎤
            {/* Pulse ring */}
            <div style={{position:"absolute",inset:-6,borderRadius:"50%",border:"2px solid rgba(34,197,94,.4)",animation:"scanPulse 2s ease-in-out infinite"}} />
          </button>
        </div>
      )}

      {/* VOICE FIRST MODAL */}
      {vfOpen && (
        <div style={{position:"fixed",inset:0,zIndex:200,background:"rgba(2,10,4,.96)",backdropFilter:"blur(20px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20,animation:"fadeIn .3s ease"}}>
          <button onClick={()=>{window.speechSynthesis.cancel();setVfOpen(false);setVfPhase("idle");}} style={{position:"absolute",top:18,right:18,width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.2)",color:"white",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>

          <div style={{textAlign:"center",marginBottom:32}}>
            <div style={{fontFamily:"'Fraunces',Georgia,serif",fontSize:16,fontWeight:700,color:"#4ADE80",marginBottom:4,fontStyle:"italic"}}>🌿 Farmer Voice Assistant</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,.5)"}}>Speak in any language</div>
          </div>

          <div style={{position:"relative",marginBottom:32}}>
            {vfPhase!=="idle" && (
              <>
                <div style={{position:"absolute",inset:-22,borderRadius:"50%",border:"2px solid #4ADE80",opacity:.3,animation:"ripple 1.5s ease-out infinite"}} />
                <div style={{position:"absolute",inset:-40,borderRadius:"50%",border:"1.5px solid #4ADE80",opacity:.15,animation:"ripple 1.5s ease-out infinite .5s"}} />
              </>
            )}
            <button onClick={()=>{if(vfPhaseRef.current==="idle")vfListen();else{window.speechSynthesis.cancel();setVfPhase("idle");vfPhaseRef.current="idle";}}} style={{width:140,height:140,borderRadius:"50%",background:{idle:"linear-gradient(135deg,#166534,#22C55E)",listening:"linear-gradient(135deg,#DC2626,#F87171)",thinking:"linear-gradient(135deg,#D97706,#F59E0B)",speaking:"linear-gradient(135deg,#0369A1,#0EA5E9)"}[vfPhase],fontSize:52,display:"flex",alignItems:"center",justifyContent:"center",border:"none",cursor:"pointer",boxShadow:"0 8px 32px rgba(0,0,0,.4)"}}>
              {{idle:"🎤",listening:"👂",thinking:"🧠",speaking:"🔊"}[vfPhase]}
            </button>
          </div>

          <div style={{fontSize:14,fontWeight:700,color:{idle:"#4ADE80",listening:"#F87171",thinking:"#FCD34D",speaking:"#38BDF8"}[vfPhase],marginBottom:22,textAlign:"center"}}>
            {{idle:"TAP & SPEAK",listening:"Listening...",thinking:"Thinking...",speaking:"Speaking..."}[vfPhase]}
          </div>

          {vfTx && (
            <div style={{width:"100%",maxWidth:340,background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.12)",borderRadius:14,padding:"11px 15px",marginBottom:10}}>
              <div style={{fontSize:9,fontWeight:700,color:"#86efac",textTransform:"uppercase",marginBottom:4}}>👨‍🌾 You said</div>
              <div style={{fontSize:14,color:"white",lineHeight:1.6}}>{vfTx}</div>
            </div>
          )}

          {vfReply && (
            <div style={{width:"100%",maxWidth:340,background:"rgba(3,105,161,.15)",border:"1px solid rgba(56,189,248,.25)",borderRadius:14,padding:"11px 15px",marginBottom:16}}>
              <div style={{fontSize:9,fontWeight:700,color:"#38BDF8",textTransform:"uppercase",marginBottom:4}}>🤖 AgroBot</div>
              <div style={{fontSize:14,color:"#e0f2fe",lineHeight:1.7}}>{vfReply}</div>
              <button onClick={()=>vfSpeak(vfReply)} style={{marginTop:8,padding:"5px 13px",borderRadius:9999,background:"rgba(56,189,248,.15)",border:"1px solid rgba(56,189,248,.3)",color:"#7dd3fc",fontSize:11,fontWeight:600,cursor:"pointer"}}>🔊 Replay</button>
            </div>
          )}

          {(vfReply||vfTx) && vfPhase==="idle" && (
            <button onClick={vfListen} style={{padding:"12px 32px",borderRadius:9999,background:"linear-gradient(135deg,#166534,#15803D)",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",boxShadow:"0 4px 18px rgba(22,163,74,.4)",border:"none"}}>🎤 Ask Again</button>
          )}
        </div>
      )}

    </div>
  );
}

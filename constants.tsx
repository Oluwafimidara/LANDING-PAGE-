
import React from 'react';
import { 
  ShieldCheck, 
  Map, 
  Ruler, 
  Building2, 
  CheckCircle2, 
  UserCheck, 
  AlertTriangle, 
  Compass, 
  Crosshair, 
  Layers,
  Database
} from 'lucide-react';

export const BUSINESS_NAME = "AMOGBON CONSULTANTS LIMITED";
export const PHONE_NUMBER = "+2348033615364";
export const WHATSAPP_LINK = "https://wa.me/2348033615364";
export const LOCATION = "Last Floor of MOSODUN Feed Mill Complex, near Olaiya Bridge, Osogbo, Osun State";

export const SERVICES = [
  {
    title: "Cadastral Surveying",
    description: "Definition of legal boundaries, land subdivision, and preparation of SURCON-standard survey plans for registration.",
    icon: <Ruler className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Land Verification",
    description: "Multi-layered due diligence verifying chartable status against government masterplans and private acquisitions.",
    icon: <ShieldCheck className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Topographic Mapping",
    description: "Precise terrain modeling and contour mapping essential for architectural designs and engineering projects.",
    icon: <Layers className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Development Permits",
    description: "Full facilitation of Town Planning approvals and building layout permissions with the Physical Planning Authority.",
    icon: <Map className="w-8 h-8 text-orange-600" />
  }
];

export const TESTIMONIALS = [
  {
    text: "The precision of their survey plan allowed our architectural team to maximize the land area without boundary conflicts. Truly professional.",
    author: "Engr. Adebayo S.",
    rating: 5
  },
  {
    text: "They identified a government setback on a piece of land I was about to buy. They saved me millions of Naira.",
    author: "Alhaji Musa",
    rating: 5
  },
  {
    text: "Responsive and technically sound. They deliver what they promise on time.",
    author: "Dr. Olabisi F.",
    rating: 5
  }
];

export const PROCESS_STEPS = [
  {
    title: "Reconnaissance",
    description: "Site visit to establish existing survey controls and environmental conditions.",
    icon: <Compass className="w-6 h-6" />
  },
  {
    title: "Precision GNSS Survey",
    description: "High-accuracy satellite positioning (GPS) to determine exact coordinates.",
    icon: <Crosshair className="w-6 h-6" />
  },
  {
    title: "Data Computation",
    description: "Technical calculation and rigorous checking of field data to eliminate errors.",
    icon: <Database className="w-6 h-6" />
  },
  {
    title: "Certification",
    description: "Signing and sealing of final plans by our registered Surveyors and Town Planners.",
    icon: <CheckCircle2 className="w-6 h-6" />
  }
];

export const PAIN_POINTS = [
  {
    title: "Omo-Onile Fraud",
    description: "Avoid 'multiple selling' scams with verified beacon identification and history searches.",
    icon: <AlertTriangle className="w-5 h-5 text-orange-600" />
  },
  {
    title: "Boundary Encroachment",
    description: "Unauthorized building over your lines leads to expensive legal battles. We set the record straight.",
    icon: <AlertTriangle className="w-5 h-5 text-orange-600" />
  },
  {
    title: "Government Acquisition",
    description: "Buying land under acquisition means demolition. Our charting services identify these risks early.",
    icon: <AlertTriangle className="w-5 h-5 text-orange-600" />
  }
];
